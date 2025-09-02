/* File : account-settings.js
 * Description :  account-settings screen
 *  Author URI : https://evoqins.com
 * Integrations :react-native-toast-message,react-native-encrypted-storage, react-native-onesignal
 * Version : v1.1
*/

import React, { useEffect, useState, createRef } from "react";
import { View, Text, ScrollView, KeyboardAvoidingView, Keyboard, Platform } from "react-native";
import Toast from "react-native-toast-message";
import { SafeAreaView } from "react-native-safe-area-context";
import EncryptedStorage from 'react-native-encrypted-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import { OneSignal } from 'react-native-onesignal';

//manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { SectionTitle, OTPInput, Switch } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/Banner";

export default function AccountSettings() {

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [oldPin, setOldPin] = useState('');
    const [oldPinError, setOldPinError] = useState('');
    const [newPin, setNewPin] = useState('');
    const [newPinError, setNewPinError] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [confirmPinError, setConfirmPinError] = useState('');
    const [focusNewPin, setFocusNewPin] = useState(false);
    const [focusConfirmPin, setFocusConfirmPin] = useState(false);
    const [notification, setNotification] = useState(false);
    const [biometric, setBiometric] = useState(false);
    const [clearOldPin, setClearOldPinStatus] = useState(false);
    const [clearNewPin, setClearNewPinStatus] = useState(false);
    const [clearConfirmPin, setClearConfirmPinStatus] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [showBiometric, setShowBiometric] = useState(false);

    // initial check biometric status
    useEffect(() => {
        _getBiometricInfo()
        setTimeout(() => {
            Keyboard.dismiss();
        }, 600);
    }, []);

    // focus input
    // const _getFocusInput = (focused) => {
    //     console.log('focused ::=>', focused);

    //     if (focused == 'old') {
    //         oldPinRef.current.focus();
    //         newPinRef.current.blur();
    //         confirmPinRef.current.blur();
    //     } else if (focused == 'new') {
    //         oldPinRef.current.blur();
    //         confirmPinRef.current.blur();
    //         newPinRef.current.focus();
    //     } else if (focused == 'confirm') {
    //         newPinRef.current.blur();
    //         oldPinRef.current.blur();
    //         confirmPinRef.current.focus();
    //     }
    // }

    // handle update OTP
    const _handleOldPin = (status, data) => {
        setOldPinError('');
        if (status == true) {
            // setFocusId(focused);
            setOldPin(data);
            setFocusNewPin(true);
        } else {
            setOldPin('');
            setClearOldPinStatus(false);
        }

    }

    // handle new pin
    const _handleNewPin = (status, data) => {
        setNewPinError('');
        if (status == true) {
            // console.log('new pin data ::=>', data);
            setNewPin(data);
            setFocusNewPin(false);
            setFocusConfirmPin(true);
        } else {
            setNewPin('');
            setClearNewPinStatus(false);
        }
    }

    // handle confirm pin
    const _handleConfirmPin = (status, data) => {
        setConfirmPinError('');
        if (status == true) {
            // console.log('new pin data ::=>', data);
            setConfirmPin(data);
            // setFocusOldPin(true);
            setFocusConfirmPin(false);
        } else {
            setConfirmPin('');
            setClearConfirmPinStatus(false);
        }
    }

    // handle update pin 
    const _handleUpdatePin = () => {
        Keyboard.dismiss();
        let valid = _handleValidation();
        console.log('valid', valid);
        if (valid) {
            setApiLoading(true);
            _updatePin();
        }
    }

    // validation function
    function _handleValidation() {
        if (oldPin.length != 4) {
            setOldPinError('Please enter your old PIN for verification');
            return false;
        } else if (newPin.length != 4) {
            setNewPinError('Please set a new PIN for your account security');
            return false;
        } else if (confirmPin.length != 4) {
            setConfirmPinError('Please re-enter the new PIN for confirmation');
            return false;
        } else if (newPin != confirmPin) {
            setConfirmPinError('The confirmed pin does not match with new pin');
            return false;
        }
        return true;
    }

    // handle switch change
    async function _handleChange(type) {
        if (type == 1) {
            if (!biometric) {
                _authenticateBiometric();
            } else {
                await EncryptedStorage.removeItem('@SECURE_STRING');
                setBiometric(false);
            };
        } else {

            if (notification == true) {
                OneSignal.User.pushSubscription.optOut();
                setNotification(false);
            } else {
                OneSignal.User.pushSubscription.optIn();
                setNotification(true);
            }
        }
    };

    // getting biometric info
    async function _getBiometricInfo() {
        let is_auth_enrolled = await LocalAuthentication.isEnrolledAsync();
        let permission = await OneSignal.User.pushSubscription.getOptedInAsync();
        setNotification(permission);

        if (is_auth_enrolled == true) {
            setShowBiometric(true);
            _checkBiometricStatus();
        } else {
            setShowBiometric(false);
        }
    }

    // check biometric status
    async function _checkBiometricStatus() {
        let secure_string = await EncryptedStorage.getItem('@SECURE_STRING');
        if (secure_string != null) {
            setBiometric(true);
        } else {
            setBiometric(false);
        }
    }

    // API - Set pin 
    async function _updatePin() {
        setApiLoading(true);
        Keyboard.dismiss();
        let get = false;
        let api = 'profile/update-pin';
        let params = {
            current_pin: oldPin,
            new_pin: newPin
        };

        try {
            let response = await Service(get, api, params);
            // console.log('set-pin res ||', { params }, JSON.stringify(response));

            if (response.status_code == 200) {
                try {
                    Toast.show({ type: 'success', text1: 'Pin updated successfully!' });
                    // reset field
                    setClearOldPinStatus(true);
                    setClearNewPinStatus(true);
                    setClearConfirmPinStatus(true);

                } catch (err) {
                    console.log('Failed to set access token', err);
                }
                setApiLoading(false);
            } else {
                // show error toast
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // authenticating biometric
    const _authenticateBiometric = async () => {
        const LocalAuthenticationOptions = {
            promptMessage: 'Authentication Required',
            cancelLabel: 'Cancel',
            disableDeviceFallback: true
        }
        let authenticate = await LocalAuthentication.authenticateAsync(LocalAuthenticationOptions);
        console.log('authenticate |', authenticate);
        if (authenticate.success == true) {
            _biometricAuth();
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
                await EncryptedStorage.setItem('@SECURE_STRING', response.data.secure_string);
                setBiometric(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setBiometric(false);
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            edges= {['top', 'bottom']}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account settings"} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    style={[Styles.flexOne]}
                    overScrollMode={'never'}>

                    <View style={[Styles.marginTop4]}>
                        {/* section title */}
                        <SectionTitle title={'Change PIN'} />

                        <View style={[Styles.marginHorizontal16, Styles.borderRadius16, Styles.paddingVertical16, Styles.backgroundColorSmokeWhite]}>
                            {/* old pin input */}
                            <OTPInput
                                label={"Enter your old PIN*"}
                                isMultiple={true}
                                onFocus={false}
                                maxLength={4}
                                // id={'old'}
                                // focusId={focusOldPin}
                                // reference={oldPinRef}
                                error={oldPinError}
                                pinInvalid={clearOldPin}
                                onChangeOTP={_handleOldPin} />

                            {/* new pin input */}
                            <OTPInput
                                label={"Set new 4 digit PIN*"}
                                isMultiple={true}
                                maxLength={4}
                                // id={'new'}
                                // focusId={focusNewPin}
                                // reference={newPinRef}
                                error={newPinError}
                                pinInvalid={clearNewPin}
                                onFocus={focusNewPin}
                                onChangeOTP={_handleNewPin} />

                            {/* confirm pin input */}
                            <OTPInput
                                label={"Confirm your 4 digit PIN*"}
                                isMultiple={true}
                                maxLength={4}
                                // id={'confirm'}
                                // focusId={focusConfirmPin}
                                // reference={confirmPinRef}
                                error={confirmPinError}
                                pinInvalid={clearConfirmPin}
                                onFocus={focusConfirmPin}
                                onChangeOTP={_handleConfirmPin} />

                            {/* update pin Button */}
                            <View style={[Styles.paddingHorizontal16]}>
                                {/* Continue button */}
                                <PrimaryButton label={"Update PIN"}
                                    isDisabled={apiLoading}
                                    loading={apiLoading}
                                    onPress={_handleUpdatePin} />
                            </View>
                        </View>

                        {/* screen lock */}
                        {
                            (showBiometric) &&
                            <View style={[Styles.paddingTop16]}>
                                <SectionTitle title={'Screen lock'} />

                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginHorizontal16,
                                Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                                        Unlock with Biometric
                                    </Text>
                                    <Switch active={biometric} // true or false
                                        onChange={() => { _handleChange(1) }} />
                                </View>
                            </View>
                        }


                        {/* Push notification settings */}
                        <View style={[Styles.paddingTop16, Styles.paddingBottom16]}>
                            <SectionTitle title={'Push notification settings'} />

                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginHorizontal16,
                            Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack]}>
                                    Push notification
                                </Text>
                                <Switch active={notification} // true or false
                                    onChange={() => { _handleChange(2) }} />
                            </View>
                        </View>


                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>

    )
}