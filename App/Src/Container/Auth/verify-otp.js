
/* 
    File: verify-otp.js
    Description:  verify otp page
    Author URI :  https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect } from 'react';
import { SafeAreaView, KeyboardAvoidingView, ScrollView, View, Text, TouchableOpacity, Keyboard, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles, CONSTANTS } from '../../../Theme';
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';

export default function VerifyOtp(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variable
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false)
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [resend, setResend] = useState(null);
    const [type, setType] = useState(props.route.params.type);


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
            setTimeout(() => {
                console.log("type ::=>", type);
                if (type == 1) {
                    navigation.navigate('unlock', { login: true });
                } else if (type == 2) {
                    navigation.navigate('configurePin', { signup: true });
                } else {
                    navigation.navigate('configurePin', { signup: false });
                }
                setApiLoading(false);

            }, 1000)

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

    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        console.log('otp data :;=>', data);
        setOtpError('');
        if (status) {
            setOtp(data);
        }

    }

    // handle resend otp
    function _handleResendOtp() {
        setResend('RESEND');
        setSecond(30);
    }

    // handle navigation 
    function _handleNavigation() {
        console.log('handle navigation ::=>', type);
        if (type == 3) {
            navigation.navigate('forgotpin');
        } else {
            navigation.goBack();
        }

    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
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
                            subtitle={`Enter the 4 digit OTP received on your registered phone number.`}
                            onPress={_handleNavigation} />

                        {/* otp input */}
                        <View style={[Styles.marginTop16,]}>
                            <OTPInput
                                label={"Enter your OTP *"}
                                error={otpError}
                                pinInvalid={invalidOtp}
                                onChangeOTP={_handleUpdateOtp} />
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.marginBottom24]}>
                    {/* terms */}
                    <View style={[Styles.alignItemsCenter]}>
                        <Text style={[Styles.width273, Styles.textAlignLeft, Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16]}>
                            I agree to the terms and conditions and privacy policy by verifying the OTP.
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
                        <TouchableOpacity onPress={_handleResendOtp} activeOpacity={CONSTANTS.activeOpacity}>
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
        </SafeAreaView >
    )
}
