/*
    File: manage-nominees.js
    Description:  manage-nominees screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { Text, View, KeyboardAvoidingView, SafeAreaView, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { RadioGroup } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { Store } from '../../../Store';
import { _get2FAOtp, _getProfile, _getSignupProgress } from '../../../Helper';
import { Service } from '../../../Service';
import { ToastView } from '../../Components/Toast';
import { KYCStatusModal, VerifyRedeemOTPModal } from '../../Components/Modal';

const NOMINEE_OPTION = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];


export default function ManageNominee(props) {

    // navigation variable
    const navigation = useNavigation();

    //useState variables
    const [nomineeOpition, setNomineeOption] = useState(1);
    const [apiLoading, setApiLoading] = useState(false);
    const [screenLoading, setScreenLoading] = useState(true);
    const [nomineeData, setNomineeData] = useState([]);
    const [nomineeAvlOtp, setNomineeAvlOtp] = useState(false);
    const [successUpdate, setSuccessUpdate] = useState(false);
    const [failureUpdate, setFailureUpdate] = useState(false);


    useEffect(() => {
        const unSubscribe = navigation.addListener('focus', () => {
            _getNominee();
        });
        return unSubscribe;
    }, [navigation]);

    //selection of radio button
    function _handleSelect(data) {
        setNomineeOption(data);
    }

    //handling close icon
    const _onClose = () => {
        navigation.goBack();
    }

    //handling update button
    const _handleUpdateNominee = () => {
        console.log('_handleUpdateNominee');
        _nomineeAvaliable();
        _verifyOtpUpdate();
        setNomineeAvlOtp(true)
        // navigation.navigate('home')
        // Show verify-redeem-otp modal
        // pass type and data  {is_nominee_available : false}
        // call upsert-nominee API 
        // show error or success in toast
        // close the modal/screen and call profile API
    }

    //handling add nominee button
    const _handleAddNominee = () => {
        setApiLoading(true);
        navigation.navigate('edit-nominee', {
            nomineeData: nomineeData
        });
        setApiLoading(false);
    }

    // handel nominee success updation modal
    function _handleSuccessUpdateModal() {
        setSuccessUpdate(false);
        navigation.navigate('home');
    }

    //handling failure modal
    function _handleFailureUpdateModal() {
        setFailureUpdate(false);
    }

    //handling verify redeem otp modal
    const _closeNomineeOtpModal = (status) => {
        setNomineeAvlOtp(status);
    }

    // API - Signup progress for Nominee details
    const _getNominee = async () => {
        setScreenLoading(true);
        await _getSignupProgress();
        let user_data = Store.getState().Reducer.USER_DATA;
        if (user_data.nominee.length == 0) {
            setNomineeOption(2);
        } else {
            setNomineeOption(1)
            // console.log('user_data.nominee', user_data.nominee);
            setNomineeData(user_data.nominee);
        }
        setScreenLoading(false);
    }


    //handling the otp modal
    function _handleNomineeOtpModal({ status, otp }) {
        if (status == true) {
            _nomineeAvaliable(otp);
        } else {
            // _onClose();
            setFailureUpdate(true);
        }
    }

    // API - get otp
    async function _verifyOtpUpdate() {
        try {
            let response = await _get2FAOtp('Nominee');
            // console.log("otp", response);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                const profile = await _getProfile();
                // setSuccessUpdate(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // API - profile/upsert-nominee
    async function _nomineeAvaliable(otp) {
        setApiLoading(true);
        let get = false;
        let api = 'profile/upsert-nominee';
        let params = {
            is_nominee_available: (nomineeOpition === 1),
            otp: otp,
            // nominee: []
        }
        try {
            let response = await Service(get, api, params);
            // console.log('response????', response, params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                const profile = await _getProfile();
                setSuccessUpdate(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (err) {
            // console.log('err', err);
            setApiLoading(false);
        }
    }


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Manage nominee"} />

            {
                screenLoading == false ?

                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        contentContainerStyle={[Styles.flexGrowOne]}
                        style={[Styles.flexOne]}
                        showsVerticalScrollIndicator={false}>

                        <View style={[Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                                Nominee details
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.marginTop24, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                            <Icon name={'info-circle'}
                                size={CONSTANTS.Width20}
                                color={COLORS.GOLDEN_ORANGE}
                                style={[Styles.marginRight8]} />
                            <Text style={[Styles.width258, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange]}>
                                To comply with regulations, it is mandatory to do 2-factor authentication (2FA) when opting in or out of nominees.
                            </Text>
                        </View>

                        <View style={[Styles.marginTop16]}>
                            <RadioGroup
                                data={NOMINEE_OPTION}
                                type={1}
                                label={"Do you want to add a nominee to your investment account?"}
                                selectedItem={nomineeOpition}
                                onSelectItem={_handleSelect} />
                        </View>


                        {
                            (nomineeOpition == 1) &&
                            <View>
                                {/* {
                                    (nomineeOpition == 1 && nomineeData.length > 0) ?
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.column, Styles.paddingTop16, Styles.alignSelfFlexEnd, Styles.paddingRight24]}
                                            onPress={() => _handleEdit()}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                                                Edit
                                            </Text>
                                            <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                        </TouchableOpacity>
                                        :
                                        null
                                } */}

                                <View>
                                    {
                                        nomineeData.map((item, index) => {
                                            return (
                                                <View key={index}>
                                                    <View style={[Styles.marginHorizontal16, Styles.marginTop16, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                                        <View style={[Styles.row]}>
                                                            <View style={[Styles.flexOne]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                    Nominee name
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.name}
                                                                </Text>
                                                            </View>
                                                            <View style={[Styles.flexOne]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                    Relation
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.relation_name}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                        <View style={[Styles.row, Styles.paddingTop16]}>
                                                            <View style={[Styles.flexOne]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                    Allocation
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.allocation}
                                                                </Text>
                                                            </View>
                                                            <View style={[Styles.column, Styles.flexOne]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                    Date of birth
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.dob}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                        {
                                                            item.guardian_name != null &&
                                                            <View>
                                                                <View style={[Styles.row, Styles.paddingTop16]}>
                                                                    <View style={[Styles.flexOne]}>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                            Guardian name
                                                                        </Text>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                            {item.guardian_name}
                                                                        </Text>
                                                                    </View>
                                                                    <View style={[Styles.column, Styles.flexOne]}>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                            Guardian PAN no.
                                                                        </Text>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                            {item.guardian_pan}
                                                                        </Text>
                                                                    </View>
                                                                </View>
                                                                <View style={[Styles.row, Styles.paddingTop16]}>
                                                                    <View style={[Styles.flexOne]}>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                            Guardian relation
                                                                        </Text>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                            {item.relation_name}
                                                                        </Text>
                                                                    </View>
                                                                </View>
                                                            </View>
                                                        }

                                                    </View>
                                                </View>
                                            )
                                        })
                                    }
                                </View>
                            </View>
                        }

                    </ScrollView>
                    :
                    <ActivityIndicators color={COLORS.PRIMARY_COLOR}
                        size={'small'} />
            }


            {
                nomineeOpition == 1 ?
                    <View style={[Styles.paddingHorizontal16, Styles.paddingVertical14]}>
                        <PrimaryButton label={"Manage nominee"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleAddNominee()} />
                    </View>
                    :
                    <View style={[Styles.paddingHorizontal16, Styles.paddingVertical14, nomineeData.length == 0 && [Styles.opacity48]]}>

                        <PrimaryButton label={"Update nominee"}
                            loading={apiLoading}
                            isDisabled={nomineeData.length == 0 ? true : false}
                            onPress={() => _handleUpdateNominee()} />
                    </View>
            }

            {
                (failureUpdate) &&
                <KYCStatusModal show={failureUpdate}
                    type={2}
                    status={2} // 1- Success, 2- Failure
                    kycStatus={true} // kyc complaint or not
                    onSelect={_handleFailureUpdateModal}
                />
            }

            {
                (successUpdate) &&
                <KYCStatusModal show={successUpdate}
                    status={1} // 1- Success, 2- Failure
                    kycStatus={true} // kyc complaint or not
                    onSelect={_handleSuccessUpdateModal}
                />
            }

            {
                nomineeAvlOtp == true &&
                <VerifyRedeemOTPModal show={nomineeAvlOtp}
                    lable={'label'}
                    loadingStatus={apiLoading}
                    onClose={() => _closeNomineeOtpModal(false)}
                    onPress={_handleNomineeOtpModal} />
            }

            {/* Toast view */}
            <ToastView />

        </SafeAreaView >
    )

}
