/* File : forgot-pin.js
 * Description : forgot pin screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo, react-native-linear-gradient
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking, ImageBackground, Image } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';
import Toast from 'react-native-toast-message';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { Service } from '../../../Service';
import { AuthBanner, AuthBannerV2, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomInputV2, CustomTextInput, PhoneInput, RadioGroup } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { toastConfig } from "../../../Navigator/route";
import { Store } from '../../../Store';
import EncryptedStorage from 'react-native-encrypted-storage';
import { _getSignupProgress } from '../../../Helper';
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

export default function ForgotPin(props) {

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
    const [tabSelected, setTabSelected] = useState(0);
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '+91');
    const [phone, setPhone] = useState(props.route.params?.phone ? props?.route.params?.phone : '');
    const [phoneError, setPhoneError] = useState('');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');
    const [emailError, setEmailError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [appStateVisible, setAppStateVisible] = useState(appState.current);
    const [NRIInvestor, setNRIInvestor] = useState(2);

    // hide splashScreen 
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            SplashScreen.hide();
            setTimeout(() => {
                if (phoneRef.current) {
                    phoneRef.current.focus();
                }
            }, 800);
            setScreenLoading(false);
        })

        return subscribe;
    }, [isFocused]);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            appState.current = nextAppState;
            setAppStateVisible(appState.current);
        });

        return () => {
            subscription.remove();
        };
    }, []);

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

    // handling back button
    const _goBack = () => {
        navigation.goBack();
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

    // API - auth login
    async function _login() {
        let get = false;
        let api = 'auth/get-login-otp';
        let token = null;
        let params = {
            auth_type: tabSelected == 0 ? 'MOBILE' : 'EMAIL',
            type: 'RESET'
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
                params.flow = 'RESET';
                navigation.navigate('verifyotpreset', params);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setApiLoading(false);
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
                                <ScrollView style={[Styles.flexOne]}
                                    keyboardShouldPersistTaps={'always'}
                                    bounces={false}
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={[Styles.flexGrowOne]}
                                    overScrollMode={'never'}>
                                    {/* auth banner */}
                                    <AuthBannerV2 type={2}
                                        backButton={true}
                                        onPress={_goBack}
                                        imageurl={require("../../../Assets/images/login-v2.png")}
                                        title={"Forgot pin"}
                                        subtitle={`Enter your Phone number or Email to reset PIN`} />

                                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                                        {/* phone and email tabs */}
                                        <Tabs />

                                        {
                                            (tabSelected == 0) ? (
                                                <PhoneInput id={'phone'}
                                                    isV2={true}
                                                    isLogin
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
                                                    onSubmitEditing={() => phoneRef.current?.blur()}
                                                    onChangeCountryCode={_handleCountryCode}
                                                    onChangeText={(value) => setPhone(value)} />
                                            ) : (
                                                <CustomInputV2 id={'email'}
                                                    label={'Email*'}
                                                    isLogin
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
                                    </View>
                                </ScrollView>
                            )
                        }
                    </ImageBackground>
                </LinearGradient>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}