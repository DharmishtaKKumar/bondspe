
/* 
    File: configure.js
    Description: configure use pin page
    Author URI : https://evoqueinnovativelab.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect, useContext } from 'react';
import { SafeAreaView, KeyboardAvoidingView, ScrollView, View, Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles, CONSTANTS } from '../../../Theme';
import { AuthBanner } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';

export default function ConfigurePin(props) {


    // navigation variable
    const navigation = useNavigation();


    // context variable
    const { signIn } = useContext(AuthContext);

    // useState variables

    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [pinError, setPinError] = useState('');
    const [confirmPinError, setConfirmPinError] = useState('');
    const [focusConfirmPin, setFocusConfirmPin] = useState(false);
    const [status, setStatus] = useState(props.route.params.signup);


    useEffect(() => {
        setPinError('');
    }, [pin])

    useEffect(() => {
        if (confirmPin.length > 3) {
            _handleConfirm();
        }
        setPinError('');
    }, [confirmPin])

    // sample handle button function 

    function _handleConfirm() {
        Keyboard.dismiss();
        let valid = _validateFields();
        if (valid) {
            setApiLoading(true);
            setTimeout(() => {
                console.log('sign up status ::=>', status);
                if (status == true) {
                    signIn();
                } else {
                    navigation.navigate('unlock');
                }

                setApiLoading(false);
            }, 1000)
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
        }
        return true;
    }

    // handle update OTP
    const _handleNewPin = (status, data) => {
        if (status) {
            console.log('new pin data ::=>', data);
            setPin(data);
            setFocusConfirmPin(true);
        }
        setPinError('');
    }

    // handle confirm pin error
    const _handleConfirmPin = (status, data) => {
        if (status) {
            console.log('confirm pin data ::=>', data);
            setConfirmPin(data);
            setFocusConfirmPin(false);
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

    }
    return (
        <SafeAreaView Styles={[Styles.flexOne]} forceInset={CONSTANTS.forceInset}>
            <KeyboardAvoidingView behavior={Platform.OS == "ios" ? "padding" : null}
                enabled={true}>

                <ScrollView showsVerticalScrollIndicator={false}
                    bounces={false}
                    keyboardShouldPersistTaps={'always'}
                    style={[Styles.fullHeight]}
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
                        <OTPInput onChangeOTP={_handleNewPin}
                            label={"Set your pin*"}
                            error={pinError} />
                    </View>

                    {/* configure pin input */}
                    <OTPInput onChangeOTP={_handleConfirmPin}
                        label={"Re-enter your pin*"}
                        onFocus={focusConfirmPin}
                        error={confirmPinError} />

                    {/* Continue button */}
                    <View style={[Styles.marginTop70]}>
                        <PrimaryButton label={"Continue"}
                            loading={apiLoading}
                            onPress={() => _handleConfirm()} />
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}
