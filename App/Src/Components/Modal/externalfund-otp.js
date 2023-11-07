/* 
    File: external-otp.js
    Description: external otp card file
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, TouchableOpacity, TouchableWithoutFeedback, SafeAreaView, StatusBar, KeyboardAvoidingView, ScrollView, Modal } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { OTPInput } from "../../Components/FormElement";
import KYCStatusModal from "./kyc-status";
import { Service } from "../../../Service";


export default function ExternalFundOtp(props) {

    const navigation = useNavigation();

    const [apiLoading, setApiLoading] = useState(false);
    const [visible, setVisible] = useState(props.show);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [resend, setResend] = useState(null);
    const [second, setSecond] = useState(0);
    const [invalidOtp, setInvalidOtp] = useState(false);
    const [number, setNumber] = useState(props.number);
    const [successModal, setSuccessModal] = useState(false);
    const [countryCode, setCountryCode] = useState(props.countryCode);
    const [requiredId, setRequiredId] = useState('67676');
    const [otpRef, setOtpRef] = useState('8938');
    const [userRef, setUserRef] = useState('3787');
    const [clientRef, setClientRef] = useState('989');

    useEffect(() => {
        setNumber();
        setCountryCode();
    }, [])

    useEffect(() => {
        _serviceCasInitiate();
        _getStatement();
    }, [])

    // Set seconds
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        } else {
            setResend('');
        }
    }, [second]);

    // handle resend otp
    function _handleResendOtp() {
        if (second == 0) {
            setResend('RESEND');
            setOtp('');
            setSecond(60);
            console.log('handle resend otp');
        }
    }

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status) {
            setOtp(data);
        }
    }


    const validateFields = () => {
        if (otp.length == 0) {
            setOtpError('Enter the otp');
            return false;
        }
        else if (otp.length != 4) {
            setOtpError('Provide valid otp');
            return false;
        }
        return true;
    }


    const _handleConfirm = () => {
        const is_valid = validateFields();
        if (is_valid == true) {
            _serviceCasInitiate();
            // setSuccessModal(true);
        }
    }

    // handel nominee modal
    function _handleSuccessModal() {
        setSuccessModal(false);
        navigation.navigate('home');
    }


    // API - mf-services/cas/initiate
    async function _serviceCasInitiate() {
        let get = false;
        let api = 'mf-services/cas/initiate';
        let params = {
            otp: otp,
            req_id: requiredId,
            otp_ref: otpRef,
            user_subject_reference: otpRef,
            client_ref_no: clientRef
        };
        console.log('req_id',otp, requiredId, otpRef,otpRef, clientRef )
        try {
            let response = await Service(get, api, params);
            console.log('response mf-services/cas/initiate', response)
            if (response.status_code == 200) {
                setSuccessModal(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log('api error', error);
        }
    };


    async function _getStatement() {
        let get = false;
        let api = 'mf-services/cas/get-statement';
        let params = {
            req_id: requiredId,
            client_ref_no: clientRef
        };

        console.log('_getStatement fileds',requiredId, clientRef )
        try {
            let response = await Service(get, api, params);
            console.log('get statement response', response);
            if (response.status_code == 200) {
                
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log('api error', error)
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>


            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorBlur,{ bottom: 0 }]}
                keyboardShouldPersistTaps={'always'}>

                {/* close modal */}
                <TouchableWithoutFeedback>
                    <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
                </TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.maxHeightFull70,  Styles.justifyFlexEnd, Styles.marginTopMinus24, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, { maxHeight: '80%' }]}>

                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                Enter OTP
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _goBack()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    style={[Styles.backgroundColorTealishBlue, Styles.colorBlack, Styles.borderRadius38, Styles.padding4]} />
                            </TouchableOpacity>
                        </View>


                        <View style={[Styles.paddingTop24]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                An OTP has been sent to your registered mobile number.
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlue]}>
                                    {props.countryCode} {props.number}{' '}
                                </Text>
                                <View style={[Styles.marginTop24]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                        Edit
                                    </Text>
                                    <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                </View>
                            </Text>
                        </View>

                        <View style={[Styles.paddingTop24]}>
                            <OTPInput
                                onChangeOTP={_handleUpdateOtp}
                                type={1}
                                label={"Enter your OTP*"}
                                error={otpError}
                                pinInvalid={invalidOtp} />

                            <View style={[Styles.row]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                    Time remaining {second}{(second > 1) ? 'seconds' : 'second'}
                                </Text>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleResendOtp}
                                    style={[Styles.paddingLeft32, Styles.column, Styles.paddingTop4]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                        Resend OTP
                                    </Text>
                                    <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                </TouchableOpacity>
                            </View>

                        </View>

                        <View style={[Styles.rowCenter, Styles.paddingTop24,]}>
                            <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                <SecondaryButton
                                    label={'Cancel'}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_goBack} />
                            </View>

                            <View style={[Styles.flexOne]}>
                                <PrimaryButton
                                    label={"Confirm"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleConfirm}
                                />
                            </View>
                        </View>

                    </View>
                </View>

                {
                    (successModal) &&
                    <KYCStatusModal show={successModal}
                        status={1} // 1- Success, 2- Failure
                        kycStatus={true} // kyc complaint or not
                        onSelect={_handleSuccessModal}
                    />
                }
            </KeyboardAvoidingView>
        </Modal>

    )
}