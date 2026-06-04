/* 
    File: configure-pin.js
    Description: configure use pin page
    Author URI : https://evoqins.com
    Integration: @react-navigation/native,react-native-encrypted-storage,react-native-toast-message,redux
    Version: V1.1
*/

import React, { useState, useEffect, useContext, useRef, createRef } from 'react';
import { KeyboardAvoidingView, ScrollView, View, Keyboard, Platform, ImageBackground } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import * as LocalAuthentication from 'expo-local-authentication';
import SplashScreen from 'react-native-splash-screen';

// manual import
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { AuthBanner, AuthBannerV2, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';
import { _getProfile, _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';
import LinearGradient from 'react-native-linear-gradient';
import { InfoModal } from '../../Components/Modal';

export default function ConfigurePin(props) {

    // navigation variable
    const navigation = useNavigation();

    const { signIn } = useContext(AuthContext);

    //useRef variables
    const focusConfirmPinRef = useRef(false);
    const pinRef = createRef();
    const repeatPinRef = createRef();

    // useState variables
    const [isKycComplaint, setIsKycComplaint] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.is_kyc_compliant);
    const [signupProgressStatus, setSignupProgressStatus] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.status);
    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [pinError, setPinError] = useState('');
    const [confirmPinError, setConfirmPinError] = useState('');
    const [flowType, setFlowType] = useState(props.route.params.flow);
    const [focusId, setFocusId] = useState('');
    const [focusConfirmPin, setFocusConfirmPin] = useState(false);
    const [showAccountCreatedModal, setShowAccountCreatedModal] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [buttonText, setButtonText] = useState('');

    useEffect(() => {
        SplashScreen.hide();
        _logAppsFlyerEvent(AF_EVENTS.PIN_CREATION_VIEWED);
    }, []);

    // clear pin error
    useEffect(() => {
        setPinError('');
    }, [pin]);

    // auth click continue button
    useEffect(() => {
        if (confirmPin.length > 3) {
            Keyboard.dismiss();
            // _handleConfirm();
        }
        setPinError('');
    }, [confirmPin]);

    // Function - update user profile details with API call
    async function _updateProfileData() {
        let profile_details = await _getProfile();
        signIn();   // navigating to to signIn stack (Home screen)
    };

    // focus input
    const _getFocusInput = (focused) => {
        setFocusId(focused);
        if (focused == 'enter') {
            repeatPinRef.current.blur();
            pinRef.current.focus();
        } else if (focused == 'repeat') {
            pinRef.current.blur();
            repeatPinRef.current.focus();
        }
    }

    // sample handle button function 
    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid) {
            setApiLoading(true);
            _onHandleSetPin();
        }
    }

    // validation function
    function _validateFields() {
        if (pin.length != 4) {
            setPinError('Please enter valid PIN to proceed');
            return false;
        } else if (confirmPin.length != 4) {
            setConfirmPinError('Please enter valid PIN to proceed');
            return false;
        } else if (confirmPin != pin) {
            setConfirmPinError("Entered PINs are not identical");
            return false;
        }
        return true;
    }

    // handle update OTP
    const _handleNewPin = (status, data) => {
        setPinError('');
        if (status == true) {
            // focusConfirmPinRef.current = true;
            setPin(data);
            setFocusConfirmPin(true);
        } else {
            setPin('');
        }
    }

    // handle confirm pin error
    const _handleConfirmPin = (status, data) => {
        setConfirmPinError('');
        if (status == true) {
            setConfirmPin(data);
            setFocusConfirmPin(false);
            // focusConfirmPinRef.current = false;
        } else {
            setConfirmPin('');
        }
    }

    // Function - start investing with invest options
    const _startInvesting = () => {
        setShowAccountCreatedModal(false);
        if (isKycComplaint) {
            navigation.popToTop();
            navigation.replace('mandatory-investments-info');
        } else {
            Store.dispatch({ type: 'CLEAR_DATA' });
            navigation.popToTop();
        }
    }

    // handle navigation 
    function _handleNavigation() {
        if (flowType != 'RESET') {
            navigation.replace('nomineeDetailAuth', {
                is_kyc_compliant: isKycComplaint
            });
        } else {
           navigation.popToTop();
        }
        // navigation.goBack();
    };

    // API - Configure pin for the very first time 
    async function _onHandleSetPin() {
        _logAppsFlyerEvent(AF_EVENTS.PIN_CREATION_SUBMITTED);
        setApiLoading(true);
        Keyboard.dismiss();
        let get = false;
        let api = 'auth/set-pin';
        let params = { pin: pin };
        let refresh_token = flowType == 'RESET' ? props.route.params.token : Store.getState().Reducer.USER_TOKEN;

        try {
            let response = await Service(get, api, params, refresh_token, true);
            console.log(api, 'response |', JSON.stringify(response), refresh_token);
            if (response.status_code == 200) {
                _logAppsFlyerEvent(AF_EVENTS.PIN_CREATION_COMPLETED);
                try {
                    if (flowType == 'RESET') {
                        navigation.popToTop();
                    } else {
                        // setting the PIN is the final onboarding step (only for the signup flow, not a PIN reset)
                        _logAppsFlyerEvent(AF_EVENTS.ONBOARDING_COMPLETED);

                        if (isKycComplaint) {
                            setTitle('Almost done!');
                            setDescription('To activate your account, please set up a ₹1,000 SIP via eMandate. It’s quick, secure, and just a one-time step to get you started.');
                            setButtonText('Invest now');
                        } else {
                            if (!isKycComplaint && signupProgressStatus == 'KYC_SUBMITTED') {
                                setTitle('Submitted');
                                setDescription('The account creation process has been initiated and the process will take 1-3 business days time. We will notify over mail once it is completed.');
                                setButtonText('Understood');
                            } else {
                                setTitle('Almost done!');
                                setDescription('To activate your account, please set up a ₹1,000 SIP via eMandate. It’s quick, secure, and just a one-time step to get you started.');
                                setButtonText('Invest now');
                            }
                        }
                        setShowAccountCreatedModal(true);
                    }
                } catch (err) {
                    Toast.show({ type: 'failure', text1: err });
                }
            } else {
                _logAppsFlyerEvent(AF_EVENTS.PIN_CREATION_FAILED);
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (err) {
            _logAppsFlyerEvent(AF_EVENTS.PIN_CREATION_FAILED);
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    // getting biometric info
    async function _getBiometricInfo() {
        let is_auth_enrolled = await LocalAuthentication.isEnrolledAsync();
        if (is_auth_enrolled == true) {
            const LocalAuthenticationOptions = {
                promptMessage: 'Authentication Required',
                cancelLabel: 'Cancel',
                disableDeviceFallback: true
            }

            // handle biometric modal action
            let authenticate = await LocalAuthentication.authenticateAsync(LocalAuthenticationOptions);
            if (authenticate.success) {
                _biometricAuth();
            } else {
                _updateProfileData();
            }
        }
        else {
            _updateProfileData();
        }
    }

    // API - Biometric auth
    async function _biometricAuth() {
        let get = true;
        let api = 'profile/enable-biometric-auth';
        let token = null;
        let params = null;

        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                _biometricLogin(response.data.secure_string);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // API - Biometric login
    async function _biometricLogin(secure_string) {
        let get = false;
        let api = 'auth/biometric-login';
        let token = null;
        let params = {
            "refresh_token": refreshToken,
            "secure_string": secure_string
        };

        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                await EncryptedStorage.setItem('@SECURE_STRING', secure_string);
                await EncryptedStorage.setItem('@REFRESH_TOKEN', response.data.refresh_token);
                _updateProfileData();
            } else {
                console.log('api error ::=>', response.message);
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <LinearGradient colors={['#FFFFFF', '#E2E3FF']}
                    useAngle={true}
                    angle={0}
                    style={[Styles.flexOne]}>
                    <ImageBackground source={require('../../../Assets/images/login-bg-v2.png')}
                        style={[Styles.flexOne]}>

                        <ScrollView style={[Styles.flexOne]}
                            keyboardShouldPersistTaps={'always'}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={[Styles.flexGrowOne]}
                            overScrollMode={'never'}>

                            {/* auth banner */}
                            <AuthBannerV2 backButton={true}
                                imageurl={require("../../../Assets/images/login-v2.png")}
                                title={flowType == 'RESET' ? 'Setup new PIN' : "Create Your Security Pin"}
                                subtitle={`Set your 4 digit pin and get started.`}
                                onPress={_handleNavigation} />

                            {/* new pin input */}
                            <View style={[Styles.marginTop16]}>
                                <OTPInput label={"Set your pin*"}
                                    error={pinError}
                                    maxLength={4}
                                    // isMultiple={true}
                                    // id={'enter'}
                                    // focusId={focusId}
                                    // reference={pinRef}
                                    // onFocus={_getFocusInput}
                                    onChangeOTP={_handleNewPin} />
                            </View>

                            {/* configure pin input */}
                            <OTPInput label={"Re-enter your pin*"}
                                // isMultiple={true}
                                // id={'repeat'}
                                // focusId={focusId}
                                // reference={repeatPinRef}
                                error={confirmPinError}
                                maxLength={4}
                                // onFocus={_getFocusInput}
                                onFocus={focusConfirmPin}
                                onChangeOTP={_handleConfirmPin} />

                            {/* Continue button */}
                            <View style={[Styles.paddingHorizontal16, Styles.marginBottom24]}>
                                <PrimaryButton label={"Get started"}
                                    loading={apiLoading}
                                    onPress={() => _handleConfirm()} />
                            </View>

                            {/* footer banner */}
                            <AuthFooterBanner />
                        </ScrollView>
                    </ImageBackground>
                </LinearGradient>

                {
                    (showAccountCreatedModal == true) && (
                        <InfoModal show={showAccountCreatedModal}
                            image={require('../../../Assets/images/success.png')}
                            title={title}
                            description={description}
                            primaryBtnTxt={buttonText}
                            onPrimarySubmit={_startInvesting} />
                    )
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}
