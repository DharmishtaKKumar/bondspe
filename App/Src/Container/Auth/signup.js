/* File : login.js
 * Description : login screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo, react-native-linear-gradient
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking, ImageBackground, Image, Alert, ActivityIndicator } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';
import Toast from 'react-native-toast-message';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import LinearGradient from 'react-native-linear-gradient';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { appleAuth, AppleButton } from '@invertase/react-native-apple-authentication';
import { getAuth, AppleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';

// manual import
import { Service } from '../../../Service';
import { AuthBanner, AuthBannerV2, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomInputV2, CustomTextInput, PhoneInput, RadioGroup } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { toastConfig } from "../../../Navigator/route";
import { Store } from '../../../Store';
import EncryptedStorage from 'react-native-encrypted-storage';
import { _getSignupProgress, _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';
import { ActivityIndicators, IFSHIndicator } from '../../Components/Activity-Indicator';

// tabs data
const TABS = [
    {
        icon: 'phone',
        label: 'Phone'
    },
    {
        icon: 'mail',
        label: 'Mail'
    }
];

const YES_NO = [
    {
        id: 1,
        display_name: 'Yes'
    },
    {
        id: 2,
        display_name: 'No'
    },
];

export default function Signup(props) {

    // useRef and navigation  variables
    const isFocused = useIsFocused();
    const phoneRef = useRef();
    const emailRef = useRef();
    const navigation = useNavigation();
    const onlineRef = useRef(true);
    const appState = useRef(AppState.currentState);
    const { isConnected } = useNetInfo();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [googleAppleLoading, setGoogleAppleLoading] = useState(false);
    const [tabSelected, setTabSelected] = useState(0);
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '+91');
    const [phone, setPhone] = useState(props.route.params?.phone_number ? props?.route.params?.phone_number : '');
    const [phoneError, setPhoneError] = useState('');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');
    const [emailError, setEmailError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [appStateVisible, setAppStateVisible] = useState(appState.current);
    const [NRIInvestor, setNRIInvestor] = useState(2);
    const [isSdkSignup, setSdkSignup] = useState(false);


    useEffect(() => {
        if (props.route?.params?.data && props.route.params?.data?.user?.email) {
            //setEmail()
            setSdkSignup(true);
            setEmail(props.route?.params?.data?.user?.email ?? '')
        }
    }, [props.route?.params?.data])

    // hide splashScreen 
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _initialSetup();
        })

        return subscribe;
    }, [isFocused]);

    // useEffect(() => {
    //     console.log('net info from login |', isConnected);
    //     if (isConnected == false) {
    //         navigation.navigate('connectivityError', { type: 2 });
    //     }
    // }, [isConnected]);

    useEffect(() => {
        _logAppsFlyerEvent(AF_EVENTS.SIGNUP_DETAILS_VIEWED);

        const subscription = AppState.addEventListener('change', nextAppState => {
            appState.current = nextAppState;
            setAppStateVisible(appState.current);
        });

        return () => {
            subscription.remove();
        };
    }, []);

    // Callback  - check_network_status
    // useEffect(() => {
    //     const unsubscribe = NetInfo.addEventListener(state => {
    //         onlineRef.current = state.isInternetReachable;
    //         if (state.isInternetReachable == false && appStateVisible == 'active') {
    //             navigation.navigate('connectivityError', { type: 2 });
    //             // setTimeout(() => {
    //             //     if (onlineRef.current == false && appStateVisible == 'active') {
    //             //         navigation.navigate('connectivityError', { type: 2 });
    //             //     }
    //             // }, 1000);
    //         }
    //     });
    //     return unsubscribe;
    // }, []);


    // clear phone error and handle get otp
    useEffect(() => {
        if (countryCode == '+91' && phone.length >= 10) {
            Keyboard.dismiss();
            // _handleGetOtp();
        }
        setPhoneError('');
    }, [phone]);

    useEffect(() => {
        setEmailError('');
    }, [email]);

    // Functin initial setup
    const _initialSetup = async () => {
        let refresh_token = await EncryptedStorage.getItem('@INITIAL_INVESTMENT');
        console.log('refresh_token |', refresh_token);

        if (refresh_token != null) {
            let signup_progress = await _getSignupProgress(refresh_token);
            console.log('signup_progress |', signup_progress);

            if (signup_progress?.data?.kyc_data?.status == 'ACCOUNT_CREATED') {
                if (signup_progress?.data?.kyc_data?.is_auth_configured == true) {
                    navigation.replace('mandatory-investments-info');
                } else {
                    navigation.replace('configurePin', {
                        flow: 'SIGNUP'
                    });
                }
            }
        } else {
            SplashScreen.hide();
            Store.dispatch({ type: 'CLEAR_DATA' });
            setTimeout(() => {
                if (phoneRef.current) {
                    phoneRef.current.focus();
                }
            }, 800);
        }
        setScreenLoading(false);
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle get otp
    const _handleGetOtp = () => {
        _logAppsFlyerEvent(AF_EVENTS.SIGNUP_GET_OTP_CLICKED);
        setFocusId('');
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            _login();
        };
    };

    // Function - handling country selection
    const _handleCountryCode = (code) => {
        setCountryCode(code);
        setPhone('');
        if (code != '+91') {
            setNRIInvestor(1);
        }
    }

    // Function - updating tabs
    const _updateTab = (index) => {
        setCountryCode('+91');
        setPhone('');
        setEmail('');
        setEmailError('');
        setPhoneError('');
        setTabSelected(index);
    }

    // validate 
    function _validate() {
        if (isSdkSignup) {
            if (!phone) {
                phoneRef.current.focus();
                setPhoneError('Please enter a valid phone number');
                return false;
            }
            if (countryCode == '+91' && phone.length != 10) {
                phoneRef.current.focus();
                setPhoneError('Phone number can only be ten digits');
                return false;
            }
            return true
        } else {
            if (!phone) {
                phoneRef.current.focus();
                setPhoneError('Please enter a valid phone number');
                return false;
            }
            if (countryCode == '+91' && phone.length != 10) {
                phoneRef.current.focus();
                setPhoneError('Phone number can only be ten digits');
                return false;
            }
            if (!email) {
                setEmailError('Please provide your email id');
                emailRef.current.focus();
                return false;
            }
            if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
                setEmailError('Please enter a valid email id');
                emailRef.current.focus();
                return false;
            }
            return true;
        }
    };

    //Function to handle the google login
    const _handleOnGoogleLogin = async () => {
        _logAppsFlyerEvent(AF_EVENTS.SIGNUP_GOOGLE_CLICKED);
        try {
            Keyboard.dismiss();
            let has_service = await GoogleSignin.hasPlayServices();
            if (!has_service) return;
            const userInfo = await GoogleSignin.signIn();
            console.log('User Info:--->', userInfo);
            // navigation.navigate('verifyotp');
            setGoogleAppleLoading(true);
            if (userInfo?.data != null) {
                await _googleLogin(userInfo.data);
                setEmail(userInfo?.data?.user?.email ?? '');
            }
            setGoogleAppleLoading(false);
        } catch (error) {
            console.log('Google Sign-In Error:', error);
        }
    };

    //Function to handle the apple login
    const _handleAppleLogin = async () => {
        _logAppsFlyerEvent(AF_EVENTS.SIGNUP_APPLE_CLICKED);
        try {
            setGoogleAppleLoading(true);
            if (Platform.OS === 'ios') {
                try {
                    const appleAuthResponse = await appleAuth.performRequest({
                        requestedOperation: appleAuth.Operation.LOGIN,
                        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
                    });
                    const { identityToken, nonce } = appleAuthResponse;
                    const appleCredential = AppleAuthProvider.credential(identityToken, nonce);

                    let response = await signInWithCredential(getAuth(), appleCredential);
                    console.log('response |', response);

                    let user = response?.user;
                    let idToken = await user?.getIdToken();

                    if (user?.email) {
                        let params = {
                            idToken,
                            user: { email: user?.email }
                        }
                        await _appleLogin(params);
                        setEmail(user?.email);
                    }
                } catch (error) {
                    console.error('Apple login error:', error);
                }
            } else {
                Alert.alert('Apple Sign-In Not Supported', 'Apple login is only available on iOS 13 or later.');
            }
            setGoogleAppleLoading(false);
        } catch (error) {
            console.log("error in _onAppleButtonPress", error);
        }
    }

    // API - google login
    async function _googleLogin(data) {
        let get = false;
        let api = 'auth/google-signin';
        let token = null;
        let params = data;

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                _logAppsFlyerEvent(AF_EVENTS.SIGNUP_GOOGLE_SUCCESS);
                setSdkSignup(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // API - apple login
    async function _appleLogin(data) {
        let get = false;
        let api = 'auth/apple-signin';
        let token = null;
        let params = data;

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                _logAppsFlyerEvent(AF_EVENTS.SIGNUP_APPLE_SUCCESS);
                setSdkSignup(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // API - auth login
    async function _login() {
        let get = false;
        let api = 'auth/get-signin-otp';
        let token = null;
        let params = {
            type: null,
            country_code: countryCode,
            phone_number: phone,
            email: email,
            is_nri: NRIInvestor == 1 ? true : false
        };

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                _logAppsFlyerEvent(AF_EVENTS.SIGNUP_OTP_SENT);

                // mobile number is not registered on Indexfund, navigate to sigUp flow
                params.flow = 'SIGNUP';
                if (isSdkSignup) {
                    params.isSdk = true;
                    params.token = response.data?.refresh_token;
                }
                navigation.navigate('verifyotp', params);
            } else {
                if (response.status_code == 400 && response?.data?.flow == 'LOGIN') {
                    Toast.show({ type: 'success', text1: response.message });
                    setTimeout(() => {
                        navigation.navigate('login', params);
                    }, 1000);
                } else if (response.status_code = 400) {
                    _logAppsFlyerEvent(AF_EVENTS.SIGNUP_OTP_SEND_FAILED);
                    Toast.show({ type: 'failure', text1: response.message });
                };
            };

            setTimeout(() => {
                setApiLoading(false);
            }, 500)

        } catch (err) {
            _logAppsFlyerEvent(AF_EVENTS.SIGNUP_OTP_SEND_FAILED);
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // Inline component - phone and mail tabs selection
    const Tabs = () => {
        return (
            <View style={[Styles.rowCenter, Styles.marginBottom24]}>
                {
                    TABS.map((item, index) => {

                        let is_selected = index == tabSelected;
                        return (
                            <TouchableOpacity key={index}
                                activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _updateTab(index)}
                                style={[Styles.rowCenter, Styles.backgroundColorWhite, Styles.padding12, Styles.borderRadius12, Styles.marginRight11, Styles.borderWidth2, is_selected ? [Styles.borderColorBlue, Styles.primaryCardShadow] : [Styles.borderColorLiteLightGrey, Styles.cardShadow]]}>
                                <Icon name={item.icon}
                                    size={CONSTANTS.Width20}
                                    color={is_selected ? COLORS.BLUE : COLORS.BLACK}
                                    style={[Styles.marginRight4]} />

                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, is_selected ? [Styles.colorBlue] : [Styles.colorBlack]]}>
                                    {item.label}
                                </Text>

                                <Icon name={is_selected ? 'active-radio' : 'radio'}
                                    size={CONSTANTS.Width20}
                                    color={is_selected ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                    style={[Styles.marginLeft8]} />
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    <LinearGradient colors={['#FFFFFF', '#E2E3FF']}
                        useAngle={true}
                        angle={0}
                        style={[Styles.flexOne]}>

                        <ImageBackground source={require('../../../Assets/images/login-bg-v2.png')}
                            style={[Styles.flexOne]}>

                            {
                                (screenLoading == true) ? (
                                    <IFSHIndicator type={2} />
                                ) : (
                                    <View style={[Styles.flexOne]}>
                                        {/* auth banner */}
                                        <AuthBannerV2 type={2}
                                            backButton={true}
                                            onPress={() => navigation.goBack()}
                                            imageurl={require("../../../Assets/images/login-v2.png")}
                                            title={isSdkSignup ? "One more step" : "Let’s Confirm"}
                                            subtitle={isSdkSignup ? 'Enter your Aadhaar-linked mobile number.' : 'Enter your Aadhaar-linked mobile number and email.'} />

                                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                                            {/* phone and email tabs */}
                                            {/* <Tabs /> */}

                                            <RadioGroup data={YES_NO}
                                                type={1}
                                                wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                                                label={"Are you an NRI Investor *"}
                                                addMargin={true}
                                                selectedItem={NRIInvestor}
                                                onSelectItem={(id, type) => {
                                                    _logAppsFlyerEvent(AF_EVENTS.SIGNUP_NRI_SELECTION_CLICKED);
                                                    setNRIInvestor(id);
                                                    if (id == 2) {
                                                        setCountryCode('+91');
                                                    }
                                                }} />

                                            {
                                                (NRIInvestor == 1) && (
                                                    <View style={[Styles.padding8, Styles.borderRadius16, Styles.backgroundColorLightOrange, Styles.marginBottom16]}>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorGoldenOrange]}>
                                                            As an NRI investor, verification will be done via your email address. You’ll receive an OTP on your registered email. Your phone number will be added without OTP verification.
                                                        </Text>
                                                    </View>
                                                )
                                            }

                                            <PhoneInput id={'phone'}
                                                isV2={true}
                                                isLoginBg={'#f2f3ff'}
                                                isCountriesDisabled={false}
                                                countryCode={countryCode}
                                                label={'Phone number*'}
                                                placeholder={'Enter phone number'}
                                                value={phone}
                                                focusId={focusId}
                                                editable={true}
                                                inputRef={phoneRef}
                                                error={phoneError}
                                                returnKeyType={'next'}
                                                keyboardType={'number-pad'}
                                                onFocus={() => _onFocusAnimation('phone')}
                                                onBlur={() => {
                                                    if (phone) {
                                                        _logAppsFlyerEvent(AF_EVENTS.SIGNUP_MOBILE_NUMBER_ENTERED);
                                                    }
                                                    _onBlurAnimation();
                                                }}
                                                onSubmitEditing={() => emailRef.current?.focus()}
                                                onChangeCountryCode={_handleCountryCode}
                                                onChangeText={(value) => setPhone(value)} />
                                            {
                                                (!isSdkSignup) &&
                                                <CustomInputV2 id={'email'}
                                                    label={'Email*'}
                                                    isLoginBg={'#f5f6ff'}
                                                    placeholder={'Enter your email'}
                                                    value={email}
                                                    autoCapitalize='none'
                                                    focusId={focusId}
                                                    editable={true}
                                                    inputRef={emailRef}
                                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                                    returnKeyType={'done'}
                                                    keyboardType={'email-address'}
                                                    secureTextEntry={false}
                                                    autoCompleteType={'off'}
                                                    selectionColor={COLORS.GREY}
                                                    error={emailError}
                                                    onFocus={() => _onFocusAnimation('email')}
                                                    onBlur={() => {
                                                        if (email) {
                                                            _logAppsFlyerEvent(AF_EVENTS.SIGNUP_EMAIL_ENTERED);
                                                        }
                                                        _onBlurAnimation();
                                                    }}
                                                    onSubmitEditing={() => Keyboard.dismiss()}
                                                    onChangeText={text => {
                                                        setEmail(text?.trim()?.toLowerCase());
                                                    }} />
                                            }

                                            <PrimaryButton label={isSdkSignup ? 'Continue' : "Get OTP"}
                                                loading={apiLoading}
                                                isDisabled={false}
                                                onPress={() => _handleGetOtp()} />
                                            {
                                                (!isSdkSignup) &&
                                                <View>
                                                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                                                            Already have an account?
                                                        </Text>
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => {
                                                                _logAppsFlyerEvent(AF_EVENTS.SIGNUP_SIGNIN_CLICKED);
                                                                navigation.goBack();
                                                            }}>
                                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                                                Signin
                                                            </Text>
                                                        </TouchableOpacity>
                                                    </View>

                                                    <View style={[Styles.rowCenter, Styles.marginVertical24]}>
                                                        <LinearGradient colors={['#FFFFFF', '#E4E4FF']}
                                                            useAngle={true}
                                                            style={[Styles.marginRight11, Styles.flexOne, Styles.height1]} />

                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorDune]}>
                                                            Or Continue With
                                                        </Text>
                                                        <LinearGradient colors={['#E4E4FF', '#FFFFFF']}
                                                            useAngle={true}
                                                            style={[Styles.marginLeft12, Styles.flexOne, Styles.height1]} />
                                                    </View>

                                                    <View style={[Styles.rowCenter, Styles.marginBottom66]}>
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            style={[Styles.row, Styles.center, Styles.paddingVertical12, Styles.flexTwo, Styles.borderRadius8, Styles.marginRight8, { backgroundColor: '#F6F6FF' }]}
                                                            onPress={() => _handleOnGoogleLogin()}>
                                                            <Image source={require('../../../Assets/images/google.png')}
                                                                resizeMode={'contain'}
                                                                style={[Styles.heightWidth24, Styles.marginRight8]} />

                                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight15, Styles.colorBlack]}>
                                                                Google
                                                            </Text>
                                                        </TouchableOpacity>

                                                        {
                                                            (Platform.OS === 'ios') &&
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                style={[Styles.row, Styles.center, Styles.paddingVertical12, Styles.flexTwo, Styles.borderRadius8, { backgroundColor: '#F6F6FF' }]}
                                                                onPress={() => _handleAppleLogin()}>
                                                                <Image source={require('../../../Assets/images/apple.png')}
                                                                    resizeMode={'contain'}
                                                                    style={[Styles.heightWidth24, Styles.marginRight8]} />

                                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight15, Styles.colorBlack]}>
                                                                    Apple
                                                                </Text>
                                                            </TouchableOpacity>
                                                        }
                                                    </View>
                                                </View>
                                            }
                                        </View>

                                        {/* footer banner */}
                                        {/* <View style={[Styles.marginTop32]}>
                                <AuthFooterBanner />
                            </View> */}
                                    </View>
                                )
                            }
                        </ImageBackground>
                    </LinearGradient>
                </ScrollView>

                {
                    (googleAppleLoading == true) && (
                        <View style={[Styles.position, Styles.width, Styles.fullHeight, Styles.backgroundColorBlur, Styles.center]}>
                            {/* <ActivityIndicator size={'large'}
                                color={COLORS.BLUE} /> */}
                            <IFSHIndicator type={2} />
                        </View>
                    )
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}