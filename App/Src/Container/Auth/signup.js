

/* File : signup.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Versions : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, KeyboardAvoidingView, Keyboard } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import DocumentPicker from 'react-native-document-picker';
import Config from "react-native-config";
import { useIsFocused, useNavigation } from "@react-navigation/native";

// manual import
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';


export default function Signup(props) {
    
    const isFocused= useIsFocused();

    // navigation variables
    const navigation = useNavigation();

    // useRef variables
    const nameRef = useRef();
    const phoneRef = useRef();

    // useState variables
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [loginFlow, setLoginFlow] = useState(props.route.params?.login);




    // hide splashScreen 
    useEffect(() => {
		const subscribe = navigation.addListener('focus', () => {
            SplashScreen.hide();
            Store.dispatch({ type: 'PROFILE', data: [{ name: "user1" }] });
			setTimeout(() => {
                nameRef.current.focus();
            }, 800);
		})
        
		return subscribe;
	}, [isFocused]);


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
        // console.log('focus id data ::=>', data);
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
                navigation.push('verifyotp', { type: 2 });
                setApiLoading(false);
            }, 1000)

        }
    }
    // validate 
    function _validate() {
        if (!name) {
            nameRef.current.focus();
            setNameError('Name can not be empty.');
            return false;
        }
        else if (!phone) {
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
        navigation.navigate('login');
    }

    // handle back navigation
    function _handleBackNavigation() {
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

                    {/* auth banner */}
                    <AuthBanner
                        backButton={(loginFlow) ? true : false}
                        imageurl={require("../../../Assets/images/authbanner1.png")}
                        title={"Welcome"}
                        subtitle={`Start your wealth creation journey by ${"\n"}creating your account.`}
                        onPress={_handleBackNavigation} />


                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                        <CustomTextInput id={'name'}
                            label={'Enter your name*'}
                            placeholder={'John Honai'}
                            value={name}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={nameRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={nameError}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => phoneRef.current.focus()}
                            onChangeText={text => {
                                setName(text);
                            }} />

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
                            multiline={false}
                            maxLength={10}
                            error={phoneError}
                            selectionColor={COLORS.GREY}
                            onFocus={() => _onFocusAnimation('phone')}
                            onEndEditing={() => _onBlurAnimation()}
                            // onSubmitEditing={_handleGetOtp}
                            onSubmitEditing={()=> Keyboard.dismiss()}
                            onChangeText={(value) => {
                                setPhone(value);
                            }}
                        />
                    </View>
                </ScrollView>


                <View style={[Styles.marginBottom24, Styles.paddingHorizontal16]}>
                    {/* get otp button */}
                    <PrimaryButton label={"Get OTP"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={() => _handleGetOtp()} />

                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            Already have an account ?
                        </Text>
                        <TouchableOpacity
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleNavigation}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                Login
                            </Text>
                        </TouchableOpacity>
                    </View>

                </View>


            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}