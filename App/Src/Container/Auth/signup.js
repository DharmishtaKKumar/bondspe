

/* File : signup.js
 * Description : signup screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :react-native-splash-screen,@react-navigation/native
 * Versions : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import SplashScreen from "react-native-splash-screen";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual import
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { AuthBanner, AuthFooterBanner, Statusbar } from '../../Components/Banner';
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
    const emailRef = useRef();
    const phoneRef = useRef();

    // useState variables
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');
    const [emailError, setEmailError] = useState('');
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '+91');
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
    }, [name]);

    // clear email error
    useEffect(() => {
        setEmailError('');
    }, [email]);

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

    // Function - handling country selection
    const _handleCountryCode = (code) => {
        setCountryCode(code);
    }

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
        } else if (!email) {
            setEmailError('Please provide your email id');
            emailRef.current.focus();
            return false;
        } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setEmailError('Please enter a valid email id');
            emailRef.current.focus();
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
        let get = false;
        let api = 'auth/get-signin-otp';
        let token = null;
        let params = {
            name: name.trim().replace(/\s{2,}/g, ' '),
            country_code: countryCode,
            phone_number: phone,
            email: email,
            type: null
        };

        try {
            let response = await Service(get, api, params, token, true);

            if (response.status_code == 200) {
                navigation.navigate('verify-signup-otp', { country_code: countryCode, phone: phone, email: email });
            } else {

                Toast.show({ type: 'failure', text1: response.message });
                if (response.status_code == 400 && response?.data?.flow == 'LOGIN') {
                    setTimeout(() => {
                        navigation.navigate('login', { country_code: countryCode, phone: phone, email: email });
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
                    <AuthBanner backButton={(loginFlow) ? true : false}
                        imageurl={require("../../../Assets/images/authbanner1.png")}
                        title={"Welcome"}
                        subtitle={`Start your wealth creation journey by creating your account`}
                        onPress={_handleBackNavigation} />


                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                        <CustomTextInput id={'name'}
                            label={'Name(As per PAN card)'}
                            placeholder={'Enter your name'}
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
                            onSubmitEditing={() => emailRef.current.focus()}
                            onChangeText={text => {
                                setName(text);
                            }} />
                        <CustomTextInput id={'email'}
                            label={'Email'}
                            placeholder={'Enter your email'}
                            value={email}
                            autoCapitalize='none'
                            focusId={focusId}
                            editable={true}
                            inputRef={emailRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            returnKeyType={'next'}
                            keyboardType={'email-address'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={emailError}
                            onFocus={() => _onFocusAnimation('email')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => phoneRef.current.focus()}
                            onChangeText={text => {
                                setEmail(text);
                            }} />

                        {/* mobile number input */}
                        <PhoneInput id={'phone'}
                            isCountriesDisabled={false}
                            countryCode={countryCode}
                            label={'Phone number*'}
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
                            onChangeCountryCode={_handleCountryCode}
                            onSubmitEditing={() => Keyboard.dismiss()}
                            onChangeText={(value) => {
                                setPhone(value);
                            }} />

                        {/* get otp button */}
                        <PrimaryButton label={"Continue"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleGetOtp()} />

                        <View style={[Styles.height20]} />

                        {/* footer banner */}
                        <AuthFooterBanner />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}