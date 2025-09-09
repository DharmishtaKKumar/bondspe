/* File : login.js
 * Description : login screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View,AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';
import Toast from 'react-native-toast-message';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';

// manual import
import { Service } from '../../../Service';
import { AuthBanner, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { toastConfig } from "../../../Navigator/route";
import LinearGradient from 'react-native-linear-gradient';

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

export default function Login(props) {

    // useRef and navigation  variables
    const isFocused = useIsFocused();
    const phoneRef = useRef();
    const emailRef = useRef();
    const navigation = useNavigation();
    const onlineRef = useRef(true);
    const appState = useRef(AppState.currentState);
    const { isConnected } = useNetInfo();

    // useState variables
    const [tabSelected, setTabSelected] = useState(0);
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '+91');
    const [phone, setPhone] = useState(props.route.params?.phone ? props?.route.params?.phone : '');
    const [phoneError, setPhoneError] = useState('');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');
    const [emailError, setEmailError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false); 
    const [appStateVisible, setAppStateVisible] = useState(appState.current);
    
    // hide splashScreen 
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            SplashScreen.hide();
            setTimeout(() => {
                if (phoneRef.current) {
                    phoneRef.current.focus();
                }
            }, 800);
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
        navigation.navigate('confirmPan');
        return;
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
            } else if (countryCode == '+91' && phone.length != 10) {
                phoneRef.current.focus();
                setPhoneError('Phone number can only be ten digits');
                return false;
            }
        } else {
            if (!email) {
                setEmailError('Please provide your email id');
                emailRef.current.focus();
                return false;
            } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
                setEmailError('Please enter a valid email id');
                emailRef.current.focus();
                return false;
            }
        }
        return true;
    };

    // API - auth login
    async function _login() {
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
                let params = { flow: 'LOGIN' };
                if (tabSelected == 0) {
                    params.country_code = countryCode;
                    params.phone = phone;
                    params.email = '';
                } else {
                    params.country_code = '';
                    params.phone = '';
                    params.email = email;
                }
                navigation.navigate('verifyotp', params);
            } else {
             

                //  mobile number is not registered on Indexfund, navigate to sigUp flow
                if (response.status_code == 400 && response?.data?.flow == 'SIGNUP') {
                    navigation.navigate('signup', { country_code: countryCode, phone: phone, email: email, type: 'loginflow' });
                };
                if (response.status_code = 400) {
                    Toast.show({ type: 'failure', text1: response.message });
                };
            };

            setTimeout(() => {
                setApiLoading(false);
            }, 500)

        } catch (err) {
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
            edges= {CONSTANTS.edges}>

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
                    {/* auth banner */}
                    <AuthBanner type={2}
                        imageurl={require("../../../Assets/images/login-bg.png")}
                        title={'Invest with'}
                        subtitle={'Confidence'} />

                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                        <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorDune]}>
                                Login or signup with
                            </Text>

                            <LinearGradient colors={['#C4C6C8', '#FFFFFF']}
                                useAngle={true}
                                style={[Styles.marginLeft10, Styles.flexOne, Styles.height1]} />
                        </View>

                        {/* phone and email tabs */}
                        <Tabs />

                        {
                            tabSelected == 0 ? (

                                // phone number
                                <PhoneInput id={'phone'}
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
                                    onBlur={() => _onBlurAnimation()}
                                    onSubmitEditing={() => Keyboard.dismiss()}
                                    onChangeCountryCode={_handleCountryCode}
                                    onChangeText={(value) => setPhone(value)} />
                            ) : (
                                <CustomTextInput id={'email'}
                                    label={'Email*'}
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

                        {/* <View style={[Styles.rowCenter, Styles.marginVertical24]}>
                            <LinearGradient colors={['#FFFFFF', '#C4C6C8']}
                                useAngle={true}
                                style={[Styles.marginRight11, Styles.flexOne, Styles.height1]} />

                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorDune]}>
                                Or
                            </Text>
                            <LinearGradient colors={['#C4C6C8', '#FFFFFF']}
                                useAngle={true}
                                style={[Styles.marginLeft12, Styles.flexOne, Styles.height1]} />
                        </View> */}

                    </View>

                    {/* footer banner */}
                    <View style={[Styles.marginTop32]}>
                        <AuthFooterBanner />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}