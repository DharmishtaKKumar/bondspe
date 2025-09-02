/* File : forgot-pin.js
 * Description : forgot pin screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : @react-navigation/native, react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Keyboard, Platform, TouchableOpacity, Text } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { Service } from '../../../Service';
import { AuthBanner, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';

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

export default function ForgotPin(props) {

    // useRef variables
    const phoneRef = useRef();
    const emailRef = useRef();
    const navigation = useNavigation();

    // useState variables
    const [tabSelected, setTabSelected] = useState(0);
    const [countryCode, setCountryCode] = useState('+91');
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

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
    }, [email])

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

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
    }

    // handle go back navigation 
    function _handleNavigation() {
        navigation.goBack();
    };

    // Function - handling country selection
    const _handleCountryCode = (code) => {
        setCountryCode(code);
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

    // API - handle otp
    const _handleGetOtp = async () => {
        let valid = _validate();

        if (valid == true) {
            Keyboard.dismiss();
            setApiLoading(true);
            // _requestResetOTP();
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
                    let params = { flow: 'RESET' };
                    if (tabSelected == 0) {
                        params.country_code = countryCode;
                        params.phone = phone;
                        params.email = '';
                    } else {
                        params.country_code = '';
                        params.phone = '';
                        params.email = email;
                    }
                    navigation.navigate('verifyotpreset', params);
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
                setApiLoading(false);
            } catch (error) {
                console.log(api, 'catch error |', error);
                setApiLoading(false);
            }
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
            edges= {['top', 'bottom']}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    {/* auth banner */}
                    <AuthBanner backButton={true}
                        imageurl={require("../../../Assets/images/authbanner1.png")}
                        title={"Forgot pin"}
                        subtitle={`Enter your Phone number or Email to reset PIN`}
                        onPress={_handleNavigation} />

                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16, Styles.flexOne]}>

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
                                    multiline={false}
                                    // maxLength={10}
                                    onFocus={() => _onFocusAnimation('phone')}
                                    onBlur={() => _onBlurAnimation()}
                                    onSubmitEditing={() => Keyboard.dismiss()}
                                    onChangeCountryCode={_handleCountryCode}
                                    onChangeText={text => setPhone(text)} />
                            ) : (

                                // email input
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
                                    onChangeText={text => setEmail(text)} />
                            )
                        }

                        {/* get otp button */}
                        <PrimaryButton label={"Continue"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleGetOtp()} />
                    </View>

                    {/* footer banner */}
                    <View style={[Styles.paddingHorizontal16, Styles.justifyFlexEnd]}>
                        <AuthFooterBanner />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}