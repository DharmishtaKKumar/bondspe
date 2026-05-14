/*
    File: rebalance-confirmation.js
    Description:  rebalance confirmation modal 
    Author URL: https://evoqins.com
    Integration: react-redux, react-native-toast-message
    Version:V1.1
*/

import React, { useState, useEffect, Fragment } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard, Platform, ImageBackground, Image } from 'react-native';
import Toast from 'react-native-toast-message';

// manual import
import { OTPInput } from "../FormElement";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SecondaryButton, PrimaryButton } from "../Button";
import { _get2FAOtp } from '../../../Helper';
import { toastConfig } from "../../../Navigator/route";
import { Service } from "../../../Service";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function RebalanceConfirmationModal(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [modalVisible, setModalVisible] = useState(props.show);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false)
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [type, setType] = useState(props.type);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
    const [UIStatus, setUIStatus] = useState(1);

    useEffect(() => {
        const keyboardWillShowListener = Keyboard.addListener("keyboardDidShow", (e) => {
            setKeyboardOffsetHeight(e.endCoordinates.height);
        });
        const keyboardWillHideListener = Keyboard.addListener("keyboardDidHide", () => {
            setKeyboardOffsetHeight(0);
        });
        return () => {
            keyboardWillHideListener.remove();
            keyboardWillShowListener.remove();
        };
    }, []);

    //initial render
    useEffect(() => {
        _requestOtp(type);
    }, [props.show]);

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
        if (status == true) {
            setOtp(data);
        } else {
            setOtp('');
        }
    }

    // validation function
    function _validateFields() {
        if (otp.length != 4) {
            setOtpError('Please enter a valid OTP')
            return false;
        }
        return true;
    }

    // handling confirm buttons
    function _handleConfirm() {
        if (UIStatus == 0) {
            Keyboard.dismiss();
            let valid = _validateFields();
            if (valid == true) {
                _confirmOtp();
            }
        } else {
            props.onClose();
            navigation.popToTop();
        }
    }

    //close modal
    const _onClose = () => {
        if (UIStatus == 0) {
            props.onClose();
        } else {
            props.onClose();
            navigation.popToTop();
        }
    }

    // API - get otp
    async function _requestOtp(type) {
        try {
            setSecond(30);
            let response = await _get2FAOtp(type);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP send successfully on your device' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    };

    // API - confirm rebalance otp
    async function _confirmOtp() {
        let is_get = false;
        let api = 'rebalance/consent';
        let params = {
            skip: false,
            otp: otp
        }

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                setUIStatus(1);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            style={{ zIndex: 999 }}
            onRequestClose={() => _onClose()} >

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>


                <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd]}>
                    <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                        {
                            (UIStatus == 0) ? (
                                <View style={[Styles.paddingVertical16]}>

                                    {/* title and close button */}
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16, Styles.marginHorizontal16]}>
                                        <Text style={[Styles.fontSize18, Styles.poppinsSemiBold, Styles.lineHeight32, Styles.colorBlack]}>
                                            Enter OTP
                                        </Text>

                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                            onPress={() => _onClose(true)}>
                                            <Icon name={'close'}
                                                size={CONSTANTS.Width20}
                                                color={COLORS.BLACK} />
                                        </TouchableOpacity>
                                    </View>

                                    {/* otp input */}
                                    <OTPInput label={"Enter your OTP*"}
                                        error={otpError}
                                        maxLength={4}
                                        pinInvalid={invalidOtp}
                                        onFocus={false}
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
                                            disabled={second > 0}
                                            onPress={() => _requestOtp(type)}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight26, Styles.underLine, Styles.paddingRight16, (second > 0) ? Styles.colorLightBlack : Styles.colorBlue]}>
                                                Re-send OTP
                                            </Text>
                                        </TouchableOpacity>
                                    </View>

                                </View>
                            ) : (
                                <ImageBackground source={require('../../../Assets/images/success_modal_bg.png')}
                                    style={[Styles.padding16]}
                                    imageStyle={[Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                                    <View style={[Styles.center]}>
                                        <View style={[Styles.width173, Styles.marginTop8, Styles.height156]}>
                                            <Image source={props.image ? props.image : require('../../../Assets/images/success.png')}
                                                resizeMode="contain"
                                                style={[Styles.fullHeight, Styles.fullWidth]} />
                                        </View>

                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.marginTop16, Styles.colorBlack, Styles.textAlignCenter, props.titleStyle && props.titleStyle]}>
                                            Rebalance Initiated
                                        </Text>

                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey, Styles.marginTop8, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                                            Your portfolio rebalance has been initiated successfully. You can track the rebalance order in the order listing screen. We will also send you a notification via email regarding the rebalance updates.
                                        </Text>
                                    </View>
                                </ImageBackground>
                            )
                        }

                        {/* cancel and redeem button */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.margin16, Styles.marginTop24, Styles.safeAreaBottom]}>
                            {
                                (UIStatus == 0) && (
                                    <View style={[Styles.flexOne, Styles.marginRight8]}>
                                        <SecondaryButton
                                            btnStyle={[Styles.borderRadius10]}
                                            label={'Cancel'}
                                            onPress={_onClose} />
                                    </View>
                                )
                            }
                            <View style={[Styles.flexOne]}>
                                <PrimaryButton loading={apiLoading}
                                    btnStyle={[Styles.borderRadius10]}
                                    label={UIStatus == 0 ? 'Confirm' : 'Home'}
                                    onPress={() => _handleConfirm()} />
                            </View>
                        </View>
                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView>

            <Toast position='bottom'
                bottomOffset={keyBoardOffsetHeight + 20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}