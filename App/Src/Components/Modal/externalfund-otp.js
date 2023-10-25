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

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { OTPInput } from "../../Components/FormElement";
import KYCStatusModal from "./kyc-status";


export default function ExternalFundOtp(props) {

    const navigation = useNavigation();

    const [apiLoading, setApiLoading] = useState(false);
    const [visible, setVisible] = useState(props.show);
    const [focusId, setFocusId] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [resend, setResend] = useState(null);
    const [second, setSecond] = useState(0);
    const [invalidOtp, setInvalidOtp] = useState(false);
    const [data, setData] = useState(props.number);
    const [successModal, setSuccessModal] = useState(false);


    useEffect(() => {
        setData(props.data);
        console.log('data', props.number)
    }, [props.data])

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
            setSuccessModal(true);
        }
    }

   // handel nominee modal
   function _handleSuccessModal() {
    setSuccessModal(false);
    navigation.navigate('home');
}

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            {/* close modal */}
            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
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
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                            An OTP has been sent to your registered mobile number.
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlue]}>+91 7558 667 667
                            </Text>
                            <View style={[]}>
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

        </Modal>

    )
}