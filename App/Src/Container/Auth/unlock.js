
/* 
    File: unlock.js
    Description: unlock use pin page
    Author URI : https://evoqueinnovativelab.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect, useContext } from 'react';
import { Text, TouchableOpacity, View, KeyboardAvoidingView, ScrollView, Keyboard, Platform, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { Styles, CONSTANTS } from '../../../Theme';
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';
import SplashScreen from 'react-native-splash-screen';
import SafeAreaView from 'react-native-safe-area-view';


export default function Unlock(props) {

    // navigation variable
    const navigation = useNavigation();

    // context variable
    const { signIn } = useContext(AuthContext);

    // useState variables

    const [pin, setPin] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [pinError, setPinError] = useState('');
    const [status, setStatus] = useState(props.route.params?.login);
    const [authToken, setAuthToken] = useState(Store.getState().EQPLUS.USER_TOKEN);
    const [refreshToken, setUserRefreshToken] = useState(props.route.params?.token ? props.route.params.token : null);
    const [validatingToken, setTokenStatus] = useState(false);

    // hide splashscreen
    useEffect(() => {
        SplashScreen.hide();
        setPin('');
    }, [])

    useEffect(() => {
        if (pin.length > 3) {
            Keyboard.dismiss();
            // _handleConfirm();
        }
        setPinError('');
    }, [pin])

    // callback for user-token from parent      //! need to fix
    // useEffect(() => {
    //     console.log("props.route.params ||", JSON.stringify(props));
    //     if (props.route.params?.isLoggedIn === true) {
    //         setTokenStatus(true);
    //         _getRefreshToken();
    //     } else if (props.route.params?.is_configured_user == true) {
    //         setTokenStatus(true);
    //         _verifyRefreshToken(props.route.params.token); // verify the refresh token
    //     }
    // }, [props.route.params]);

    useEffect(()=> {
        setLoading(true)
        _getRefreshToken();
    },[])

    // function - get refresh-token
    async function _getRefreshToken() {     
        let refresh_token = null;
        try {
            refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
            _verifyRefreshToken(refresh_token); // verify the refresh token
        } catch (error) {
            console.log('Unable to find refresh token ::', error);
            _forceLogin();
        }
    };

    // function - force logout & navigate to login screen
    function _forceLogin() {
        navigation.popToTop();
        navigation.navigate('login'); // navigate to login
    };

    // Handle button function 
    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid) {
            setApiLoading(true);

            _confirmPIN();
            // setTimeout(() => {
            //     signIn();
            //     setApiLoading(false);
            //     _handleToken();
            // }, 1000)
        }
    }


    // temp function to handle token
    async function _handleToken() {
        try {
            await EncryptedStorage.setItem('@ACCESS_TOKEN', 'dummy_token');
        }
        catch (error) {
            console.log('this is error ');
        }
    }
    // validation function

    function _validateFields() {
        if (pin.length != 4) {
            setPinError('Invalid pin')
            return false;
        }
        return true;
    }

    // handle update OTP
    const _handleNewPin = (status, data) => {
        if (status) {
            setPin(data);
        }
        setPinError('');
    }


    // handle navigation 
    function _handleNavigation() {
        if (status == true) {
            navigation.navigate('login');
        } else {
            navigation.goBack();
        }

    }

    // handle forgot pin
    function _handleForgotPin() {
        navigation.navigate('forgotpin');
    };

    // API - Create access token
    async function _verifyRefreshToken(refresh_token) {
        let unlock_status = await EncryptedStorage.getItem('@UNLOCK_STATUS');
        let get = true;
        let api = 'auth/validate-refresh-token';
        let authToken = refresh_token;
        let params= null
        // let params = {
        //     'refresh_token': refresh_token
        // };

        try {
            let response = await Service(get, api, params, authToken);
            console.log("tok || ",{params}, JSON.stringify(response));
            if (response.status_code == 200) {
                setTokenStatus(false);

            } else {
                // try {
                //     await EncryptedStorage.removeItem('@REFRESH_TOKEN');
                // } catch (e) {
                //     console.log("Error in refresh token --- ", e)
                // }
                // await EncryptedStorage.clear();
                // Store.dispatch({ type: 'SIGN_IN', payload: null });
                // Store.dispatch({ type: 'UPDATE_REFRESH_TOK', payload: null});
                // Store.dispatch({ type: 'PROFILE', data: {} });
                // Store.dispatch({ type: 'SIGNUP_DATA', payload: [] });
                // _forceLogin()
               
            }
            setLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setLoading(false);
        }
    };

    // API - Confirm PIN
    async function _confirmPIN() {
        // setInvalidPin(false)
        let get = false;
        let api = 'auth/verify-pin';
        let token = refreshToken;
        let params = {
            pin: pin
        };

        try {
            let response = await Service(get, api, params, token);
            console.log("on confirm unlock-pin ||", {params}, JSON.stringify(response));

            if (response.status_code == 200) {
                Store.dispatch({ type: 'SIGN_IN', payload: response.data.access_token });

                // ---------- UNLOCK FLOW ------------ //
                await Store.dispatch({ type: 'UPDATE_REFRESH_TOK', payload: props.route.params.token});
                await EncryptedStorage.setItem('@REFRESH_TOKEN', props.route.params.token );

                setTimeout(() => {
                    // navigation.navigate('home');
                    signIn();
                    setApiLoading(false);   // prevent loader get false navigation get delay from timeOut
                }, 300);

            } else if (response.status_code == 400) {
                Alert.alert('Failed', response.message)
                // setInvalidPin(true);
                setApiLoading(false);

            } else {
                Alert.alert('Failed', response.message)
                setApiLoading(false);
            }

        } catch (err) {

            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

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
                    <View style={[]}>
                        {/* auth banner */}
                        <AuthBanner backButton={(status) ? true : false}
                            imageurl={require("../../../Assets/images/authbg3.png")}
                            title={"Glad to have you back!"}
                            subtitle={`Enter your secret pin to continue ${"\n"}You almost there`}
                            onPress={_handleNavigation} />

                        {/* new pin input */}
                        <View style={[Styles.marginTop16]}>
                            <OTPInput onChangeOTP={_handleNewPin}
                                maxLength= {4}
                                label={"Enter your pin*"}
                                error={pinError} />
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.marginBottom24]}>
                    {/* Continue button */}
                    <View style={[Styles.paddingHorizontal16, (pin.length != 4) && Styles.opacity64]}>
                        <PrimaryButton label= {"Continue"}
                            loading= {apiLoading}
                            isDisabled= {pin.length != 4}
                            onPress={() => _handleConfirm()} />
                    </View>

                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <TouchableOpacity onPress={_handleForgotPin} activeOpacity={CONSTANTS.activeOpacity}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue]}>
                                Forgot pin?
                            </Text>
                        </TouchableOpacity>

                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter, Styles.marginLeft8]}>
                            Need help
                        </Text>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}
