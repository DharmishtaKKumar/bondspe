/* 
    File: unlock.js
    Description: unlock use pin page
    Author URI : https://evoqins.com
    Integration: @react-navigation/native, react-native-encrypted-storage, react-native-toast-message, react-native-safe-area-view, react-native-splash-screen, expo-local-authentication
    Version: V1.1
*/

import React, { useState, useEffect, useContext, createRef, useRef } from 'react';
import { Text, AppState, TouchableOpacity, View, KeyboardAvoidingView, ScrollView, Keyboard, Platform, ActivityIndicator, Linking } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import SplashScreen from 'react-native-splash-screen';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import * as LocalAuthentication from 'expo-local-authentication';

// manual import
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { _getProfile } from '../../../Helper';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';
import { IFSHIndicator } from '../../Components/Activity-Indicator';

export default function Unlock(props) {

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();
    const insets = useSafeAreaInsets();

    // reference variable
    const unlockPinRef = createRef();
    const onlineRef = useRef(true);
    const appState = useRef(AppState.currentState);
    const { isConnected } = useNetInfo();

    // context variable
    const { signIn } = useContext(AuthContext);

    // useState variables
    const [pin, setPin] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [pinError, setPinError] = useState('');
    const [status, setStatus] = useState(props.route.params?.login);
    const [refreshToken, setUserRefreshToken] = useState(props.route.params?.token ? props.route.params.token : null);
    const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
    const [appStateVisible, setAppStateVisible] = useState(appState.current);
    const [name, setName] = useState('');

    // hide splashscreen
    useEffect(() => {
        SplashScreen.hide();
        setPin('');
    }, []);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            appState.current = nextAppState;
            setAppStateVisible(appState.current);
        });

        return () => {
            subscription.remove();
        };
    }, []);

    // useEffect(() => {
    //     console.log('net info from unlock |', isConnected);
    //     if (isConnected == false) {
    //         navigation.navigate('connectivityError', { type: 1 });
    //     }
    // }, [isConnected]);

    // Callback  - check_network_status
    // useEffect(() => {
    //     const unsubscribe = NetInfo.addEventListener(state => {
    //         console.log('state in unlock |', state);
    //         onlineRef.current = state.isConnected;
    //         if (state.isConnected == false && appStateVisible == 'active') {
    //             navigation.navigate('connectivityError', { type: 1 });
    //             // setTimeout(() => {
    //             //     if (onlineRef.current == false && appStateVisible == 'active') {
    //             //         navigation.navigate('connectivityError', { type: 1 });
    //             //     }
    //             // }, 1000);
    //         }
    //     });
    //     return unsubscribe;
    // }, []);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setLoading(true)
            _getRefreshToken();
            _getBiometricInfo();
        })
        return subscribe;
    }, [isFocused]);

    useEffect(() => {
        if (pin.length > 3) {
            Keyboard.dismiss();
        }
        setPinError('');
    }, [pin]);

    // getting biometric info
    async function _getBiometricInfo() {
        let secure_string = await EncryptedStorage.getItem('@SECURE_STRING');
        if (secure_string != null || secure_string != undefined) {
            let is_auth_enrolled = await LocalAuthentication.isEnrolledAsync();
            setIsBiometricEnabled(is_auth_enrolled);
            console.log('is_auth_enrolled ::=>', is_auth_enrolled);
            if (is_auth_enrolled == true) {
                const LocalAuthenticationOptions = {
                    promptMessage: 'Authentication Required',
                    cancelLabel: 'Cancel',
                    disableDeviceFallback: true
                }
                let authenticate = await LocalAuthentication.authenticateAsync(LocalAuthenticationOptions);
                console.log('authenticate ::=>', authenticate);
                if (authenticate.success) {
                    setLoading(true);
                    _biometricLogin(secure_string);
                }
            }
        }
    }

    // function - get refresh-token
    async function _getRefreshToken() {
        let refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
        if (refreshToken != null) {
            refresh_token = refreshToken;
        }
        if (refresh_token != null) {
            _validateRefreshToken(refresh_token); // verify the refresh token
        }
    };

    // function - force logout & navigate to login screen
    function _forceLogin() {
        navigation.popToTop();
        navigation.navigate('loginsignup'); // navigate to login
    };

    // Handle button function 
    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid) {
            setApiLoading(true);
            _confirmPIN();
        }
    }

    // Function - update user profile details with API call
    async function _updateProfileData() {
        setLoading(true);
        let profile_details = await _getProfile();
        if (profile_details.status_code == 200) {
            signIn();
        }
    };

    // validation function
    function _validateFields() {
        if (pin.length != 4) {
            setPinError('Please enter valid PIN to proceed');
            return false;
        }
        return true;
    }

    // handle update OTP
    const _handleNewPin = (status, data) => {
        // console.log('data', data, status);
        if (status == true) {
            setPin(data);
        } else {
            setPin('');
        }
        setPinError('');
    }

    // handle navigation 
    function _handleNavigation() {
        if (status == true) {
            navigation.navigate('loginsignup');
        } else {
            navigation.goBack();
        }
    }

    // handle forgot pin
    function _handleForgotPin() {
        navigation.navigate('forgotpin');
    };

    // API - Create access token
    async function _validateRefreshToken(refresh_token) {

        let get = true;
        let api = 'auth/validate-refresh-token';
        let authToken = refresh_token;
        let params = null

        try {
            let response = await Service(get, api, params, authToken);
            console.log('check validate ref token ::=>', response);
            if (response.status_code == 200) {
                Store.dispatch({ type: 'UPDATE_REFRESH_TOK', payload: refreshToken });
                setUserRefreshToken(refresh_token);
                setName(response?.data?.name);
                setLoading(false);
                
            } else if (response.status_code == 400 || response.status_code == 401) {
                try {
                    await EncryptedStorage.removeItem('@REFRESH_TOKEN');
                } catch (e) {
                    console.log("Error in refresh token --- ", e)
                }
                await EncryptedStorage.clear();
                Store.dispatch({ type: 'SIGN_IN', payload: null });
                Store.dispatch({ type: 'UPDATE_REFRESH_TOK', payload: null });
                Store.dispatch({ type: 'PROFILE', data: {} });
                _forceLogin()
            }
            setLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setLoading(false);
        }
    };

    // API - Confirm PIN
    async function _confirmPIN() {
        let get = false;
        let api = 'auth/verify-pin';
        let token = refreshToken;
        let params = {
            pin: pin
        };

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'response |', JSON.stringify(response), params, token);
            
            if (response.status_code == 200) {
                Store.dispatch({ type: 'SIGN_IN', payload: response.data.access_token });
                await EncryptedStorage.setItem('@REFRESH_TOKEN', refreshToken);

                await _updateProfileData();   // trigger function for update user Profile
                setApiLoading(false);   // prevent loader get false navigation get delay from timeOut
            } else if (response.status_code == 400) {
                Toast.show({ type: 'failure', text1: response.message });
                // setInvalidPin(true);
                setApiLoading(false);

            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };


    // API - Biometric login
    async function _biometricLogin(secure_string) {
        let refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
        let get = false;
        let api = 'auth/biometric-login';
        let params = {
            "refresh_token": refresh_token,
            "secure_string": secure_string
        };

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                Store.dispatch({ type: 'SIGN_IN', payload: response.data.access_token });
                await EncryptedStorage.setItem('@REFRESH_TOKEN', response.data.refresh_token);
                await _updateProfileData();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
          edges= {['top']}  >

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                {
                    loading == false ?
                        <>
                            <ScrollView style={[Styles.flexOne]}
                                keyboardShouldPersistTaps={'always'}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>
                                {/* auth banner */}
                                <AuthBanner backButton={(status) ? true : false}
                                    imageurl={require("../../../Assets/images/unlock-bg.png")}
                                    name= {name}
                                    title={"Glad to have you back!"}
                                    subtitle={`Enter your secret pin to continue ${"\n"}You almost there.`}
                                    onPress={_handleNavigation} />

                                {/* new pin input */}
                                <View style={[Styles.marginTop16]}>
                                    <OTPInput onChangeOTP={_handleNewPin}
                                        reference={unlockPinRef}
                                        maxLength={4}
                                        label={"Enter your pin*"}
                                        error={pinError} />
                                </View>

                                <View style={[Styles.row, Styles.paddingHorizontal16, Styles.marginBottom24]}>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handleForgotPin()}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue]}>
                                            Forgot pin?
                                        </Text>
                                    </TouchableOpacity>

                                    {/* <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter, Styles.marginLeft8]}
                                        onPress= {()=> Linking.openURL('https://indexfundssahihai.com/contact-us')}>
                                        Need help
                                    </Text> */}
                                </View>

                                {/* Continue button */}
                                <View style={[Styles.paddingHorizontal16, (pin.length != 4) && Styles.opacity64]}>
                                    <PrimaryButton label={"Continue"}
                                        loading={apiLoading}
                                        isDisabled={pin.length != 4}
                                        onPress={() => _handleConfirm()} />
                                </View>

                                {/* biometric button */}
                                {
                                    (isBiometricEnabled == true) && (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.rowCenter, Styles.justifyCenter, Styles.marginTop24]}
                                            onPress={() => _getBiometricInfo()}>
                                            <Icon name={'biometric'}
                                                size={CONSTANTS.Width20}
                                                color={COLORS.BLUE}
                                                style={[Styles.marginRight8]} />
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorBlue]}>
                                                Use Fingerprint
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                }
                            </ScrollView>
                        </>
                        :
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            {/* <ActivityIndicator color={COLORS.BLUE}
                                size={'small'} /> */}
                            <IFSHIndicator type={2} />
                        </View>
                }
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}
