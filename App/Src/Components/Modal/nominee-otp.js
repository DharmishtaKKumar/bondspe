/* 
    File: external-otp.js
    Description: external otp card file
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState, useRef, createRef } from "react";
import { View, Text, Image, TouchableOpacity, TouchableWithoutFeedback, StatusBar, KeyboardAvoidingView, ScrollView, Modal, Platform } from "react-native";
import Toast from "react-native-toast-message";
import { SafeAreaView } from "react-native-safe-area-context";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { OTPInput } from "../../Components/FormElement";
import KYCStatusModal from "./kyc-status";
import { toastConfig } from "../../../Navigator/route";

export default function NomineeOtp(props) {

    // reference variable
    const otpRef = createRef();

    // useState variables
    const [visible, setVisible] = useState(props.show);
    const [second, setSecond] = useState(0);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');

    // Set seconds
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        } else {
            setResend('');
        }
    }, [second]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status == true) {
            setOtp(data);
        } else {
            setOtp('');
        }
    }

    // handle resend otp
    function _handleResendOtp() {
        if (second == 0) {
            setResend('RESEND');
            setOtp('');
            setSecond(60);
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={false}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                {/* close modal */}
                <TouchableWithoutFeedback>
                    <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
                </TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.marginTopMinus24, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.safeAreaBottom]}>

                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                Enter OTP
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding4]}
                                onPress={() => _goBack()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>
                        </View>

                        <View style={[Styles.paddingTop24]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                An OTP has been sent to your registered mobile number.
                                {/* <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlue]}>
                                    {props.countryCode} {props.number}{' '}
                                </Text> */}
                            </Text>
                        </View>

                        <View style={[Styles.paddingTop24]}>
                            <OTPInput
                                // reference={otpRef}
                                onChangeOTP={_handleUpdateOtp}
                                type={1}
                                maxLength={4}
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

                    </View>
                </View>

            </KeyboardAvoidingView>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}