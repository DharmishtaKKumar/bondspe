

/* File : signup.js
 * Description : signup screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :react-native-splash-screen,@react-navigation/native
 * Versions : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SplashScreen from "react-native-splash-screen";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual import
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';

export default function Signup(props) {

    // useIsFocused variable
    const isFocused = useIsFocused();

    // navigation variables
    const navigation = useNavigation();

    // useRef variables
    const nameRef = useRef();
    const phoneRef = useRef();

    // useState variables
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [phone, setPhone] = useState(props.route.params?.phone ? props.route.params?.phone : '');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [loginFlow, setLoginFlow] = useState(props.route.params?.login);
    const [type, setType] = useState(props.route.params?.type);

    // hide splashScreen 
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            SplashScreen.hide();
            Store.dispatch({ type: 'PROFILE', data: [{ name: "user1" }] });
            setTimeout(() => {
                if (nameRef.current) {
                    nameRef.current.focus();
                }
            }, 800);
        })

        return subscribe;
    }, [isFocused]);


    // clear name error
    useEffect(() => {
        setNameError('');
    }, [name])
    // clear phone error and handle get otp
    useEffect(() => {
        if (phone.length >= 10) {
            Keyboard.dismiss();
            // _handleGetOtp();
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
        let valid = _validate();
        if (valid == true) {
            setApiLoading(true);
            Keyboard.dismiss();
            _signIn();
        }
    };

    // validate 
    function _validate() {
        if (!name) {
            nameRef.current.focus();
            setNameError('Please provide your full name, as it is mandatory');
            return false;
        }
        else if (!phone) {
            phoneRef.current.focus();
            setPhoneError('Please enter a valid 10-digit phone number');
            return false;
        } else if (phone.length != 10) {
            phoneRef.current.focus();
            setPhoneError('Phone number can only be ten digits');
            return false;
        }
        return true;
    };

    // handle navigation 
    function _handleNavigation() {
        // if (type == 'forgotpin' || type != 'loginflow') {
        //     navigation.navigate('loginsignup', { phone: phone });
        // } else {
        //     navigation.navigate('login', { phone: phone });
        // }
        navigation.navigate('login', { phone: phone });
    };

    // handle back navigation
    function _handleBackNavigation() {
        navigation.goBack();
    };

    // API - auth login
    async function _signIn() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/get-signin-otp';
        let token = null;
        let params = {
            name: name.trim().replace(/\s{2,}/g, ' '),     // Mandatory fields
            country_code: country_code,     // Mandatory fields
            phone_number: phone,     // Mandatory fields
            type: null  // 'RESEND' -For resend OTP,   'null' -For normal flow
        };

        try {
            let response = await Service(get, api, params, token, true);

            if (response.status_code == 200) {
                if (type == 'loginflow') {
                    navigation.navigate('verifyotp', { type: 2, phone: phone, isLogin: false, isReset: false });
                } else {
                    navigation.navigate('verifyotp', { type: 2, phone: phone, isLogin: false, isReset: false });
                }


                // if (type == 'loginflow') {

                //     console.log('verify otp reset');
                //     navigation.navigate('verifyotpreset', { type: 2, phone: phone, isLogin: false, isReset: false });

                // } else if (register == 'registerOtp') {
                //     navigation.navigate('verifyotpreset', { type: 2, phone: phone, isLogin: false, isReset: false });
                // }
            } else {

                // if (response.status_code != 400) {
                // }
                Toast.show({ type: 'failure', text1: response.message });

                if (response.status_code == 400 && response?.data?.flow == 'LOGIN') {
                    setTimeout(() => {
                        navigation.navigate('login', { phone: phone });
                    }, 1500);
                }
            }
            setTimeout(() => {
                setApiLoading(false);
            }, 500);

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

                    {/* auth banner */}
                    <AuthBanner
                        backButton={(loginFlow) ? true : false}
                        imageurl={require("../../../Assets/images/authbanner1.png")}
                        title={"Welcome"}
                        subtitle={`Create your account and get a personalized portfolio in less than 3 minutes.`}
                        onPress={_handleBackNavigation} />


                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                        <CustomTextInput id={'name'}
                            label={'Enter your name*'}
                            placeholder={'John Doe'}
                            value={name}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={nameRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={nameError}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => phoneRef.current.focus()}
                            onChangeText={text => {
                                setName(text);
                            }} />

                        {/* mobile number input */}
                        <PhoneInput
                            id={'phone'}
                            label={'Mobile number*'}
                            placeholder={'9876543210'}
                            value={phone}
                            focusId={focusId}
                            editable={true}
                            inputRef={phoneRef}
                            returnKeyType={'done'}
                            keyboardType={'number-pad'}
                            multiline={false}
                            maxLength={10}
                            error={phoneError}
                            onFocus={() => _onFocusAnimation('phone')}
                            onEndEditing={() => _onBlurAnimation()}
                            // onSubmitEditing={_handleGetOtp}
                            onSubmitEditing={() => Keyboard.dismiss()}
                            onChangeText={(value) => {
                                setPhone(value);
                            }}
                        />
                    </View>
                </ScrollView>


                <View style={[Styles.marginBottom24, Styles.paddingHorizontal16]}>
                    {/* get otp button */}
                    <PrimaryButton label={"Get OTP"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={() => _handleGetOtp()} />

                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            Already have an account?
                        </Text>
                        <TouchableOpacity
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleNavigation()}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                Login
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}