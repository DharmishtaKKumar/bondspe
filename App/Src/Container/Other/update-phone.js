/* 
    File: update-phone.js
    Description: update phone card file
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView, ScrollView, Modal, Keyboard, Platform } from "react-native";
import Toast from 'react-native-toast-message';

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { OTPInput, PhoneInput } from "../../Components/FormElement";
import { Service } from "../../../Service";
import { toastConfig } from "../../../Navigator/route";

export default function UpdatePhoneModal(props) {

    //useRef variables
    const numberRef = useRef();
    const oldOtpRef = useRef();
    const newOtpRef = useRef();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [sendOtpLoading, setSendOtpLoading] = useState(false);
    const [visible, setVisible] = useState(props.show);
    const [number, setNumber] = useState('');
    const [numberError, setNumberError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [oldOtp, setOldOtp] = useState('');
    const [oldOtpError, setOldOtpError] = useState('');
    const [newOtp, setNewOpt] = useState('');
    const [newOtpError, setNewOtpError] = useState('');
    const [resend, setResend] = useState(null);
    const [second, setSecond] = useState(0);
    const [validNumber, setValidNumber] = useState(false);
    const [otpPressed, setOtpPressed] = useState(false);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
    const [focusOldNumber, setFocusOldNumber] = useState(false);
    const [focusNewNumber, setFocusNewNumber] = useState(false);
    const [createdNum, setCreatedNum] = useState(false);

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
        if (/^[6-9]\d{9}$/.test(number)) {
            setValidNumber(true);
        } else {
            setValidNumber(false);
        }
        setNumberError('');
    }, [number]);

    // clear old otp error
    useEffect(() => {
        setOldOtpError('');
    }, [oldOtp]);

    // clear new otp error
    useEffect(() => {
        setNewOtpError('');
    }, [newOtp]);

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

    // handle update otp
    function _handleUpdateOtp(status, data, type) {
        if (type == 1) {
            if (status == true) {
                setFocusOldNumber(false);
                setFocusNewNumber(true);
                setOldOtp(data);
            } else {
                setOldOtp('');
            }
        } if (type == 2) {
            if (status == true) {
                setNewOpt(data);
                setFocusNewNumber(false);
            } else {
                setNewOpt('');
            }
        }
    }

    // handle send otp
    function _handleSendOtp() {
        // Only validate the phone number here. The OTP fields are validated
        // separately on Update; validating them here would block re-sending
        // once otpPressed becomes true.
        const is_valid = validateNumber();
        if (is_valid == true) {
            Keyboard.dismiss();
            numberRef.current && numberRef.current.blur();
            _changePhoneNumber(null);
        }
    }

    // handle resend otp
    function _handleResendOtp() {
        if (second == 0) {
            setResend('RESEND');
            setOldOtp('');
            setSecond(30);
            _changePhoneNumber('RESEND');
        }
    }

    // validate only the phone number (used when sending/resending OTP)
    const validateNumber = () => {
        if (number.length == 0) {
            setNumberError('Number cannot be empty');
            return false;
        }
        else if (/^[6-9]\d{9}$/.test(number) == false) {
            setNumberError('Number is not valid');
            return false;
        }
        return true;
    }

    // handle validation
    const validateFields = () => {
        if (number.length == 0) {
            setNumberError('Number cannot be empty');
            return false;
        }
        else if (/^[6-9]\d{9}$/gi.test(number) == false) {
            setNumberError('Number is not valid');
            return false;
        }
        if (otpPressed) {
            if (oldOtp.length == 0) {
                setOldOtpError('Please provide the OTP received in old phone number');
                return false;
            }
            else if (oldOtp.length != 4) {
                setOldOtpError('please give a valid OTP');
                return false;
            } else if (newOtp.length == 0) {
                setNewOtpError('Please provide the OTP received in new phone number');
                return false;

            } else if (newOtp.length != 4) {
                setNewOtpError('Please give a valid OTP');
                return false;
            }
        }
        return true;
    }

    //handle primary button
    function _handleUpdate() {
        const is_valid = validateFields();
        if (is_valid == true) {
            _verifyOtp();
        }
    }

    // focus input
    const _getFocusInput = (focused) => {
        setFocusId(focused);
        if (focused == 'old') {
            newOtpRef.current.focus();
            oldOtpRef.current.blur();
        }
    }

    // API -Change phone number
    async function _changePhoneNumber(type) {
        let is_get = false;
        let api = 'profile/change-mobile';
        let params = {
            phone_number: number,
            country_code: '+91',
            type: type
        };
        setSendOtpLoading(true);
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'Otp send on your old and new phone number' });
                setCreatedNum(true);
                // Only start the OTP step / countdown once the OTP is actually sent.
                setOtpPressed(true);
                setFocusOldNumber(true);
                setSecond(30);
            } else {

                if (response.message == 'An account already exists with this mobile number') {
                    setCreatedNum(false);
                }
                // Keep the Send OTP button clickable so the user can correct the
                // number. Only collapse back to the number step on the initial send
                // (not on resend, where the OTP section should stay visible).
                if (type == null) {
                    setOtpPressed(false);
                }
                setSecond(0);
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            if (type == null) {
                setOtpPressed(false);
            }
            setSecond(0);
            console.log('api error');
        } finally {
            setSendOtpLoading(false);
        }
    }

    // API -Change phone number
    async function _verifyOtp() {
        let is_get = false;
        let api = 'profile/verify-mobile-otp';
        let params = {
            phone_number: number,
            current_mobile_otp: newOtp,
            new_mobile_otp: oldOtp,
            country_code: '+91',
        };
        try {
            let response = await Service(is_get, api, params);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'Success' });
                setTimeout(() => {
                    props.onClose();
                }, 1000);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log('api error');
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                {/* close modal */}
                <TouchableWithoutFeedback>
                    <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
                </TouchableWithoutFeedback>


                <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.justifyFlexEnd, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>

                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                Edit phone number
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                onPress={_goBack}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}
                            scrollEnabled={true}
                            bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}>


                            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>

                                <PhoneInput id={'phone'}
                                    isCountriesDisabled={true}
                                    label={'Mobile number*'}
                                    placeholder={'9876543210'}
                                    value={number}
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={numberRef}
                                    returnKeyType={'done'}
                                    keyboardType={'number-pad'}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    multiline={false}
                                    maxLength={10}
                                    error={numberError}
                                    onFocus={() => _onFocusAnimation('phone')}
                                    onBlur={() => _onBlurAnimation()}
                                    // onSubmitEditing={_handleGetOtp}
                                    inputButton={(number.length == 10) && true}
                                    buttonLoading={sendOtpLoading}
                                    disableButton={!validNumber || second > 0 || sendOtpLoading}
                                    onSendOtp={_handleSendOtp}
                                    onSubmitEditing={() => Keyboard.dismiss()}
                                    onChangeText={(value) => {
                                        setNumber(value);
                                    }}
                                />
                            </View>

                            {/* otp input */}
                            {
                                (otpPressed == true) &&
                                <View>
                                    {
                                        (createdNum == true) &&
                                        <View>
                                            <OTPInput id={'old'}
                                                label={"OTP received on old phone number*"}
                                                error={oldOtpError}
                                                maxLength={4}
                                                onFocus={focusOldNumber}
                                                onChangeOTP={(status, data) => { _handleUpdateOtp(status, data, 1) }} />

                                            <OTPInput id={'new'}
                                                reference={newOtpRef}
                                                maxLength={4}
                                                label={"OTP received on new phone number*"}
                                                error={newOtpError}
                                                onFocus={focusNewNumber}
                                                onChangeOTP={(status, data) => { _handleUpdateOtp(status, data, 2) }} />

                                            {/* resend otp */}
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                                                {
                                                    (second > 0) ?
                                                        <Fragment>
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                                                Time remaining {second} {(second > 1) ? 'seconds' : 'second'}
                                                            </Text>
                                                        </Fragment>
                                                        :
                                                        <View />
                                                }

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    disabled={second > 0}
                                                    onPress={_handleResendOtp}
                                                    style={[Styles.paddingLeft32, Styles.column, Styles.paddingTop4]}>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, (second > 0) ? Styles.colorLiteLightGrey : Styles.colorBlue]}>
                                                        Resend OTP
                                                    </Text>
                                                    <View style={[Styles.borderBottomWidth1, (second > 0) ? Styles.borderColorLightGrey : Styles.borderColorBlue]} />
                                                </TouchableOpacity>
                                            </View>

                                            {/* cancel and update button */}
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
                                                        onPress={_handleUpdate} />
                                                </View>
                                            </View>
                                        </View>
                                    }
                                </View>
                            }

                        </ScrollView>
                    </View>

                    <Toast position='bottom'
                        bottomOffset={20}
                        config={toastConfig}
                        autoHide={true}
                        onPress={() => Toast.hide()} />

                </View>
            </KeyboardAvoidingView >
        </Modal >
    )
}