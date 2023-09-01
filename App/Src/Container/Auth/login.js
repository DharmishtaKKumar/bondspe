
/* File : login.js
 * Description : login screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual import
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import SplashScreen from 'react-native-splash-screen';



export default function Login() {

    // useRef and navigation  varibles
    const phoneRef = useRef();
    const navigation = useNavigation();


    // useState variables
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);




    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
    }, []);

    useEffect(() => {
        if (phone.length > 10) {
            _handleGetOtp();
        }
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
        setApiLoading(true);
        if (valid == true) {
            Keyboard.dismiss();
            setTimeout(() => {
                navigation.navigate('verifyotp', { type: 1 });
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

    // handle navigation 
    function _handleNavigation() {
        navigation.navigate('signup', { login: true });
    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={Styles.flexGrowOne}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* status bar */}
                    <Statusbar />

                    {/* auth banner */}
                    <AuthBanner
                        imageurl={require("../../../Assets/images/authbg1.png")}
                        title={"Welcome"}
                        subtitle={`Login  using your registered phone number and start your wealth creation.`} />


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


                    {/* get otp button */}
                    <View style={[Styles.marginTop59]}>
                        <PrimaryButton label={"Get OTP"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleGetOtp()} />
                    </View>

                    {/* Registration option */}
                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            New to Index fund ?
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleNavigation}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                Register
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}