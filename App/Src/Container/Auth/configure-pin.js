
/* 
    File: configure.js
    Description: configure use pin page
    Author URI : https://evoqueinnovativelab.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect, useContext, useRef } from 'react';
import { SafeAreaView, KeyboardAvoidingView, ScrollView, View, Keyboard, Alert } from 'react-native';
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

export default function ConfigurePin(props) {


    // navigation variable
    const navigation = useNavigation();




    // context variable
    const { signIn } = useContext(AuthContext);

    // useRef variables
    const focusConfirmPinRef = useRef(false);

    // useState variables

    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [pinError, setPinError] = useState('');
    const [confirmPinError, setConfirmPinError] = useState('');
    const [focusConfirmPin, setFocusConfirmPin] = useState(false);
    const [status, setStatus] = useState(props.route.params.signup);
    const [refreshToken, setUserRefreshToken] = useState(props.route.params.token);
    const [isAuthEnrolled, setIsAuthEnrolled] = useState(false);    // to set biometric auth config status


    useEffect(() => {
        setPinError('');
    }, [pin])

    useEffect(() => {
        if (confirmPin.length > 3) {
            Keyboard.dismiss();
            // _handleConfirm();
        }
        setPinError('');
    }, [confirmPin])

    // sample handle button function 

    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid) {
            setApiLoading(true);
            _onHandleSetPin();
            // setTimeout(() => {
            //     console.log('sign up status ::=>', status);
            //     // if (status == true) {
            //     //     signIn();
            //     // } else {
            //     //     navigation.navigate('unlock');
            //     // }
            //     navigation.navigate('unlock');

            //     setApiLoading(false);
            // }, 1000)
        }
    }

    // validation function

    function _validateFields() {
        if (pin.length != 4) {
            setPinError('Invalid pin')
            return false;
        } else if (confirmPin.length != 4) {
            setConfirmPinError('Invalid pin')
            return false;
        } else if (confirmPin != pin) {
            setConfirmPinError("PIN's are not matching")
            return false;
        }
        return true;
    }

    // handle update OTP
    const _handleNewPin = (status, data) => {
        if (status) {
            focusConfirmPinRef.current = true;
            console.log('new pin data ::=>', data);
            setPin(data);
        }
        setPinError('');
    }

    // handle confirm pin error
    const _handleConfirmPin = (status, data) => {
        if (status) {
            console.log('confirm pin data ::=>', data);
            setConfirmPin(data);
            focusConfirmPinRef.current = false;
        }
        setConfirmPinError('');
    }


    // handle navigation 
    function _handleNavigation() {
        if (status == false) {
            navigation.navigate('forgotpin');
        } else {
            navigation.navigate('signup');
        }

    };

    async function _navigateToUnlock(refresh_token) {
        // await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);
        navigation.replace('unlock', { 
            token: refresh_token, 
            isLoggedIn: true, 
            is_configured_user: false
        });
    };

    // API - Set pin 
    async function _onHandleSetPin() {
            setApiLoading(true);
            Keyboard.dismiss();
            let get = false;
            let api = 'auth/set-pin';
            let authToken = refreshToken;
            let params = { pin: pin };

            try {
                let response = await Service(get, api, params, authToken);
                console.log('set-pin res ||', {params}, JSON.stringify(response));

                if (response.status_code == 200) {
                    try {
                        let refresh_token= refreshToken;
                        let access_token= response.data.access_token;

                        Store.dispatch({ type: 'UPDATE_REFRESH_TOK', payload: refresh_token});
                        await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);

                        // if (isAuthEnrolled) {
                        //     // await await LocalAuthentication.authenticateAsync().then((authentication) => {

                        //     //     if (authentication.success == true) {
                        //     //         // _getLocalAuthToken(response.data.access_token);
                        //     //         return;
                        //     //     } else {
                        //             // _navigateToUnlock(refresh_token)
                        //     //     }
                        //     // });
                        // } else {
                        //     _navigateToUnlock(refresh_token)
                        // }
                        _navigateToUnlock(refresh_token);
                    } catch (err) {
                        console.log('Failed to set access token', err);
                        setApiLoading(false);
                    }
                } else {
                    // show error tost
                    Alert.alert('Failed', response.message);
                    setApiLoading(false);
                }
            } catch (err) {
                console.log('Something went wrong while fetching data. ', err);
                setApiLoading(false);
            }
    }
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
                    {/* auth banner */}
                    <AuthBanner
                        backButton={true}
                        imageurl={require("../../../Assets/images/authbanner1.png")}
                        title={"Create your security pin"}
                        subtitle={`Set your 4 digit pin and get started.`}
                        onPress={_handleNavigation} />

                    {/* new pin input */}
                    <View style={[Styles.marginTop16]}>
                        <OTPInput label={"Set your pin*"}
                            error={pinError}
                            onChangeOTP={_handleNewPin} />
                    </View>

                    {/* configure pin input */}
                    <OTPInput label={"Re-enter your pin*"}
                        onFocus={focusConfirmPinRef.current}
                        error={confirmPinError}
                        onChangeOTP={_handleConfirmPin} />
                </ScrollView>
                <View style={[Styles.marginBottom66, Styles.paddingHorizontal16]}>
                    {/* Continue button */}
                    <PrimaryButton label={"Continue"}
                        loading={apiLoading}
                        onPress={() => _handleConfirm()} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}
