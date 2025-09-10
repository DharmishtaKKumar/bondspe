/* 
    File: manage-email.js
    Description: manage email card file
    Author URI : https://evoqins.com
    Integration: react-native-toast-message, react-redux
    Version: V1.1
*/

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, TouchableOpacity, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Modal, Platform } from "react-native";
import { useSelector } from 'react-redux';
import Toast from "react-native-toast-message";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { CustomTextInput } from "../../Components/FormElement";
import { Service } from "../../../Service";
import { _getSignupProgress } from "../../../Helper";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ManageEmailModal(props) {

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    //useRef variables
    const emailRef = useRef();
    const otpRef = useRef();
    const otpRequested = useRef(false);

    //useState variables
    const [focusId, setFocusId] = useState('');
    const [visible, setVisible] = useState(props.show);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [resend, setResend] = useState(null);
    const [second, setSecond] = useState(0);
    const [validEmail, setValidEmail] = useState(false);
    const [otpPressed, setOtpPressed] = useState(false);
    const [editButtonStatus, setEditButtonStatus] = useState(false);
    const [verifiedUser, setVerifiedUser] = useState(false);
    const [apiLoading, setApiLoading] = useState(false);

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

    useEffect(() => {
        if (email.length != 0) {
            if (email == verifiedUser) {
                setEditButtonStatus(true);
            } else {
                setEditButtonStatus(false);
            }
        }
    }, [email]);

    useEffect(() => {
        setVerifiedUser(SIGNUP_PROGRESS_DATA.kyc_data.is_email_verified);
    }, []);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            const otp_timer = setTimeout(() => setSecond(second - 1), 1000);
            return () => clearTimeout(otp_timer);
        }
    }, [second]);

    // clear email error
    useEffect(() => {
        if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setValidEmail(true);
        } else {
            setValidEmail(false);
        }
        setEmailError('');
    }, [email]);

    // clear otp error
    useEffect(() => {
        setOtpError('');
    }, [otp]);

    // handle send otp
    function _handleSendOtp(type) {
        setEmailError('');
        if (type == 1 && validEmail != true) {
            setEditButtonStatus(true);
            _emailOtp('null');
        } else if (validEmail == true) {
            setEmailError('Invalid email');
        } else {
            setEditButtonStatus(false);
            setOtpPressed(false);
        }
    }

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // handle resend otp
    function _handleResendOtp(type) {
        if (second == 0) {
            _emailOtp('RESEND');
            setOtp('');
            setSecond(30);
        }
    }

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    //validating the input
    const validateFields = () => {
        if (email.length == 0) {
            setEmailError('Please provide your email id');
            if (emailRef.current) {
                emailRef.current.focus();
            }
            return false;
        } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setEmailError('Please enter a valid email id');
            if (emailRef.current) {
                emailRef.current.focus();
            }
            return false;
        } else if (otpRequested.current == false && otp.length == 0) {
            Toast.show({ type: 'failure', text1: 'Press the "Send OTP" button to verify email id' });
            return false;
        } else if (otp.length == 0) {
            // else if (otp.length == 0 && editButtonStatus == false) {
            if (otpPressed && editButtonStatus == true) {
                setOtpError('Enter the OTP received on your registered mail id');
            } else {
                Toast.show({ type: 'failure', text1: 'Press the "Send OTP" button to verify email id' });
            }
            setTimeout(() => {
                if (otpRef.current) {
                    otpRef.current.focus();
                }
            }, 700);
            return false;
        } else if (otp.length < 4 && editButtonStatus == false) {
            setOtpError('Please enter a valid OTP');
            return false;
        }
        // {
        //     (props.type == 1) ?
        //         props.validate();
        //         :
        //         props.confirm()
        // }
        return true;
    }

    //Function - handle the confirm button
    function _handleConfirmButton() {
        const is_valid = validateFields();
        if (is_valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            _verifyEmailOtp();
        }
    }

    // handle show otp input
    function _showOtpInput() {
        emailRef.current.blur();
        setOtpPressed(true);
        setSecond(30);
        setTimeout(() => {
            if (otpRef.current) {
                otpRef.current.focus();
            }
        }, 700);
    }

    //API call for email otp
    async function _emailOtp(type) {
        let is_get = false;
        let api = 'kyc/send-otp';
        let params = {
            "email": email,
            "type": type  // null : send otp, RESEND: resend otp
        }
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                if (type == 'null') {
                    _showOtpInput();
                }
                otpRequested.current = true;
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });
        }
    }

    //API - call for verifying the email otp
    async function _verifyEmailOtp() {
        let is_get = false;
        let api = 'kyc/verify-email-otp';
        let params = {
            "email_otp": otp
        }
        try {
            let response = await Service(is_get, api, params);
            console.log('rsbcnjsck', response);
            if (response.status_code == 200) {
                let update_signup_progress = await _getSignupProgress();
                if (props.type == 1) {
                    props.validate();
                } else {
                    props.confirm()
                }
                setApiLoading(false);
            } else {
                console.log('dscdskjcsd');
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (error) {
            // Toast.show({ type: 'failure', text1: error });
        }
    }

    return (

        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={visible}
            onRequestClose={() => _goBack()} >

            <TouchableWithoutFeedback onPress={() => _goBack()}>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>


            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                // keyboardVerticalOffset={CONSTANTS.WidthMinus40}
                keyboardShouldPersistTaps={'always'}>

                <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd]}>
                    <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>

                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom8]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack, Styles.marginTop8]}>
                                Email OTP verification
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                onPress={() => _goBack()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>
                        </View>

                        <View>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.paddingBottom8]}
                                numberOfLines={2}>
                                Email verification is required to receive updates on the order status.
                            </Text>

                            <CustomTextInput id={'email'}
                                placeholder={'johndoe@gmail.com'}
                                value={email}
                                focusId={focusId}
                                editable={editButtonStatus == false}
                                addressOpacity={false}
                                inputRef={emailRef}
                                autoCapitalize={'none'}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                keyboardType={'email-address'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={emailError}
                                maxLength={null}
                                caretHidden={false}
                                validInput={false}
                                inputButton={validEmail != true}
                                buttonType={(editButtonStatus == false) ? 1 : 2}
                                // disableButton={otpSend}
                                onEndEditing={() => _onBlurAnimation()}
                                onFocus={() => _onFocusAnimation('email')}
                                onSubmitEditing={() => { _handleSendOtp((editButtonStatus == false) ? 1 : 2) }}
                                onSendOtp={_handleSendOtp}
                                onChangeText={value => {
                                    setEmail(value);
                                }} />

                            {
                                (otpPressed && editButtonStatus == true) &&
                                <View>
                                    <CustomTextInput id={'otp'}
                                        label={'OTP received on Email ID*'}
                                        placeholder={'4616'}
                                        value={otp}
                                        focusId={focusId}
                                        editable={true}
                                        inputRef={otpRef}
                                        placeholderTextColor={COLORS.LAVENDER_GREY}
                                        onFocus={() => _onFocusAnimation('otp')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        returnKeyType={'done'}
                                        keyboardType={'number-pad'}
                                        secureTextEntry={false}
                                        selectionColor={COLORS.GREY}
                                        error={otpError}
                                        maxLength={4}
                                        validInput={false}
                                        onSubmitEditing={() => _handleConfirmButton()}
                                        onChangeText={value => {
                                            setOtp(value);
                                        }} />


                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16]}>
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
                                            disabled={second > 0 || validEmail == true}
                                            onPress={_handleResendOtp}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, (second == 0) ? [Styles.colorBlue] : [Styles.colorGrey]]}>
                                                Resend OTP
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            }
                        </View>

                        {/* cancel and apply button */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.justifyFlexEnd, Styles.backgroundColorWhite]}>
                            <View style={[Styles.flexOne, Styles.marginRight8]}>
                                <SecondaryButton
                                    label={'Cancel'}
                                    isDisabled={false}
                                    onPress={() => _goBack()} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <PrimaryButton
                                    label={'Confirm'}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={() => _handleConfirmButton()} />
                            </View>
                        </View>
                    </View>
                    <Toast position='bottom'
                        bottomOffset={20}
                        config={toastConfig}
                        autoHide={true}
                        onPress={() => Toast.hide()} />
                </SafeAreaView>
            </KeyboardAvoidingView >

        </Modal >

    )
}