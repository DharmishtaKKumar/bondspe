/* 
    File: verify-otp.js
    Description:  verify otp page
    Author URI :  https://evoqins.com
    Integration: @react-navigation/native,react-native-encrypted-storage,react-native-toast-message, react-native-linear-gradient
    Version: V1.1
*/

import React, { useState, useEffect, useContext, createRef, Fragment } from 'react';
import { KeyboardAvoidingView, ScrollView, View, Text, TouchableOpacity, Linking, Keyboard, Platform, ImageBackground } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { AuthBannerV2, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';
import { _getGeneralData, _getProfile, _getSignupProgress, _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';
import { Store } from '../../../Store';
import { InfoModal } from '../../Components/Modal';
import Config from 'react-native-config';

export default function VerifyOtp(props) {

    //useRef variables
    const otpRef = createRef();
    const emailOtpRef = createRef();

    // navigation variable
    const navigation = useNavigation();

    // context variable
    const { unlock } = useContext(AuthContext);

    // useState variable
    const [apiLoading, setApiLoading] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false)
    const [emailOtp, setEmailOtp] = useState('');
    const [emailOtpError, setEmailOtpError] = useState('');
    const [invalidEmailOtp, setInvalidEmailOtp] = useState(false);
    const [second, setSecond] = useState(30);
    const [flowType, setFlowType] = useState(props.route.params?.flow);
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '');
    const [phone, setPhone] = useState(props.route.params?.phone_number ? props.route.params?.phone_number : '');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');
    const [isNRIInvestor, setIsNRIInvestor] = useState(props.route.params.is_nri ? props.route.params.is_nri : false);
    const [showKycSubmittedModal, setShowKycSubmittedModal] = useState(false);
    const [kycStatus, setKycStatus] = useState(1);
    const [agreeTerms, setAgreeTerms] = useState(true);
    const [focusConfirmPin, setFocusConfirmPin] = useState(false);

    // useEffect(() => {
    //     const unsubscribe = navigation.addListener('focus', () => {
    //         setFlowType(props.route.params?.flow);
    //         _handleResendOtp();
    //     });

    //     // Return the function to unsubscribe from the event so it gets removed on unmount
    //     return unsubscribe;
    // }, [navigation]);

    useEffect(() => {
        _logAppsFlyerEvent(AF_EVENTS.OTP_SCREEN_VIEWED, { flow: 'login' });
    }, []);

    useEffect(() => {
        setOtpError('');
        if (otp.length > 3) {
            if (flowType == 'SIGNUP') {
                emailOtpRef.current?.focus();
            } else {
                Keyboard.dismiss();
            }
        }
    }, [otp]);

    useEffect(() => {
        setEmailOtpError('');
        if (emailOtp.length > 3) {
            Keyboard.dismiss();
        }
    }, [emailOtp]);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        }
    }, [second]);

    // sample handle button function
    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();

        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            _verifyOtp();
        } else {
            setApiLoading(false);
        }
    }

    // validation function

    function _validateFields() {
        if (flowType == 'LOGIN' || flowType == 'RESET') {
            if (otp.length == 0) {
                setOtpError(`Please enter the OTP received on your registered ${email != '' ? 'Email' : 'Phone'}`);
                return false;
            }
            if (otp.length != 4) {
                setOtpError('Please enter a valid OTP')
                return false;
            }
        } else if (props.route?.params?.isSdk == true) {
            if (countryCode == '+91') {
                if (otp.length == 0) {
                    setOtpError(`Please enter the OTP received on your registered Phone`);
                    return false;
                }
                if (otp.length != 4) {
                    setOtpError('Please enter a valid OTP')
                    return false;
                }
            }
            return true;
        } else {
            if (countryCode == '+91') {
                if (otp.length == 0) {
                    setOtpError(`Please enter the OTP received on your registered Phone`);
                    return false;
                }
                if (otp.length != 4) {
                    setOtpError('Please enter a valid OTP')
                    return false;
                }
            }
            if (emailOtp.length == 0) {
                setEmailOtpError('Please enter the OTP received on your registered Email');
                return false;
            }
            if (emailOtp.length != 4) {
                setEmailOtpError('Please enter a valid OTP')
                return false;
            }
        }
        return true;
    }

    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        setOtp(data);
        setInvalidOtp(false);
        if (status) setFocusConfirmPin(true);
    }

    const _handleTermsConditions = async () => {
        _logAppsFlyerEvent(AF_EVENTS.OTP_TERMS_CLICKED, { flow: 'login' });
        let link = Config.TERMS_CONDITION;

        const is_supported = await Linking.canOpenURL(link);
        if (is_supported == true) {
            await Linking.openURL(link);
        }
    }

    // handle update email OTP
    const _handleUpdateEmailOtp = (status, data) => {
        setEmailOtpError('');
        setEmailOtp(data);
        setInvalidEmailOtp(false);

        if (status) setFocusConfirmPin(false);
    }

    // handle navigation 
    function _handleNavigation() {
        _logAppsFlyerEvent(AF_EVENTS.OTP_EDIT_CONTACT_CLICKED, { flow: 'login' });
        navigation.goBack();
    };

    // Function - going back to login for non-kyc users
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

    // API -  handle resend otp
    async function _handleResendOtp() {
        _logAppsFlyerEvent(AF_EVENTS.OTP_RESEND_CLICKED, { flow: 'login' });
        let is_get = false;
        let api = (flowType == 'LOGIN' || flowType == 'RESET') ? 'auth/get-login-otp' : 'auth/get-signin-otp';
        let token = null;
        let params = (flowType == 'LOGIN' || flowType == 'RESET') ? {
            auth_type: email != '' ? 'EMAIL' : 'MOBILE',
            type: flowType,
            email: email != '' ? email : null,
            country_code: countryCode != '' ? countryCode : null,
            phone_number: phone != '' ? phone : null,
        } : {
            type: null,
            country_code: countryCode,
            phone_number: phone,
            email: email,
            is_nri: isNRIInvestor,
        };
        try {
            setSecond(30);
            let response = await Service(is_get, api, params, token, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP resent successfully' });
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - Verify otp
    async function _verifyOtp() {
        _logAppsFlyerEvent(AF_EVENTS.OTP_VERIFICATION_SUBMITTED, { flow: 'login' });
        let get = false;
        let api = 'auth/verify-otp';
        let token = props.route?.params?.isSdk == true ? props.route?.params?.token : null;
        let params = {
            type: flowType,
        }

        if (flowType == 'LOGIN' || flowType == 'RESET') {
            if (email != '') {
                params.email = email;
                params.email_otp = otp;         // phone otp for email because showing phone otp input for this flows
            } else {
                params.country_code = countryCode;
                params.phone_number = phone;
                params.phone_otp = otp;
            }
        } else {
            params.email = email;
            params.email_otp = emailOtp;
            if (!isNRIInvestor || countryCode == '+91') {
                params.country_code =countryCode;
                params.phone_number =phone;
                params.phone_otp = otp;
            }
        }

        try {
            let response = await Service(get, api, params, token, true);
            console.log(api, 'response | ==================>', JSON.stringify(response), params);

            if (response.status_code == 200) {
                _logAppsFlyerEvent(AF_EVENTS.OTP_VERIFICATION_SUCCESS, { flow: 'login' });
                // OTP verified on auth/verify-otp success (applies to both LOGIN and RESET flows)
                _logAppsFlyerEvent(AF_EVENTS.LOGIN_OTP_VERIFIED, { flow: (flowType || '').toLowerCase() });
                // OTP verified for the LOGIN flow => the user is now actually logged in
                if (flowType == 'LOGIN') {
                    _logAppsFlyerEvent(AF_EVENTS.LOGIN_SUCCESS);
                }
                try {

                    // ---------------- forgot pin flow ----------------
                    if (flowType == 'RESET') {
                        navigation.replace('configurePin', {
                            flow: 'RESET',
                            token: response.data?.access_token
                        });
                    } else {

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
                                    navigation.replace('confirmPan');
                                    break;
                                case 'PAN_ADDED':
                                    navigation.replace('authPersonalDetails');
                                    break;
                                case 'PERSONAL_DETAIL_ADDED':
                                case 'ADDRESS_PROOF':
                                case 'ADDRESS_ADDED':
                                    if (is_kyc_compliant == false) {
                                        if (signup_progress?.data?.is_identity_verified == false) {
                                            navigation.replace('fetch-aadhaar-auth', {
                                                status: is_kyc_compliant
                                            });
                                        } else {
                                            //navigation.replace('addBankAuth');
                                            if (signup_progress.data?.kyc_data?.bank_details.length > 0) {
                                                navigation.replace('authBankDetails');
                                            } else {
                                                navigation.replace('addBankAuth');
                                            }
                                        }
                                    } else {
                                        navigation.replace('authBankDetails');
                                    }
                                    break;
                                case 'ADDRESS_PROOF':
                                    // navigation.replace('addBankAuth');
                                    if (signup_progress.data?.kyc_data?.bank_details.length > 0) {
                                        navigation.replace('authBankDetails');
                                    } else {
                                        navigation.replace('addBankAuth');
                                    }
                                    break;
                                case 'KYC_ESIGN_REQUIRED':
                                    _getEsignUrl();
                                    break;
                                case 'BANK_ACCOUNT_ADDED':
                                    navigation.replace('nomineeDetailAuth', {
                                        is_kyc_compliant: is_kyc_compliant
                                    });
                                    break;
                                default:
                                    break;
                            }
                        }
                    }
                    setApiLoading(false);
                } catch (err) {
                    Toast.show({ type: 'failure', text1: err });
                    setInvalidOtp(true);
                    setOtp('');
                    setInvalidEmailOtp(true);
                    setEmailOtp('');
                    setApiLoading(false);
                }
            } else {
                _logAppsFlyerEvent(AF_EVENTS.OTP_VERIFICATION_FAILED, { flow: 'login' });
                Toast.show({ type: 'failure', text1: response.message });
                setInvalidOtp(true);
                setOtp('');
                setInvalidEmailOtp(true);
                setEmailOtp('');
                setApiLoading(false);
            }
        } catch (err) {
            _logAppsFlyerEvent(AF_EVENTS.OTP_VERIFICATION_FAILED, { flow: 'login' });
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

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
                            {
                                (flowType == 'LOGIN' || flowType == 'RESET') ? (
                                    <AuthBannerV2 backButton={true}
                                        imageurl={require("../../../Assets/images/login-v2.png")}
                                        title={email != '' ? 'Verify Email' : 'Verify Phone'}
                                        subtitle={email != '' ? 'Enter the 4 digit OTP received on your Email' : 'Enter the 4 digit OTP received on your Phone'}
                                        onPress={_handleNavigation} />
                                ) : (props.route?.params?.isSdk == true ) ?
                                    <AuthBannerV2 backButton={true}
                                        imageurl={require("../../../Assets/images/login-v2.png")}
                                        title={isNRIInvestor ? "" : 'Verify Phone'}
                                        subtitle={isNRIInvestor ? "For non indian phone number OTP will not be verified" : 'Enter the 4 digit OTP received on your Phone'}
                                        onPress={_handleNavigation} />
                                 : (
                                    <AuthBannerV2 backButton={true}
                                        imageurl={require("../../../Assets/images/login-v2.png")}
                                        title={props.route?.params?.isSdk == true ? 'Verify Phone' : (countryCode == '+91') ? 'Verify Email & Phone' : 'Verify Email'}
                                        subtitle={props.route?.params?.isSdk == true ? 'Enter the 4 digit OTP received on your Phone' : (countryCode == '+91') ? 'Enter the 4 digit OTP received on your Email & Phone' : 'Enter the 4 digit OTP received on your Email'}
                                        onPress={_handleNavigation} />
                                )
                            }

                            <View style={[Styles.paddingHorizontal16, Styles.rowCenter]}>
                                {(props.route?.params?.isSdk == true) ?
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorOnyx]}>
                                        {countryCode == '+91' ? `${countryCode} ${phone}` : ''}
                                    </Text>
                                :
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorOnyx]}>
                                        {email ? email : ''} {countryCode == '+91' ? `${email ? ', ' : ''}${countryCode} ${phone}` : ''}
                                    </Text>
                                }

                                {
                                    (props.route?.params?.isSdk !== true) &&
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.marginLeft4]}
                                            onPress={() => _handleNavigation()}>
                                            <Icon name={'edit'}
                                                size={CONSTANTS.Width20}
                                                color={COLORS.BLUE} />
                                        </TouchableOpacity>
                                }
                            </View>

                            {/* otp input */}
                            <View style={[Styles.marginTop16]}>
                                {
                                    (flowType == 'LOGIN' || flowType == 'RESET') ? (


                                        // ----------------------- login or reset pin flow inputs -----------------------
                                        <OTPInput reference={otpRef}
                                            label={email != '' ? "Enter Email OTP *" : "Enter Phone OTP"}
                                            error={otpError}
                                            maxLength={4}
                                            // onFocus={true}
                                            pinInvalid={invalidOtp}
                                            onChangeOTP={_handleUpdateOtp} />
                                    ) : (


                                        // ----------------------- signup flow inputs -----------------------
                                        <Fragment>
                                            {
                                                (countryCode == '+91') && (
                                                    <OTPInput reference={otpRef}
                                                        label={"Enter Phone OTP *"}
                                                        error={otpError}
                                                        maxLength={4}
                                                        // onFocus={true}
                                                        pinInvalid={invalidOtp}
                                                        onChangeOTP={_handleUpdateOtp} />
                                                )
                                            }

                                            {
                                                (props.route?.params?.isSdk != true) &&
                                                <OTPInput reference={emailOtpRef}
                                                    label={"Enter Email OTP *"}
                                                    error={emailOtpError}
                                                    maxLength={4}
                                                    onFocus={(countryCode != '+91') ? undefined : focusConfirmPin}
                                                    pinInvalid={invalidEmailOtp}
                                                    onChangeOTP={_handleUpdateEmailOtp} />
                                                }
                                        </Fragment>
                                    )
                                }

                                <View style={[Styles.paddingHorizontal16]}>

                                    {/* Resend otp timer */}
                                    {
                                        (props.route?.params?.isSdk !== true) &&
                                            <View style={[Styles.rowCenter, Styles.marginBottom24]}>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}>
                                                    Didn't get the OTP?{'  '}
                                                </Text>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    disabled={second != 0}
                                                    onPress={() => _handleResendOtp()} >
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlue]}>
                                                        Resend{' '}{second > 0 ? <Text style={[Styles.colorMountainMist]}>in {second} {(second > 1) ? 'seconds' : 'second'}</Text> : ''}
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                    }

                                    <PrimaryButton label={"Continue"}
                                        loading={apiLoading}
                                        isDisabled={!agreeTerms}
                                        btnStyle={[!agreeTerms && [Styles.opacity50]]}
                                        onPress={() => _handleConfirm()} />
                                </View>
                            </View>

                            {/* footer banner */}
                            <View style={[Styles.marginTop30, Styles.marginBottom32, Styles.marginHorizontal16]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => setAgreeTerms(!agreeTerms)}
                                    style={[Styles.row, Styles.alignItemsFlexStart]}>
                                    <View style={[{ width: CONSTANTS.Width24 }, Styles.marginRight8]}>
                                        <Icon name={agreeTerms == true ? 'box-check' : 'box-uncheck'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.BLUE} />
                                    </View>
                                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, Styles.flexOne, { color: '#212121CC' }]}>
                                        I agree to the Index Funds Sahi Hai <Text style={[Styles.colorBlue, Styles.underLine]} onPress={() => _handleTermsConditions()}>terms and conditions.</Text> Also I assure that I will read KIM & SID of funds before investments.
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </ImageBackground>
                </LinearGradient>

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
