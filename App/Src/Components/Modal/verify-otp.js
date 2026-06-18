/*
    File: verify-otp.js
    Description:  verify-otp modal 
    Author URL: https://evoqins.com
    Integration: react-redux, react-native-toast-message
    Version:V1.1
*/

import React, { useState, useEffect, createRef } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { useNavigation, useIsFocused } from "@react-navigation/native";

// manual import
import { OTPInput } from "../FormElement";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SecondaryButton, PrimaryButton } from "../Button";
import { _get2FAOtp } from '../../../Helper';
import { toastConfig } from "../../../Navigator/route";
import { Service } from "../../../Service";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerifyOTPModal(props) {

    // reference variable
    const otpRef = createRef();
    const isFocused = useIsFocused();

    const navigation = useNavigation();

    // useSelector variable
    const CUSTOMER_PHONE_NUMBER = useSelector((state) => state.Reducer.USER_DATA?.phone != undefined ? state.Reducer.USER_DATA?.phone : null);
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);

    // useState variables
    const [modalVisible, setModalVisible] = useState(props.show);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false)
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [usePhoneNumber, setUserPhoneNumber] = useState(CUSTOMER_PHONE_NUMBER);
    const [type, setType] = useState(props.type);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
    const [countryCode, setCountryCode] = useState(props.countryCode);
    const [phoneNumber, setPhoneNumber] = useState(props.phoneNumber);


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


    // console.log("PHONE :: ",usePhoneNumber )

    //initial render
    useEffect(() => {
        // skipOtpRequest: OTP already sent by the caller's step-1 API (e.g. mf/confirm-invest)
        if (type != 'ADD_FAM' && !props.skipOtpRequest) {
            _requestOtp(type);
            setApiLoading(false);
            setSecond(30);
        } else {
            setApiLoading(false);
            setSecond(30);
        }
        // if (type != 'ADD_FAM') {
        // _requestOtp(type);
        // setApiLoading(false);
        // setSecond(30);
        // } else {
        //     setApiLoading(false);
        //     setSecond(30);
        // }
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

    // sample handle button function 
    function _handleOtp(status, type) {
        if (status == true) {
            Keyboard.dismiss();
            let valid = _validateFields();
            if (valid == true && type != 'ADD_FAM') {
                props.onPress(otp);
            } else if (valid == true && type == 'ADD_FAM') {
                _famOtp();
            }
        } else {
            setSecond(30);
            if (type == 'ADD_FAM') {
                _resendFamilyOtp()
            } else if (props.onResend) {
                // caller re-runs its step-1 API to re-issue the OTP (e.g. mf/confirm-invest)
                props.onResend();
            } else {
                _requestOtp(type);
            }
        }
    }

    //close modal
    const _onClose = (status) => {
        props.onClose(status);
    }

    // API - get otp
    async function _requestOtp(type) {
        try {
            let response = await _get2FAOtp(type);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP send successfully on your device' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setTimeout(() => {
                setApiLoading(false);
            }, 500);
        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };


    // API - get the family otp 
    async function _famOtp() {
        let is_get = false;
        let api = 'family/verify-otp';
        let params = {
            country_code: countryCode,
            phone_number: phoneNumber,
            otp: otp,
        }
        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response -->', response, params);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                setTimeout(() => {
                    setModalVisible(false);
                    navigation.goBack();
                }, 3000);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setTimeout(() => {
                setApiLoading(false);
            }, 500);
        } catch (error) {
            setApiLoading(false);
            // console.log('api error')
        }
    }


    // API - to resend the family otp
    async function _resendFamilyOtp() {
        let is_get = false;
        let api = 'family/resend-otp';
        let params = {
            country_code: countryCode,
            phone_number: phoneNumber,
        }
        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response', response);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP send successfully on your device' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            setApiLoading(false);
            // console.log('api error')
        }
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            style={{ zIndex: 999 }}
            onRequestClose={() => _onClose(true)} >

            <TouchableWithoutFeedback onPress={() => _onClose(true)}>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>


                <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd]}>
                    {
                        (props.isAuthflow) ?
                            <View style={[Styles.backgroundColorWhite, Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16, Styles.marginHorizontal16]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorOrngoonGreen]}>
                                        Purchase Confirmation OTP
                                    </Text>

                                     <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                        onPress={() => _onClose(true)}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width20}
                                            color={COLORS.BLACK} />
                                    </TouchableOpacity>
                                </View>

                                <View style={[Styles.paddingVertical16, Styles.marginBottom16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                    <View style={[Styles.marginBottom12, Styles.paddingHorizontal16]}>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLightBlack]}>
                                            An OTP has been sent to your registered mobile number. <Text style={[Styles.poppinsMedium, Styles.colorBlue]}>{usePhoneNumber?.country_code ?? ''} {usePhoneNumber?.number ?? ''}</Text>
                                        </Text>
                                    </View>

                                   <OTPInput label={"Enter your OTP*"}
                                        error={otpError}
                                        maxLength={4}
                                        pinInvalid={invalidOtp}
                                        onFocus={false}
                                        onChangeOTP={_handleUpdateOtp} />

                                    <View style={[Styles.paddingHorizontal16]}>
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16]}>

                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                disabled={second > 0}
                                                onPress={() => _handleOtp(false, type)}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlue]}>
                                                    Resend OTP{'  '}{ (second > 0) && <Text style={[Styles.poppinsMedium, Styles.colorBlack]}> In  {second} {(second > 1) ? 'seconds' : 'second'}</Text>}
                                                </Text>
                                            </TouchableOpacity>

                                        </View>

                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                                            *In accordance with regulatory, 2FA verification is required in order to create an order.
                                        </Text>
                                    </View>
                                </View>

                                <View>
                                        <PrimaryButton type={2}
                                            label={'Verify & Invest Now'}
                                            loading={apiLoading}
                                            isDisabled={false}
                                            // onPress={() => _handleOtp(true, type)} />
                                            // isDisabled={false}
                                            onPress={() => _handleOtp(true, type)} />
                                </View>
                            </View>
                        :
                            <View style={[Styles.backgroundColorWhite, Styles.paddingVertical16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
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

                                {
                                    (type == 'ADD_FAM') ?
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight19, Styles.colorLightBlack, Styles.marginVertical16, Styles.paddingHorizontal16]}>
                                            An OTP has been sent to the family member’s registered mobile number and email.
                                        </Text>
                                        :
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight19, Styles.colorLightBlack, Styles.marginVertical16, Styles.paddingHorizontal16]}>
                                            An OTP has been sent to your registered {(PROFILE?.phone?.country_code == '+91') ? 'mobile number' : 'Email ID'}{' '}
                                            {
                                                (PROFILE?.phone?.country_code == '+91') ?
                                                    <Text style={[Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                        {PROFILE?.phone?.country_code} {PROFILE.phone.number}
                                                    </Text>
                                                    :
                                                    <Text style={[Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                        {PROFILE.email}
                                                    </Text>
                                            }
                                        </Text>
                                }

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
                                        onPress={() => _handleOtp(false, type)}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight26, Styles.underLine, Styles.paddingRight16, (second > 0) ? Styles.colorLightBlack : Styles.colorBlue]}>
                                            Re-send OTP
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                {/* cancel and redeem button */}
                                <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop24, Styles.marginHorizontal16, Styles.safeAreaBottom]}>
                                    <View style={[Styles.paddingRight8, Styles.flexOne]}>
                                        <SecondaryButton type={1}
                                            label={'Cancel'}
                                            loading={false}
                                            isDisabled={false}
                                            onPress={() => _onClose(true)} />
                                    </View>

                                    <View style={[Styles.flexOne]}>
                                        <PrimaryButton type={1}
                                            label={'Confirm'}
                                            loading={props.loadingStatus ?? false}
                                            isDisabled={false}
                                            // onPress={() => _handleOtp(true, type)} />
                                            // isDisabled={false}
                                            onPress={() => _handleOtp(true, type)} />
                                    </View>
                                </View>
                            </View>
                    }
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