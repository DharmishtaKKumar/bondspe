/* 
    File: verify-otp.js
    Description:  verify otp page
    Author URI :  https://evoqins.com
    Integration: @react-navigation/native,react-native-encrypted-storage,react-native-toast-message, react-native-linear-gradient
    Version: V1.1
*/

import React, { useState, useEffect, useContext, createRef } from 'react';
import { KeyboardAvoidingView, ScrollView, View, Text, TouchableOpacity, Linking, Keyboard, Platform, ImageBackground } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { AuthBannerV2, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';
import { _getSignupProgress } from '../../../Helper';

export default function VerifyOtp(props) {

    //useRef variables
    const otpRef = createRef();

    // navigation variable
    const navigation = useNavigation();

    // context variable
    const { unlock } = useContext(AuthContext);

    // useState variable
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false)
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(30);
    const [flowType, setFlowType] = useState(props.route.params?.flow);
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '');
    const [phone, setPhone] = useState(props.route.params?.phone_number ? props.route.params?.phone_number : '');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');
    const [isNRIInvestor, setIsNRIInvestor] = useState(props.route.params.is_nri ? props.route.params.is_nri : false);

    // useEffect(() => {
    //     const unsubscribe = navigation.addListener('focus', () => {
    //         setFlowType(props.route.params?.flow);
    //         _handleResendOtp();
    //     });

    //     // Return the function to unsubscribe from the event so it gets removed on unmount
    //     return unsubscribe;
    // }, [navigation]);

    useEffect(() => {
        setOtpError('');
        if (otp.length > 3) {
            Keyboard.dismiss();
        }
    }, [otp])

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        }
    }, [second]);

    // sample handle button function
    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();

        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            _verifyOtp();
        } else {
            setApiLoading(false);
        }
    }

    // validation function

    function _validateFields() {
        if (otp.length == 0) {
            setOtpError(email != '' ? 'Please enter the OTP received on your registered Email' : 'Please enter the OTP received on your registered phone number');
            return false;
        }
        if (otp.length != 4) {
            setOtpError('Please enter a valid OTP')
            return false;
        }
        return true;
    }

    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        setOtp(data);
        // if (status == true) {
        // } else {
        // setOtp('')
        // }
        setInvalidOtp(false);
    }

    // handle navigation 
    function _handleNavigation() {
        navigation.goBack();
    };

    // API -  handle resend otp
    async function _handleResendOtp() {
        let is_get = false;
        let api = 'auth/get-signin-otp';
        let token = null;
        let params = {
            type: null,
            country_code: countryCode,
            phone_number: phone,
            email: email,
            is_nri: isNRIInvestor,
        };
        try {
            setSecond(30);
            let response = await Service(is_get, api, params, token);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP resent successfully' });
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - Verify otp
    async function _verifyOtp() {
        let get = false;
        let api = 'auth/verify-otp';
        let token = null;
        let params = {
            type: flowType,
            email: email,
            email_otp: otp,
            country_code: countryCode,
            phone_number: phone,
            phone_otp: otp
        };

        try {
            let response = await Service(get, api, params, token);
            console.log(api, 'response |', response, params);
            if (response.status_code == 200) {
                let refresh_token = response.data.refresh_token;
                try {

                    if (response.data?.signup_progress_text == 'ACCOUNT_CREATED') {
                        if (response.data?.is_auth_configured == true) {
                            // sip creation page
                        } else {
                            // pin setup page
                        }
                    } else if (response.data?.signup_progress_text == 'INVESTED') {
                        await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);
                        unlock();
                    } else if (response.data?.signup_progress_text == 'KYC_SUBMITTED') {
                        // show kyc submitted modal
                    } else {
                        let sam = await _getSignupProgress(response.data?.access_token);
                        console.log('sam |', sam);
                        
                        navigation.replace('confirmPan', {
                            access_token: response.data?.access_token
                        });
                    }

                    // if (response.data.is_auth_configured == true && flowType == 'LOGIN') {
                    //     //  Block to handle log-in flow to unlock
                    //     await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);
                    //     unlock();
                    // } else {
                    //     // Block to handle sign-up flow to complete KYC
                    //     navigation.replace('confirmPan', {
                    //         access_token: response.data?.access_token
                    //     });
                    // };
                    setApiLoading(false);
                } catch (err) {
                    Toast.show({ type: 'failure', text1: err });
                    setInvalidOtp(true);
                    setOtp('');
                    setApiLoading(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setInvalidOtp(true);
                setOtp('');
                setApiLoading(false);
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <LinearGradient colors={['#FFFFFF', '#E2E3FF']}
                    useAngle={true}
                    angle={0}
                    style={[Styles.flexOne]}>

                    <ImageBackground source={require('../../../Assets/images/login-bg-v2.png')}
                        style={[Styles.flexOne]}>

                        <ScrollView style={[Styles.flexOne]}
                            keyboardShouldPersistTaps={'always'}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={[Styles.flexGrowOne]}
                            overScrollMode={'never'}>

                            {/* auth banner */}
                            <AuthBannerV2 backButton={true}
                                imageurl={require("../../../Assets/images/login-v2.png")}
                                title={email != '' ? 'Verify Email' : 'OTP Verification'}
                                subtitle={email != '' ? 'Enter the 4 digit OTP received on your Email ID' : 'Enter the 4 digit OTP received on your Phone number'}
                                onPress={_handleNavigation} />

                            <View style={[Styles.paddingHorizontal16, Styles.rowCenter]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorOnyx]}>
                                    {email != '' ? email : `${countryCode} ${phone}`}
                                </Text>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.marginLeft4]}
                                    onPress={() => _handleNavigation()}>
                                    <Icon name={'edit'}
                                        size={CONSTANTS.Width20}
                                        color={COLORS.BLUE} />
                                </TouchableOpacity>
                            </View>

                            {/* otp input */}
                            <View style={[Styles.marginTop16]}>
                                <OTPInput reference={otpRef}
                                    label={"Enter OTP *"}
                                    error={otpError}
                                    maxLength={4}
                                    pinInvalid={invalidOtp}
                                    onChangeOTP={_handleUpdateOtp} />

                                <View style={[Styles.paddingHorizontal16]}>

                                    {/* Resend otp timer */}
                                    <View style={[Styles.rowCenter, Styles.marginBottom24]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}>
                                            Didn't get the OTP?{'  '}
                                        </Text>
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            disabled={second != 0}
                                            onPress={() => _handleResendOtp()} >
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlue]}>
                                                Resend{' '}{second > 0 ? <Text style={[Styles.colorMountainMist]}>in {second} {(second > 1) ? 'seconds' : 'second'}</Text> : ''}
                                            </Text>
                                        </TouchableOpacity>
                                    </View>

                                    <PrimaryButton label={"Continue"}
                                        loading={apiLoading}
                                        isDisabled={false}
                                        onPress={() => _handleConfirm()} />
                                </View>
                            </View>

                            {/* footer banner */}
                            <View style={[Styles.marginTop70]}>
                                <AuthFooterBanner />
                            </View>
                        </ScrollView>
                    </ImageBackground>
                </LinearGradient>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}
