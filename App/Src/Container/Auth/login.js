/* File : login.js
 * Description : login screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo, react-native-linear-gradient
 * version : v1.1
*/

import React, { useState, useEffect, useRef, useContext } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking, ImageBackground, Image, Alert, ActivityIndicator } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';
import Toast from 'react-native-toast-message';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import LinearGradient from 'react-native-linear-gradient';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { appleAuth, AppleButton } from '@invertase/react-native-apple-authentication';
import { getAuth, AppleAuthProvider, signInWithCredential, GoogleAuthProvider } from '@react-native-firebase/auth';

// manual import
import { Service } from '../../../Service';
import { AuthBanner, AuthBannerV2, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomInputV2, CustomTextInput, PhoneInput, RadioGroup } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext, toastConfig } from "../../../Navigator/route";
import { Store } from '../../../Store';
import EncryptedStorage from 'react-native-encrypted-storage';
import { _getGeneralData, _getProfile, _getSignupProgress, _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';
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

export default function Login(props) {

    // useRef and navigation  variables
    const isFocused = useIsFocused();
    const phoneRef = useRef();
    const emailRef = useRef();
    const navigation = useNavigation();
    const onlineRef = useRef(true);
    const appState = useRef(AppState.currentState);
    const { isConnected } = useNetInfo();

    const { unlock } = useContext(AuthContext);

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [googleAppleLoading, setGoogleAppleLoading] = useState(false);
    const [tabSelected, setTabSelected] = useState(0);
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '+91');
    const [phone, setPhone] = useState(props.route.params?.phone_number ?? '');
    const [phoneError, setPhoneError] = useState('');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');
    const [emailError, setEmailError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [appStateVisible, setAppStateVisible] = useState(appState.current);
    const [NRIInvestor, setNRIInvestor] = useState(2);
    const [kycStatus, setKycStatus] = useState(1);
    const [showKycSubmittedModal, setShowKycSubmittedModal] = useState(false);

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
        _logAppsFlyerEvent(AF_EVENTS.LOGIN_SCREEN_VIEWED);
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
            Store.dispatch({ type: 'SIGN_IN', payload: refresh_token });
            let signup_progress = await _getSignupProgress(refresh_token);
            console.log('signup_progress |', signup_progress);
            if (signup_progress?.status_code === 401) {
                await EncryptedStorage.clear();
            }
            if (signup_progress?.data?.kyc_data?.status == 'ACCOUNT_CREATED') {
                if (signup_progress?.data?.is_auth_configured == true) {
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
            if (props.route.params?.country_code) setCountryCode(props.route.params?.country_code);
            if (props.route.params?.phone_number) setPhone(props.route.params?.phone_number);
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
        _logAppsFlyerEvent(AF_EVENTS.LOGIN_CTA_CLICKED);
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
        if (tabSelected == 0) {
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
            if (countryCode != '+91') {
                phoneRef.current.focus();
                setPhoneError("We can't send OTP to non indian numbers try to login with Email");
                return false;
            }
        } else {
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
        }
        return true;
    };

    // handling signup navigation
    const _signup = () => {
        _logAppsFlyerEvent(AF_EVENTS.LOGIN_SIGNUP_CTA_CLICKED);
        Keyboard.dismiss();
        navigation.navigate('signup');
    }

    //Function to handle the google login
    const _handleOnGoogleLogin = async () => {
        try {
            Keyboard.dismiss();
            let has_service = await GoogleSignin.hasPlayServices();
            if (!has_service) return;
            const userInfo = await GoogleSignin.signIn();
            console.log('User Info:--->', userInfo);

            setGoogleAppleLoading(true);
            if (userInfo?.data != null) {
                const idToken = userInfo?.data?.idToken;
                console.log('Google ID Token:', idToken);

                // 3️⃣ Create a Firebase credential using the token
                const googleCredential = GoogleAuthProvider.credential(idToken);

                // 4️⃣ Sign in with Firebase using the credential
                const firebaseUserCredential = await signInWithCredential(getAuth(), googleCredential);

                // 5️⃣ Get Firebase user and token
                const user = firebaseUserCredential.user;
                const firebaseIdToken = await user.getIdToken();

                let params = {
                    idToken: firebaseIdToken,
                    user: user
                }

                await _googleLogin(params);
                // navigation.navigate('verifyotp');
            }
            setGoogleAppleLoading(false);
        } catch (error) {
            console.log('Google Sign-In Error:', error);
        }
    };

    const _goBackToLogin = () => {
        setShowKycSubmittedModal(false);
        if (kycStatus == 1) {
            Store.dispatch({ type: 'CLEAR_DATA' });
            navigation.popToTop();
        } else {
            navigation.replace('confirmPan');
        }
        setKycStatus(1);
    }

    // API - auth login
    async function _googleLogin(data) {
        let get = false;
        let api = 'auth/google-signin';
        let token = null;
        let params = data;

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {

                _handleRedirection(response, data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    };

    //Function to handle the apple login
    const _handleAppleLogin = async () => {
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
                    let user = response?.user;
                    let idToken = await user?.getIdToken();

                    let params = {
                        idToken,
                        user: { email: user?.email }
                    }
                    await _appleLogin(params);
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

    // API - apple login
    const _appleLogin = async (data) => {
        let get = false;
        let api = 'auth/apple-signin';
        let token = null;
        let params = data;

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                _handleRedirection(response, data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // Function - handling redirection
    const _handleRedirection = async (response, data) => {
        if (response?.data?.flow === 'SIGNUP' || response?.data?.is_mobile_verified == false) {
            navigation.navigate('signup', { data: data });
        } else {
            _logAppsFlyerEvent(AF_EVENTS.LOGIN_EXISTING_USER_DETECTED);
            // ---------------- onboarding flow flow ----------------
            let refresh_token = response.data?.refresh_token;
            let access_token = response.data?.access_token;
            Store.dispatch({ type: 'UPDATE_REFRESH_TOK', payload: refresh_token });
            Store.dispatch({ type: 'SIGN_IN', payload: access_token });
            await _getGeneralData(access_token);
            await _getProfile();
            let signup_progress = await _getSignupProgress(access_token);
            console.log('signup_progress |', JSON.stringify(signup_progress));
            let is_kyc_compliant = signup_progress?.data?.kyc_data?.is_kyc_compliant;

            if (response.data?.signup_progress_text == 'ACCOUNT_CREATED') {
                await EncryptedStorage.setItem('@INITIAL_INVESTMENT', access_token);
                if (response.data?.is_auth_configured == true) {
                    navigation.replace('mandatory-investments-info');
                } else {
                    navigation.replace('configurePin', {
                        flow: 'SIGNUP'
                    });
                }
            } else if (response.data?.signup_progress_text == 'INVESTED') {
                await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);
                unlock();
            } else if (response.data?.signup_progress_text == 'KYC_SUBMITTED') {
                if (response.data?.is_auth_configured == true) {
                    setKycStatus(1);
                    setShowKycSubmittedModal(true);
                } else {
                    navigation.replace('configurePin', {
                        flow: 'SIGNUP'
                    });
                }
            } else if (response.data?.signup_progress_text == 'KYC_REJECTED') {
                setKycStatus(2);
                setShowKycSubmittedModal(true);
            } else {

                switch (response.data?.signup_progress_text) {
                    case 'EMAIL_OTP_VERIFIED':
                    case 'PHONE_OTP_VERIFIED':
                    case 'OTP_VERIFIED':
                        navigation.navigate('confirmPan');
                        break;
                    case 'PAN_ADDED':
                        navigation.navigate('authPersonalDetails');
                        break;
                    case 'PERSONAL_DETAIL_ADDED':
                    case 'ADDRESS_PROOF':
                    case 'ADDRESS_ADDED':
                        if (is_kyc_compliant == false) {
                            if (signup_progress?.data?.is_identity_verified == false) {
                                navigation.navigate('fetch-aadhaar-auth', {
                                    status: is_kyc_compliant
                                });
                            } else {
                                //navigation.navigate('addBankAuth');
                                if (signup_progress.data?.kyc_data?.bank_details.length > 0) {
                                    navigation.navigate('authBankDetails');
                                } else {
                                    navigation.navigate('addBankAuth');
                                }
                            }
                        } else {
                            navigation.navigate('authBankDetails');
                        }
                        break;
                    case 'ADDRESS_PROOF':
                        // navigation.navigate('addBankAuth');
                        if (signup_progress.data?.kyc_data?.bank_details.length > 0) {
                            navigation.navigate('authBankDetails');
                        } else {
                            navigation.navigate('addBankAuth');
                        }
                        break;
                    case 'KYC_ESIGN_REQUIRED':
                        _getEsignUrl();
                        break;
                    case 'BANK_ACCOUNT_ADDED':
                        navigation.navigate('nomineeDetailAuth', {
                            is_kyc_compliant: is_kyc_compliant
                        });
                        break;
                    default:
                        break;
                }
            }
        }
    }

    // API - auth login
    async function _login() {
        _logAppsFlyerEvent(AF_EVENTS.LOGIN_STARTED);
        let get = false;
        let api = 'auth/get-login-otp';
        let token = null;
        let params = {
            auth_type: tabSelected == 0 ? 'MOBILE' : 'EMAIL',
            type: 'LOGIN'
        };

        if (tabSelected == 0) {
            params.country_code = countryCode;
            params.phone_number = phone
        } else {
            params.email = email;
        }

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                // OTP sent successfully - login is NOT complete yet; it completes after OTP verification (see verify-otp.js)
                _logAppsFlyerEvent(AF_EVENTS.LOGIN_OTP_REQUESTED);
                params.flow = 'LOGIN';
                navigation.navigate('verifyotp', params);
            } else {
                if (response.status_code == 400 && response?.data?.flow == 'SIGNUP') {
                    navigation.navigate('signup', params);
                } else if (response.status_code = 400) {
                    _logAppsFlyerEvent(AF_EVENTS.LOGIN_FAILED);
                    Toast.show({ type: 'failure', text1: response.message });
                };
            };

            setTimeout(() => {
                setApiLoading(false);
            }, 500)

        } catch (err) {
            _logAppsFlyerEvent(AF_EVENTS.LOGIN_FAILED);
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // API  - GET: E-sign url
    async function _getEsignUrl() {
        let get = true;
        let api = 'kyc/create-esign';
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                navigation.navigate('webviewAuth', { url: response.data.redirect_url, title: 'E-Sign Documents', type: 3 });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });

        }
    }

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
                                style={[Styles.rowCenter, Styles.padding12, Styles.borderRadius12, Styles.marginRight11, Styles.borderWidth2, is_selected ? [Styles.borderColorBlue] : [Styles.borderColorLiteLightGrey]]}>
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
                                            imageurl={require("../../../Assets/images/login-v2.png")}
                                            title={"Let’s Confirm"}
                                            subtitle={'Enter your Aadhaar-linked mobile number or email.'} />

                                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                                            {/* phone and email tabs */}
                                            <Tabs />

                                            {/* <RadioGroup data={YES_NO}
                                                type={1}
                                                wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                                                label={"Are you an NRI Investor *"}
                                                addMargin={true}
                                                selectedItem={NRIInvestor}
                                                onSelectItem={(id, type) => setNRIInvestor(id)} /> */}

                                            {
                                                (tabSelected == 0) ? (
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
                                                        returnKeyType={'done'}
                                                        keyboardType={'number-pad'}
                                                        onFocus={() => _onFocusAnimation('phone')}
                                                        onBlur={() => {
                                                            if (phone) _logAppsFlyerEvent(AF_EVENTS.LOGIN_MOBILE_NUMBER_ENTERED);
                                                            _onBlurAnimation();
                                                        }}
                                                        onSubmitEditing={() => phoneRef.current?.blur()}
                                                        onChangeCountryCode={_handleCountryCode}
                                                        onChangeText={(value) => setPhone(value)} />
                                                ) : (
                                                    <CustomInputV2 id={'email'}
                                                        label={'Email*'}
                                                        isLoginBg={'#f2f3ff'}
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
                                                        onBlur={() => _onBlurAnimation()}
                                                        onSubmitEditing={() => Keyboard.dismiss()}
                                                        onChangeText={text => {
                                                            setEmail(text?.trim()?.toLowerCase());
                                                        }} />
                                                )
                                            }

                                            <PrimaryButton label={"Get OTP"}
                                                loading={apiLoading}
                                                isDisabled={false}
                                                onPress={() => _handleGetOtp()} />

                                            <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                                                    Don't have an account?
                                                </Text>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _signup()}>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                                        Signup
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
                {
                    (showKycSubmittedModal) && (
                        <InfoModal show={showKycSubmittedModal}
                            image={(kycStatus == 1) ? require('../../../Assets/images/success.png') : require('../../../Assets/images/failed.png')}
                            title={(kycStatus == 1) ? 'Submitted' : 'Submission Failed'}
                            description={(kycStatus == 1) ? 'The account creation process has been initiated and the process will take 1-3 business days time. We will notify over mail once it is completed.' : 'We couldn’t complete your account creation process due to a verification or system issue. Please review your details or try submitting again.'}
                            primaryBtnTxt={'Understood'}
                            onPrimarySubmit={_goBackToLogin} />
                    )
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}