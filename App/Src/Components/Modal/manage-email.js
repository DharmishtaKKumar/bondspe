/* 
    File: manage-email.js
    Description: manage email card file
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/


import React, { useEffect, useState, useRef, createRef } from "react";
import { View, Text, Image, TouchableOpacity, Fragment, TouchableWithoutFeedback, SafeAreaView, StatusBar, KeyboardAvoidingView, ScrollView, Modal, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { CustomTextInput, OTPInput } from "../../Components/FormElement";


export default function ManageEmailModal(props) {

    const emailRef = useRef();
    const otpRef = useRef();

    const [focusId, setFocusId] = useState('');
    const [visible, setVisible] = useState(props.show);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [resend, setResend] = useState(null);
    const [second, setSecond] = useState(0);
    const [validEmail, setValidEmail] = useState(false);
    const [editButtonStatus, setEditButtonStatus] = useState(false);
    const [otpSend, setOtpSend] = useState(false);
    const [otpPressed, setOtpPressed] = useState(false);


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
            setOtpSend(false);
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
        console.log('handling the send otp');
        setOtpPressed(true);
        // setSecond(60);
    }


    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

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

    }


    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    function _handleApplyButton() {
        if (email.length == 0) {
            setEmailError('Email is required');
            if (emailRef.current) {
                emailRef.current.focus();
            }
            return false;
        } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setEmailError('Invalid email');
            if (emailRef.current) {
                emailRef.current.focus();
            }
            return false;
        } else if (otp.length == 0 && editButtonStatus == false) {
            setOtpError('OTP is required');
            setTimeout(() => {
                if (otpRef.current) {
                    otpRef.current.focus();
                }
            }, 700);
            return false;
        } else if (otp.length < 4 && editButtonStatus == false) {
            setOtpError('Enter a valid OTP');
            return false;
        }
        props.validate();
    }

    return (

        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>


            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexOne]}
                keyboardShouldPersistTaps={'always'}>

                {/* close modal */}
                <TouchableWithoutFeedback>
                    <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
                </TouchableWithoutFeedback>

                <View style={[Styles.flexGrowOne, Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.marginTopMinus24, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.marginTop8]}>
                                Email OTP verification
                            </Text>
                            <View style={[Styles.heightWidth24, Styles.center]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _goBack()}
                                    style={[Styles.heightWidth32, Styles.borderRadius100, Styles.backgroundColorWhite, Styles.marginLeft16, Styles.center]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width20}
                                        style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View>
                            <CustomTextInput id={'email'}
                                label={'Email verification is required to receive updates on the order status.'}
                                placeholder={'johndoe@gmail.com'}
                                value={email}
                                focusId={focusId}
                                editable={editButtonStatus == false}
                                inputRef={emailRef}
                                autoCapitalize={'none'}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                keyboardType={'email-address'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={emailError}
                                maxLength={null}
                                validInput={false}
                                inputButton={validEmail != true}
                                buttonType={(editButtonStatus == false) ? 1 : 2}
                                disableButton={otpSend}
                                onEndEditing={() => _onBlurAnimation()}
                                onFocus={() => _onFocusAnimation('email')}
                                // onSubmitEditing={() => {otpRef.current.focus()}}
                                onSendOtp={_handleSendOtp}
                                onChangeText={value => {
                                    setEmail(value);
                                }} />

                            {
                                (otpPressed == true) &&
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
                                        onSubmitEditing={() => { nameRef.current.focus() }}
                                        returnKeyType={'next'}
                                        keyboardType={'number-pad'}
                                        secureTextEntry={false}
                                        autoCompleteType={'off'}
                                        selectionColor={COLORS.GREY}
                                        error={otpError}
                                        maxLength={4}
                                        validInput={false}
                                        onChangeText={value => {
                                            setOtp(value);
                                        }} />

                                    {
                                        (second > 0) ?
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16]}>

                                                <Fragment>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                                        Time remaining {second} {(second > 1) ? 'seconds' : 'second'}
                                                    </Text>
                                                </Fragment>


                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    disabled={second > 0 || validEmail == true}
                                                    onPress={_handleResendOtp}>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, (second == 0) ? [Styles.colorBlue] : [Styles.colorGrey]]}>
                                                        Resend OTP
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                            :
                                            null
                                    }
                                </View>
                            }
                        </View>
                        {/* cancel and apply button */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16, Styles.justifyFlexEnd, Styles.backgroundColorWhite]}>
                            <View style={[Styles.flexOne, Styles.marginRight8]}>
                                <SecondaryButton
                                    label={'Cancel'}
                                    isDisabled={false}
                                    onPress={() => _goBack()} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <PrimaryButton
                                    label={'Confirm'}
                                    isDisabled={false}
                                    onPress={() => _handleApplyButton()} />
                            </View>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}