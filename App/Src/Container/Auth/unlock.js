
/* 
    File: unlock.js
    Description: unlock use pin page
    Author URI : https://evoqueinnovativelab.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect, useContext } from 'react';
import { Text, TouchableOpacity, View, KeyboardAvoidingView, ScrollView, Keyboard, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles, CONSTANTS } from '../../../Theme';
import { AuthBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';
import EncryptedStorage from 'react-native-encrypted-storage';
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
    const [pinError, setPinError] = useState('');
    const [status, setStatus] = useState(props.route.params?.login);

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

    // sample handle button function 

    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid) {
            setApiLoading(true);
            setTimeout(() => {
                signIn();
                setApiLoading(false);
                _handleToken();
            }, 1000)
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
                    <View style={[]}>
                        {/* auth banner */}
                        <AuthBanner
                            backButton={(status) ? true : false}
                            imageurl={require("../../../Assets/images/authbg3.png")}
                            title={"Glad to have you back!"}
                            subtitle={`Enter your secret pin to continue ${"\n"}You almost there`}
                            onPress={_handleNavigation} />

                        {/* new pin input */}

                        <View style={[Styles.marginTop16]}>
                            <OTPInput onChangeOTP={_handleNewPin}
                                label={"Enter your pin*"}
                                error={pinError}
                            />
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.marginBottom24]}>
                    {/* Continue button */}
                    <View style={[Styles.paddingHorizontal16, (pin.length != 4) && Styles.opacity64]}>
                        <PrimaryButton label={"Continue"}
                            loading={apiLoading}
                            isDisabled={pin.length != 4}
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
