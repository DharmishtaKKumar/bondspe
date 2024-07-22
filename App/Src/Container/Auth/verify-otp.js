
/* 
    File: verify-otp.js
    Description:  verify otp page
    Author URI :  https://evoqins.com
    Integration: @react-navigation/native,react-native-encrypted-storage,react-native-toast-message
    Version: V1.1
*/

import React, { useState, useEffect, useContext, createRef } from 'react';
import { KeyboardAvoidingView, ScrollView, View, Text, TouchableOpacity, Linking, Keyboard, Platform } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';

// manual import
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';

export default function VerifyOtp(props) {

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
    const [second, setSecond] = useState(0);
    const [resend, setResend] = useState(null);
    const [type, setType] = useState(props.route.params.type);
    const [phone, setPhone] = useState(props.route.params.phone);



    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // The screen is focused
            // Call any action
            setType(props.route.params.type);
            _handleResendOtp();
        });

        // Return the function to unsubscribe from the event so it gets removed on unmount
        return unsubscribe;

    }, [navigation]);




    useEffect(() => {
        setOtpError('');
        if (otp.length > 3) {
            Keyboard.dismiss();
            // _handleConfirm();
        }

    }, [otp])


    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        } else {
            setResend('');
        }
    }, [second]);

    // sample handle button function 

    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();

        if (valid == true) {
            setOtp([]);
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
            setOtpError('Please enter the OTP received on your registered phone number');
            return false;
        }
        if (otp.length > 1 && otp.length != 4) {
            setOtpError('Please enter a valid OTP')
            return false;
        }
        return true;
    }

    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status == true) {
            setOtp(data);
        } else {
            setOtp('')
        }

    }

    // handle resend otp
    function _handleResendOtp() {
        setResend('RESEND');
        setSecond(30);
    }

    // handle navigation 
    function _handleNavigation() {
        if (type == 3) {
            navigation.navigate('forgotpin', { phone: phone });
        } else {
            navigation.goBack();
        }

    };

    async function _navigateToUnlock(refresh_token) {
        await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);

        unlock();
        // setTimeout(() => {
        //     unlock(refresh_token);
        // }, 200);
    };

    // API - Verify otp
    async function _verifyOtp() {
        let type = null;

        if (props.route.params.is_auth_configured == true && props.route.params.isReset === true) {
            type = 'RESET'
        }

        let country_code = '+91';
        let get = false;
        let api = 'auth/verify-phone-otp';
        let token = null;
        let params = {
            country_code: country_code,
            phone_number: phone,
            otp: otp,
            type: type  // 'RESET' for forget pin flow && "null" for other flow
        };

        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                let refresh_token = response.data.refresh_token;
                try {

                     if (response.data.is_auth_configured == true && props.route.params.isLogin && props.route.params.isReset === false) {
                        //  Block to handle log-in flow to unlock
                        // _navigateToUnlock(refresh_token);
                        await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);
                        unlock();
                    } else {
                        // Block to handle sign-up flow to set the PIN
                        navigation.replace('configurePin', {
                            token: refresh_token,
                            phone: phone,
                            signup: true
                        });
                    };
                    setApiLoading(false);
                } catch (err) {
                    Toast.show({ type: 'failure', text1: err });
                    setApiLoading(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    <View>
                        {/* auth banner */}
                        <AuthBanner
                            backButton={true}
                            imageurl={require("../../../Assets/images/authbg2.png")}
                            title={"OTP Verification"}
                            subtitle={`Enter the 4-digit OTP received on your registered phone number.`}
                            onPress={_handleNavigation} />

                        {/* otp input */}
                        <View style={[Styles.marginTop16,]}>
                            <OTPInput reference={otpRef}
                                label={"Enter your OTP *"}
                                error={otpError}
                                maxLength={4}
                                pinInvalid={invalidOtp}
                                onChangeOTP={_handleUpdateOtp} />
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.marginBottom24]}>
                    {/* terms */}
                    <View style={[Styles.alignItemsCenter, Styles.paddingTop20]}>
                        <Text style={[Styles.width273, Styles.textAlignLeft, Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                            *I agree to the{' '}
                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorBlue, Styles.underLine]}
                                onPress={() => Linking.openURL('https://indexfundssahihai.com/terms')}>
                                terms and conditions.
                            </Text>
                            {' '}and privacy policy by verifying the OTP.
                        </Text>
                    </View>

                    {/* otp verify button */}
                    <View style={[Styles.marginTop16, Styles.paddingHorizontal16]}>
                        <PrimaryButton label={"Continue"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleConfirm()} />
                    </View>

                    {/* Resend otp timer */}
                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            disabled={second != 0}
                            onPress={_handleResendOtp} >
                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue]}>
                                Re-send OTP
                            </Text>
                        </TouchableOpacity>

                        {
                            (second > 0) &&
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter, Styles.marginLeft8]}>
                                in {second} {(second > 1) ? 'seconds' : 'second'}
                            </Text>
                        }
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}
