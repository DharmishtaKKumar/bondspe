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
import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { KYCStepProgressCard } from '../../Components/Cards';
import { _getSignupProgress } from '../../../Helper';
import { Store } from '../../../Store';

export default function AuthBankDetails(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [isKycComplaint, setIsKycComplaint] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA.kyc_data?.is_kyc_compliant);
    const [banksList, setBanksList] = useState([]);
    const [screenLoading, setScreenLoading] = useState(true);

    useEffect(() => {
        _getBankDetails();
    }, []);

    // Function - add another bank page
    const _addAnotherBank = async () => {
        navigation.navigate('addBankAuth');
    }

    // Function - verify and add nominee
    const _handleVerify = async () => {
        let is_get = false;
        let api = 'kyc/save-bank';
        let params = {
            account_number: banksList[banksList.length - 1]?.account_number,
            account_holder_name: banksList[banksList.length - 1]?.account_holder_name,
            account_type: banksList[banksList.length - 1]?.account_type_id,
            ifsc: banksList[banksList.length - 1]?.ifsc,
            is_joint_account: banksList[banksList.length - 1]?.is_joint_account ?? false,
        }
        if (isKycComplaint === false) {
            params.bank_proof_url = banksList[banksList.length - 1]?.proof;
        }

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', response, params);
            
            if (response.status_code == 200) {
                navigation.navigate('nomineeDetailAuth', {
                    is_kyc_compliant: isKycComplaint
                });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - getting bank details
    const _getBankDetails = async () => {
        try {
            setScreenLoading(true);
            let signup_progress = await _getSignupProgress();
            console.log('signup_progress |', JSON.stringify(signup_progress));

            setBanksList(signup_progress.data?.kyc_data?.bank_details);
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
                    label={'Bank Details'} />

                {
                    (screenLoading == true) ? (
                        <ActivityIndicators />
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
                                    banksList?.map((item, index) => {
                                        return (
                                            <View key={index}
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
                                                    (item?.is_default == true) && (
                                                        <Image source={require('../../../Assets/images/green-tick.png')}
                                                            resizeMode={'contain'}
                                                            style={[Styles.heightWidth16]} />
                                                    )
                                                }
                                            </View>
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
                                    btnStyle={[Styles.borderRadius10]}
                                    onPress={() => _handleVerify()} />
                            </View>
                        </View>
                    )
                }
            </View>
        </SafeAreaView>
    )
}