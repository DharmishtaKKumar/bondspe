
/* File : login.js
 * Description : login screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import SafeAreaView from 'react-native-safe-area-view';
import SplashScreen from 'react-native-splash-screen';
import Toast from 'react-native-toast-message';
import NetInfo from '@react-native-community/netinfo';

// manual import
import { Service } from '../../../Service';
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { toastConfig } from "../../../Navigator/route";

export default function Login(props) {

    const isFocused = useIsFocused();
    // useRef and navigation  variables
    const phoneRef = useRef();
    const navigation = useNavigation();
    const onlineRef = useRef(true);

    // useState variables
    const [phone, setPhone] = useState(props.route.params?.phone ? props?.route.params?.phone : '');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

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

    // Callback  - check_network_status
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            console.log('state in login |', state);
            onlineRef.current = state.isInternetReachable;
            if (state.isInternetReachable == false) {
                setTimeout(() => {
                    if (onlineRef.current == false) {
                        navigation.navigate('connectivityError', { type: 2 });
                    }
                }, 1000);
            }
        });

        return unsubscribe;
    }, []);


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
    };

    // handle navigation 
    function _handleNavigation() {
        navigation.navigate('signup', { login: true, phone: phone });
    };

    // API - auth login
    async function _login() {
        let country_code = '+91';
        let get = false;
        let api = 'auth/get-login-otp';
        let token = null;
        let params = {
            country_code: country_code,     // ==>> Mandatory fields
            phone_number: phone,       // ==>> Mandatory fields
            type: null,     //? 'RESET' -To reset app PIN,   'null' -For normal flow
        };

        try {
            let response = await Service(get, api, params, token, true);

            if (response.status_code == 200) {
                navigation.navigate('verifyotp', { type: 1, phone: phone, isLogin: true, isReset: false });
            } else {
                if (response.status_code != 400) {
                    Toast.show({ type: 'failure', text1: response.message });
                };

                //  mobile number is not registered on Indexfund, navigate to sigUp flow
                if (response.status_code == 400 && response?.data?.flow == 'SIGNUP') {
                    // navigation.replace('signup', { phone: phone , type: 'forgotpin'});
                    navigation.navigate('signup', { phone: phone, type: 'loginflow' });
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


    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>
                    {/* auth banner */}
                    <AuthBanner
                        imageurl={require("../../../Assets/images/authbg1.png")}
                        title={"Welcome"}
                        subtitle={`Login using your registered phone number and create goal-based portfolios at a low cost.`} />


                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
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
                            onFocus={() => _onFocusAnimation('phone')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => _handleGetOtp()}
                            onChangeText={(value) => {
                                setPhone(value);
                            }}
                        />
                    </View>
                </ScrollView>

                {/* get otp button */}
                <View style={[Styles.marginBottom24, Styles.paddingHorizontal16]}>
                    <PrimaryButton label={"Get OTP"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={() => _handleGetOtp()} />

                    {/* Registration option */}
                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            New to Index fund?
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleNavigation()}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                Register
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>

            {/* <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} /> */}
        </SafeAreaView>
    )
}