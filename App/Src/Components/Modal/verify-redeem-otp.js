
/*
    File: verify-redeem-otp.js
    Description:  verify-redeem-otp modal 
    Author URL: https://evoqins.com
    Integration: react-redux
    Version:V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard } from 'react-native';
import { useSelector } from 'react-redux';
import Toast from "react-native-toast-message";

// manual import
import { OTPInput } from "../FormElement";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SecondaryButton, PrimaryButton } from "../Button";
import { ToastView } from "../Toast";


export default function VerifyRedeemOTPModal(props) {


    // useSelector variable
    const CUSTOMER_PHONE_NUMBER = useSelector((state) => state.Reducer.USER_DATA?.phone != undefined ? state.Reducer.USER_DATA?.phone : null);

    // useState variables
    const [modalVisible, setModalVisible] = useState(props.show);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false)
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [usePhoneNumber, setUserPhoneNumber] = useState(CUSTOMER_PHONE_NUMBER);

    useEffect(() => {
        // setApiLoading(false);
        setSecond(30);
    }, [props.show]);

    useEffect(() => {
        setApiLoading(props.loadingStatus);
        console.log("load |||", props.loadingStatus);
    }, [props.loadingStatus]);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        }
    }, [second]);

    // show modal
    useEffect(() => {
        setModalVisible(props.show);
    }, [props.show]);


    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status) {
            setOtp(data);
        }
    }

    // validation function
    function _validateFields() {
        if (otp.length != 4) {
            setOtpError('Invalid OTP')
            return false;
        }
        return true;
    }


    // sample handle button function 
    function _handleRedeem(status) {
        console.log('this redeem status ::=>', status);
        if (status == true) {
            Keyboard.dismiss();
            let valid = _validateFields();
            if (valid == true) {
                // setApiLoading(true);
                props.onPress({ status: status, otp: otp });
            }
        } else {
            setSecond(30);
            props.onPress({ status });
        }
    }

    //close modal
    const _onClose = (status) => {
        props.onClose(status);
    }


    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => _onClose(true)} >

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorBlur, Styles.fullHeight, { bottom: 0 }]}
                keyboardShouldPersistTaps={'always'}>

                <TouchableWithoutFeedback onPress={() => _onClose(true)}>
                    <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
                </TouchableWithoutFeedback>



                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.paddingVertical16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        {/* title and close button */}
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16, Styles.marginHorizontal16]}>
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
                            <Text style={[Styles.poppinsSemiBold, Styles.colorBlue]}>
                                {usePhoneNumber.country_code} {usePhoneNumber.number}
                            </Text>
                        </Text>

                        {/* otp input */}
                        <OTPInput
                            label={"Enter your OTP*"}
                            error={otpError}
                            pinInvalid={invalidOtp}
                            onChangeOTP={_handleUpdateOtp} />

                        {/* Resend otp timer */}
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginHorizontal16]}>
                            <View>
                                {
                                    (second > 0) ?
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack, Styles.textAlignCenter]}>
                                            Time remaining {second} {(second > 1) ? 'seconds' : 'second'}
                                        </Text>
                                        :
                                        null
                                }
                            </View>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleRedeem(false)}
                                disabled={second > 0}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight26, Styles.underLine, Styles.paddingRight16, (second > 0) ? Styles.colorLightBlack : Styles.colorBlue]}>
                                    Re-send OTP
                                </Text>
                            </TouchableOpacity>
                        </View>


                        {/* cancel and redeem button */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop24, Styles.marginHorizontal16]}>
                            <View style={[Styles.paddingRight8, Styles.flexOne]}>
                                <SecondaryButton type={1}
                                    label={'Cancel'}
                                    loading={false}
                                    isDisabled={false}
                                    onPress={() => _onClose(true)} />
                            </View>

                            <View style={[, Styles.flexOne]}>
                                <PrimaryButton type={1}
                                    label={'label' ? "Confirm" : "Redeem"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={() => _handleRedeem(true)} />
                            </View>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>

            {/* toast view */}
            <ToastView />
        </Modal >
    )
}