/* 
    File: verify-otp.js
    Description:  verify otp page
    Author URI :  https://evoqins.com
    Integration: @react-navigation/native,react-native-encrypted-storage,react-native-toast-message
    Version: V1.1
*/

import React, { useState, useEffect } from 'react';
import { KeyboardAvoidingView, ScrollView, View, Text, TouchableOpacity, Linking, Keyboard, Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';

// manual import
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { AuthBanner, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';

export default function VerifySignupOTP(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variable
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(30);
    const [name, setName] = useState(props.route.params?.name ? props.route.params?.name : '')
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '');
    const [phone, setPhone] = useState(props.route.params?.phone ? props.route.params?.phone : '');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');
    const [emailOTP, setEmailOTP] = useState('');
    const [emailOTPError, setEmailOTPError] = useState('');
    const [phoneOTP, setPhoneOTP] = useState('');
    const [phoneOTPError, setPhoneOTPError] = useState('');
    const [focusPhoneOTP, setFocusPhoneOTP] = useState(false);
    const [invalidEmailOTP, setInvalidEmailOTP] = useState(false);
    const [invalidPhoneOTP, setInvalidPhoneOTP] = useState(false);

    useEffect(() => {
        _logAppsFlyerEvent(AF_EVENTS.OTP_SCREEN_VIEWED, { flow: 'signup' });
    }, []);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        }
    }, [second]);

    // Function - handling back button
    const _handleNavigation = () => {
        _logAppsFlyerEvent(AF_EVENTS.OTP_EDIT_CONTACT_CLICKED, { flow: 'signup' });
        navigation.goBack();
    }

    // Function - handle update Email OTP
    const _handleEmailOTP = (status, data) => {
        setEmailOTPError('');
        setEmailOTP(data);
        if (status == true) {
            if (countryCode == '+91') {
                setFocusPhoneOTP(true);
            }
        } else {
            // setEmailOTP('');
        }
        setInvalidEmailOTP(false);
    }

    // Function - handle update Phone OTP
    const _handlePhoneOTP = (status, data) => {
        setPhoneOTPError('');
        setPhoneOTP(data);
        if (status == true) {
            setFocusPhoneOTP(false);
        } else {
            // setPhoneOTP('');
        }
        setInvalidPhoneOTP(false);
    }

    // Function - fields validation
    const _validateFields = () => {
        if (emailOTP.length == 0) {
            setEmailOTPError('Please enter the OTP received on your registered Email');
            return false
        }
        if (emailOTP.length != 4) {
            setEmailOTPError('Please enter a valid Email OTP');
            return false;
        }
        if (countryCode == '+91') {
            if (phoneOTP.length == 0) {
                setPhoneOTPError('Please enter the OTP received on your registered Phone number');
                return false
            }
            if (phoneOTP.length != 4) {
                setPhoneOTPError('Please enter a valid Phone OTP');
                return false;
            }
        }
        return true;
    }
        
    // API -  handle resend otp
    async function _handleResendOtp() {
        _logAppsFlyerEvent(AF_EVENTS.OTP_RESEND_CLICKED, { flow: 'signup' });
        let get = false;
        let api = 'auth/get-signin-otp';
        let token = null;
        let params = {
            name: name,
            country_code: countryCode,
            phone_number: phone,
            email: email,
            type: 'RESEND'
        };

        try {
            setSecond(30);
            let response = await Service(get, api, params, token);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP resent successfully' });
            }
        } catch (err) {
            console.log(api, 'catch error |', err);
        }
    }

    // API - verifying OTP's
    const _handleContinue = async () => {
        let is_valid = _validateFields();

        if (is_valid) {
            _logAppsFlyerEvent(AF_EVENTS.OTP_VERIFICATION_SUBMITTED, { flow: 'signup' });
            Keyboard.dismiss();
            setApiLoading(true);
            let is_get = false;
            let api = 'auth/verify-otp';
            let token = null;
            let params = {
                type: 'SIGNUP',
                email: email,
                email_otp: emailOTP
            };

            if (countryCode == '+91') {                         // => phone verification is only for indian numbers
                params.country_code = countryCode;
                params.phone_number = phone;
                params.phone_otp = phoneOTP;
            }

            try {
                let response = await Service(is_get, api, params, token);
                console.log(api, 'response |', response, params);

                if (response.status_code == 200) {
                    _logAppsFlyerEvent(AF_EVENTS.OTP_VERIFICATION_SUCCESS, { flow: 'signup' });
                    let refresh_token = response.data.refresh_token;
                    navigation.replace('configurePin', {
                        token: refresh_token,
                        phone: phone,
                        flow: 'SIGNUP'
                    });
                } else {
                    _logAppsFlyerEvent(AF_EVENTS.OTP_VERIFICATION_FAILED, { flow: 'signup' });
                    Toast.show({ type: 'failure', text1: response.message });
                    setInvalidEmailOTP(true);
                    setEmailOTP('');
                    setInvalidPhoneOTP(true);
                    setPhoneOTP('');
                }
                setApiLoading(false);
            } catch (error) {
                _logAppsFlyerEvent(AF_EVENTS.OTP_VERIFICATION_FAILED, { flow: 'signup' });
                console.log(api, 'catch error |', error);
                setApiLoading(false);
            }
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    {/* auth banner */}
                    <AuthBanner backButton={true}
                        imageurl={require("../../../Assets/images/authbg2.png")}
                        title={'Account verification'}
                        subtitle={`Enter the 4 digit OTP received on your Email ${countryCode == '+91' ? 'and Phone number' : ''}`}
                        onPress={_handleNavigation} />

                    <View style={[Styles.paddingHorizontal16, Styles.rowCenter]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorOnyx]}>
                            {countryCode} {phone} {email}
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.marginLeft4]}
                            onPress={() => _handleNavigation()}>
                            <Icon name={'edit'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLUE} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.marginTop16, Styles.marginBottom24]}>

                        {/* email OTP field */}
                        <OTPInput label={"Email OTP*"}
                            error={emailOTPError}
                            maxLength={4}
                            pinInvalid={invalidEmailOTP}
                            onChangeOTP={(status, val) => _handleEmailOTP(status, val)} />

                        {/* phone OTP field */}
                        {
                            (countryCode == '+91') && (
                                <OTPInput label={"Phone OTP*"}
                                    error={phoneOTPError}
                                    maxLength={4}
                                    onFocus={focusPhoneOTP}
                                    pinInvalid={invalidPhoneOTP}
                                    onChangeOTP={_handlePhoneOTP} />
                            )
                        }

                        <View style={[Styles.paddingHorizontal16]}>

                            {/* Resend otp timer */}
                            <View style={[Styles.rowCenter, Styles.marginBottom24]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}>
                                    Didn't get the {countryCode == '+91' ? "OTP's" : 'OTP'}?{'  '}
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    disabled={second != 0}
                                    onPress={() => _handleResendOtp()}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlue]}>
                                        Resend{' '}{second > 0 ? <Text style={[Styles.colorMountainMist]}>in {second} {(second > 1) ? 'seconds' : 'second'}</Text> : ''}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <PrimaryButton label={"Continue"}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _handleContinue()} />
                        </View>
                    </View>

                    {/* footer banner */}
                    <AuthFooterBanner />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}