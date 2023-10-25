
/*
    File: verify-redeem-otp.js
    Description:  verify-redeem-otp modal 
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView } from 'react-native';

// manual import
import { OTPInput } from "../FormElement";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function VerifyRedeemOTPModal(props) {

    // useState variables
    const [modalVisible, setModalVisible] = useState(props.show);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false)
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [resend, setResend] = useState(null);


    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        } else {
            setResend('');
        }
    }, [second]);

    // show modal
    useEffect(() => {
        setModalVisible(props.show);
    }, [props.show]);


    // handle resend otp
    function _handleResendOtp() {
        setResend('RESEND');
        setSecond(30);
    }

    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status) {
            setOtp(data);
        }
    }

    //close modal
    const _onClose = (status) => {
        props.onClose(status);
    }

    // handle modal
    function _handleModal() {

    }


    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => _onClose(true)} >

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexGrowOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                <TouchableWithoutFeedback onPress={() => _onClose(true)}>
                    <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
                </TouchableWithoutFeedback>

                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.paddingVertical16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        {/* title and close button */}
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize18, Styles.poppinsSemiBold, Styles.lineHeight32, Styles.colorBlack]}>
                                Enter OTP
                            </Text>
                            <View style={[Styles.heightWidth32, Styles.borderRadius32, Styles.backgroundColorTealishBlue, Styles.center]}>
                                <Icon name={'close'}
                                    onPress={() => _onClose(true)}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </View>
                        </View>

                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorLightBlack, Styles.marginVertical16, Styles.paddingHorizontal16]}>
                            An OTP has been sent to your registered mobile number.
                            <Text style={[Styles.poppinsSemiBold, Styles.colorBlue]}>+91 7558 667 667</Text>
                        </Text>

                        {/* otp input */}
                        <OTPInput
                            label={"Enter your OTP*"}
                            error={otpError}
                            pinInvalid={invalidOtp}
                            onChangeOTP={_handleUpdateOtp} />

                        {/* Resend otp timer */}
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                            <View>
                                {
                                    (second > 0) ?
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack, Styles.textAlignCenter, Styles.marginLeft8]}>
                                            Time remaining {second} {(second > 1) ? 'seconds' : 'second'}
                                        </Text>
                                        :
                                        null
                                }
                            </View>

                            <TouchableOpacity onPress={_handleResendOtp} activeOpacity={CONSTANTS.activeOpacity}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight26, Styles.underLine, Styles.colorBlue]}>
                                    Re-send OTP
                                </Text>
                            </TouchableOpacity>
                        </View>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop24, Styles.paddingHorizontal16]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onClose(true)}
                                style={[Styles.width160, Styles.height48, Styles.borderWidth1,
                                Styles.borderRadius24, Styles.borderColorTealishBlue, Styles.center]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlack, Styles.paddingVertical6]}>
                                    Cancel
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onClose(false)}
                                style={[Styles.width160, Styles.height48, Styles.borderWidth1, Styles.borderRadius24,
                                Styles.center, Styles.backgroundColorBlue]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorWhite, Styles.paddingVertical6]}>
                                    Redeem
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal >
    )
}