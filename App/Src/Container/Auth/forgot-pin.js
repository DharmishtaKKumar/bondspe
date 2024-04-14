
/* File : forgot-pin.js
 * Description : forgot pin screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : @react-navigation/native
 * Version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual import
import { Service } from '../../../Service';
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';

export default function ForgotPin(props) {

    // useRef variables
    const phoneRef = useRef();
    const navigation = useNavigation();


    // useState variables
    const [phone, setPhone] = useState(props.route.params?.phone ? props?.route.params?.phone : '');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    // clear phone error and handle get otp
    useEffect(() => {
        if (phone.length >= 10) {
            _handleGetOtp();
        }
        setPhoneError('');
    }, [phone]);

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle otp
    const _handleGetOtp = () => {
        Keyboard.dismiss();
        let valid = _validate();

        if (valid == true) {
            setApiLoading(true);
            _requestResetOTP();
        }
    }
    // validate 
    function _validate() {
        if (!phone) {
            phoneRef.current.focus();
            setPhoneError('Please enter a valid 10-digit phone number');
            return false;
        } else if (phone.length != 10) {
            phoneRef.current.focus();
            setPhoneError('Phone number can only be ten digits');
            return false;
        }
        return true;
    }

    // handle registration navigation 
    function _handleRegistration() {
        navigation.navigate('signup', { login: true });
    }

    // handle go back navigation 
    function _handleNavigation() {
        navigation.goBack();
    };

    // API - auth login
    async function _requestResetOTP() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/get-login-otp';
        let token = null;
        let params = {
            country_code: country_code,     // ==>> Mandatory fields
            phone_number: phone,       // ==>> Mandatory fields
            type: 'RESET'   // 'RESET' -To reset app PIN,
        };

        try {
            let response = await Service(get, api, params, token, true);
            if (response.status_code == 200) {
                navigation.push('verifyotpreset', { type: 3, phone: phone, isLogin: false, isReset: true, is_auth_configured: true });
            } else {
                // if (response.status_code != 400) {
                Toast.show({ type: 'failure', text1: response.message });
                // };

                // //  mobile number is not registered on FINVESTO, navigate to sigUp flow
                // if (response.status_code == 400 && response?.data?.flow == 'SIGNUP') {
                //     navigation.replace('signup', { phone: phone , type: 'forgotpin'});
                // };
            };

            setTimeout(() => {
                setApiLoading(false);
            }, 500)

        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };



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
                            imageurl={require("../../../Assets/images/authbanner1.png")}
                            title={"Forgot pin"}
                            subtitle={`Forgot your PIN? No worries. Login with your phone number and follow the steps to create a new PIN   `}
                            onPress={_handleNavigation} />


                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                            {/* mobile number input */}
                            <PhoneInput
                                id={'phone'}
                                label={'Mobile number*'}
                                placeholder={'9876543210'}
                                value={phone}
                                focusId={focusId}
                                editable={true}
                                inputRef={phoneRef}
                                error={phoneError}
                                returnKeyType={'done'}
                                keyboardType={'number-pad'}
                                multiline={false}
                                maxLength={10}
                                onFocus={() => _onFocusAnimation('phone')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => _handleGetOtp()}
                                onChangeText={text => {
                                    setPhone(text);
                                }} />
                        </View>
                    </View>
                </ScrollView>


                <View style={[Styles.marginBottom24, Styles.paddingHorizontal16]}>
                    {/* get otp button */}
                    <PrimaryButton label={"Get OTP"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={() => _handleGetOtp()} />

                    {/* <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            New to Index fund?
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleRegistration}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                Register
                            </Text>
                        </TouchableOpacity>
                    </View> */}
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}