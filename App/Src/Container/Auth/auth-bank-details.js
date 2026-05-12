/* File : auth-bank-details.js
 * Description : page to add/edit bank
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking, Image } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { PrimaryButton } from '../../Components/Button';
import { Service } from '../../../Service';
import { ActivityIndicators, IFSHIndicator } from '../../Components/Activity-Indicator';
import { KYCStepProgressCard } from '../../Components/Cards';
import { BankVerifyingModal, InfoModal } from '../../Components/Modal';
import { _getSignupProgress } from '../../../Helper';
import { Store } from '../../../Store';

export default function AuthBankDetails(props) {

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [isKycComplaint, setIsKycComplaint] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA.kyc_data?.is_kyc_compliant);
    const [isNRI, setIsNRI] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri == true);
    const [banksList, setBanksList] = useState([]);
    const [defaultBankIndex, setDefaultBankIndex] = useState(0);
    const [showVerifyingModal, setShowVerifyingModal] = useState(false);
    const [showConsecutiveFailureModal, setShowConsecutiveFailureModal] = useState(false);

    // ref for verification poll timer
    const verifyTimeoutRef = useRef(null);

    useEffect(() => {
        if (isFocused) {
            _getBankDetails();
        }
    }, [isFocused]);

    // cleanup verification poll on unmount
    useEffect(() => {
        return () => {
            if (verifyTimeoutRef.current) {
                clearTimeout(verifyTimeoutRef.current);
                verifyTimeoutRef.current = null;
            }
        };
    }, []);

    // Function - add another bank page
    const _addAnotherBank = async () => {
        navigation.navigate('addBankAuth');
    }
    
    const _handleBack = () => {
        navigation.replace('reviewDetails');
    }

    // Function - verify and add nominee
    const _handleVerify = async () => {
        let is_get = false;
        let api = 'kyc/save-bank';
        let params = {
            account_number: banksList[defaultBankIndex]?.account_number,
            account_holder_name: banksList[defaultBankIndex]?.account_holder_name,
            account_type: banksList[defaultBankIndex]?.account_type_id,
            ifsc: banksList[defaultBankIndex]?.ifsc,
            is_joint_account: banksList[defaultBankIndex]?.is_joint_account ?? false,
            is_default: true,
            bank_proof_url: isNRI ? banksList[defaultBankIndex]?.proof ?? null : null,
        }

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, 'v3');
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                if (isNRI) {
                    // NRI: verification handled offline; skip polling
                    setApiLoading(false);
                    await _getSignupProgress();
                    navigation.replace('nomineeDetailAuth', {
                        is_kyc_compliant: isKycComplaint
                    });
                } else {
                    // RI: poll penny-drop verification status
                    setApiLoading(false);
                    setShowVerifyingModal(true);
                    _verifyBank();
                }
            } else {
                setApiLoading(false);
                if (response?.data?.consecutive_bank_failure == true) {
                    setShowConsecutiveFailureModal(true);
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
            setApiLoading(false);
        }
    }

    // API - check bank verification status (RI penny-drop)
    const _verifyBank = async () => {
        let is_get = true;
        let api = 'kyc/check-bank-verification';
        try {
            let response = await Service(is_get, api, null, undefined, 'v3');
            console.log(api, 'response |', response);

            if (response.status_code == 200) {
                let status = response.data?.status;
                if (status === 'SUCCESS') {
                    setShowVerifyingModal(false);
                    await _getSignupProgress();
                    navigation.replace('nomineeDetailAuth', {
                        is_kyc_compliant: isKycComplaint
                    });
                } else if (status === 'PENDING') {
                    if (isFocused) {
                        verifyTimeoutRef.current = setTimeout(() => {
                            _verifyBank();
                        }, 10000);
                    }
                } else if (status === 'FAILED') {
                    setShowVerifyingModal(false);
                    if (response?.data?.proof_required == true) {
                        navigation.replace('verifyBank');
                    } else {
                        Toast.show({ type: 'failure', text1: response.data?.message ?? 'Bank verification failed' });
                    }
                }
            } else {
                setShowVerifyingModal(false);
                if (response?.data?.consecutive_bank_failure == true) {
                    setShowConsecutiveFailureModal(true);
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
            setShowVerifyingModal(false);
        }
    }

    // handle consecutive-failure modal -> route to support
    const _handleGetHelp = () => {
        setShowConsecutiveFailureModal(false);
        navigation.popToTop();
        navigation.navigate('support');
    }

    // API - getting bank details
    const _getBankDetails = async () => {
        try {
            setScreenLoading(true);
            let signup_progress = await _getSignupProgress();
            console.log('signup_progress |', JSON.stringify(signup_progress));

            let bank_details = signup_progress.data?.kyc_data?.bank_details ?? [];
            setBanksList(bank_details);

            let default_index = bank_details?.findIndex((item, index) => item?.is_default == true);
            if (default_index != -1) {
                setDefaultBankIndex(default_index);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <View style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* custom header */}
                <CustomHeader type={1}
                    isV2={true}
                    onBack={_handleBack}
                    label={'Bank Details'} />

                {
                    (screenLoading == true) ? (
                        <IFSHIndicator type={2} />
                    ) : (
                        <View style={[Styles.flexOne]}>
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                                {/* step bar */}
                                <View style={[Styles.paddingHorizontal16, Styles.marginBottom16]}>
                                    <KYCStepProgressCard totalStep={isKycComplaint ? 3 : 4}
                                        currentStep={2} />
                                </View>

                                {
                                    (banksList?.length === 0) &&
                                    <View style={[Styles.marginTop16]}>
                                        <View style={[Styles.padding8, Styles.borderRadius16, Styles.backgroundColorLightOrange, Styles.marginBottom16]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorGoldenOrange]}>
                                                Bank details not found please add bank details to continue.
                                            </Text>
                                        </View>
                                    </View>
                                }

                                {
                                    banksList?.map((item, index) => {

                                        let is_default = defaultBankIndex == index;
                                        return (
                                            <TouchableOpacity key={index}
                                                activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => setDefaultBankIndex(index)}
                                                style={[Styles.padding16, Styles.marginBottom16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                                                <View style={[Styles.row, Styles.alignItemsFlexStart]}>
                                                    <View style={[]}>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                                            {item?.bank_name}
                                                        </Text>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, { color: '#626262' }, Styles.marginTop2]}>
                                                            {item.account_number}
                                                        </Text>
                                                        <View style={[Styles.rowCenter, Styles.marginTop2]}>
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                                {item.account_holder_name}
                                                            </Text>
                                                            <View style={[Styles.height6, Styles.width6, Styles.borderRadius10, Styles.backgroundColorLiteLightGrey, Styles.marginHorizontal4]} />
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                                IFSC:{item.ifsc}
                                                            </Text>
                                                        </View>
                                                    </View>
                                                </View>

                                                {
                                                    (is_default == true) && (
                                                        <Image source={require('../../../Assets/images/green-tick.png')}
                                                            resizeMode={'contain'}
                                                            style={[Styles.heightWidth16]} />
                                                    )
                                                }
                                            </TouchableOpacity>
                                        )
                                    })
                                }
                            </ScrollView>

                            <View style={[Styles.padding16]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.center, Styles.marginBottom40]}
                                    onPress={() => _addAnotherBank()}>
                                    <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter]}>
                                        +Add another bank
                                    </Text>
                                </TouchableOpacity>

                                <PrimaryButton label={"Verify"}
                                    loading={apiLoading}
                                    isDisabled={banksList?.length === 0}
                                    btnStyle={[Styles.borderRadius10]}
                                    onPress={() => _handleVerify()} />
                            </View>
                        </View>
                    )
                }

                {
                    (showVerifyingModal) && (
                        <BankVerifyingModal visible={showVerifyingModal} />
                    )
                }

                {
                    (showConsecutiveFailureModal) && (
                        <InfoModal show={showConsecutiveFailureModal}
                            image={require('../../../Assets/images/bank-pending.png')}
                            title={'Verification unsuccessful'}
                            description={`We're unable to verify your bank account after multiple attempts. Please contact our support team for assistance.`}
                            primaryBtnTxt={'Get help'}
                            onPrimarySubmit={_handleGetHelp} />
                    )
                }
            </View>
        </SafeAreaView>
    )
}