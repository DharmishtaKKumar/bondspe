/* 
    File: update-phone.js
    Description: update phone card file
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/


import React, { useEffect, useState, useRef, createRef } from "react";
import { View, Text, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView, ScrollView, Modal, Keyboard, Platform } from "react-native";
import Toast from "react-native-toast-message";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { CustomTextInput, OTPInput } from "../../Components/FormElement";
import { toastConfig } from "../../../Navigator/route";

export default function UpdatePhoneModal(props) {

    //useref variables
    const numberRef = useRef();
    const otpRef = createRef();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [visible, setVisible] = useState(props.show);
    const [number, setNumber] = useState('');
    const [numberError, setNumberError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [resend, setResend] = useState(null);
    const [second, setSecond] = useState(0);
    const [invalidOtp, setInvalidOtp] = useState(false);
    const [validNumber, setValidNumber] = useState(false);
    const [otpPressed, setOtpPressed] = useState(false);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);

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

    // clear number error
    useEffect(() => {
        if (/^[6-9]\d{10}$/gi.test(number)) {
            setValidNumber(true);
        } else {
            setValidNumber(false);
        }
        setNumberError('');
    }, [number]);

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

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status) {
            setOtp(data);
        }
    }

    // handle send otp
    function _handleSendOtp() {
        setOtpPressed(true);
        setSecond(60);
        // _handleResendOtp();
    }

    // handle resend otp
    function _handleResendOtp() {
        if (second == 0) {
            setResend('RESEND');
            setOtp('');
            setSecond(60);
        }
    }



    const validateFields = () => {
        if (number.length == 0) {
            setNumberError('Number cannot be empty');
            return false;
        }
        else if (/^[6-9]\d{9}$/gi.test(number) == false) {
            setNumberError('Number is not valid');
            return false;
        }
        else if (otp.length == 0) {
            setOtpError('Enter the otp');
            return false;
        }
        else if (otp.length != 4) {
            setOtpError('Provide valid otp');
            return false;
        }
        return true;

    }

    function _handleUpdate() {
        const is_valid = validateFields();
        if (is_valid == true) {
            props.onChange(number, otp);
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={keyBoardOffsetHeight != 0}
                style={[Styles.flexGrowOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                {/* close modal */}
                <TouchableWithoutFeedback>
                    <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd]} />
                </TouchableWithoutFeedback>

                <View style={[Styles.maxHeightFull, Styles.justifyFlexEnd]}>
                    <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.justifyFlexEnd, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24,]}>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                Edit phone number
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _goBack()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                            </TouchableOpacity>
                        </View>

                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                            <CustomTextInput id={'number'}
                                label={'Phone number*'}
                                placeholder={'9876543210'}
                                value={number}
                                focusId={focusId}
                                editable={true}
                                inputRef={numberRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('number')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => numberRef.current.focus()}
                                returnKeyType={'done'}
                                keyboardType={'number-pad'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={numberError}
                                maxLength={10}
                                autoFocus={true}
                                inputButton={(number.length == 10) && true}
                                disableButton={validNumber || second > 0}
                                onSendOtp={_handleSendOtp}
                                onChangeText={value => {
                                    setNumber(value);
                                }} />
                        </View>

                        {/* otp input */}
                        {
                            (otpPressed == true) &&
                            <View>
                                <OTPInput reference={otpRef}
                                    onChangeOTP={_handleUpdateOtp}
                                    label={"OTP received on phone number*"}
                                    error={otpError}
                                    pinInvalid={invalidOtp} />

                                <View style={[Styles.row, Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                        Time remaining {second}s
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

                                <View style={[Styles.rowCenter, Styles.paddingTop24, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                                    <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                        <SecondaryButton label={'Cancel'}
                                            loading={apiLoading}
                                            isDisabled={false}
                                            onPress={_goBack} />
                                    </View>

                                    <View style={[Styles.flexOne]}>
                                        <PrimaryButton label={"Update"}
                                            loading={apiLoading}
                                            isDisabled={false}
                                            onPress={() => _handleUpdate()} />
                                    </View>
                                </View>
                            </View>
                        }

                    </View>
                </View>
            </KeyboardAvoidingView>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal >
    )
}