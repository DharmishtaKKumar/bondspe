
/* File : forgot-pin.js
 * Description : forgot pin screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual import
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';


export default function ForgotPin() {

    // useRef variables
    const phoneRef = useRef();
    const navigation = useNavigation();


    // useState variables
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    // clear phone error and handle get otp
    useEffect(() => {
        if (phone.length >= 10) {
            _handleGetOtp();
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

    // handle otp
    const _handleGetOtp = () => {
        let valid = _validate();
        if (valid == true) {
            setApiLoading(true);
            Keyboard.dismiss();
            setTimeout(() => {
                navigation.push('verifyotp', { type: 3 });
                setApiLoading(false);
            }, 1000)
        }
    }
    // validate 
    function _validate() {
        if (!phone) {
            phoneRef.current.focus();
            setPhoneError('Phone number can not be empty.');
            return false;
        } else if (phone.length != 10) {
            phoneRef.current.focus();
            setPhoneError('Phone number can only be ten digits.');
            return false;
        }
        return true;
    }

    // handle registration navigation 
    function _handleRegistration() {
        navigation.navigate('signup', { login: true });
    }

    // handle go back navigation 
    function _handleNavigation() {
        navigation.goBack();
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
                    <View>
                        {/* auth banner */}
                        <AuthBanner
                            backButton={true}
                            imageurl={require("../../../Assets/images/authbanner1.png")}
                            title={"Forgot pin"}
                            subtitle={`Login using your registered phone number and start your wealth creation.`}
                            onPress={_handleNavigation} />


                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                            {/* mobile number input */}
                            <PhoneInput
                                id={'phone'}
                                label={'Mobile number*'}
                                placeholder={'9876543210'}
                                value={phone}
                                focusId={focusId}
                                editable={true}
                                inputRef={phoneRef}
                                returnKeyType={'done'}
                                keyboardType={'number-pad'}
                                onFocus={() => _onFocusAnimation('phone')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => _handleGetOtp()}
                                multiline={false}
                                maxLength={10}
                                numberOfLines={1}
                                onChangeText={text => {
                                    setPhone(text);
                                }}
                                error={phoneError}
                                selectionColor={COLORS.GREY}
                            />
                        </View>
                    </View>
                </ScrollView>


                <View style={[Styles.marginBottom24,Styles.paddingHorizontal16]}>
                    {/* get otp button */}
                    <PrimaryButton label={"Get OTP"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={() => _handleGetOtp()} />

                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            New to Index fund ?
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleRegistration}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                Register
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}