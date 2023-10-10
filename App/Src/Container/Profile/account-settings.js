

/* File : account-settings.js
 * Description :  account-settings screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { useEffect, useState } from "react";
import { View, Text, SafeAreaView,  ScrollView, KeyboardAvoidingView, Keyboard } from "react-native";



//manual imports
import { Styles,CONSTANTS } from "../../../Theme";
import { CustomHeader} from "../../Components/Header";
import { SectionTitle, OTPInput, Switch } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/Banner";


export default function AccountSettings() {

    // useState variables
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


    useEffect(() =>{
        setTimeout(() => {
            Keyboard.dismiss();
            // console.log('gg');
        }, 600);
    },[])

    // handle update OTP
    const _handleOldPin = (status, data) => {
        if (status) {
            setOldPin(data);
            setFocusNewPin(true);
        }
        setOldPinError('');
    }

    const _handleNewPin = (status, data) => {
        if (status) {
            // console.log('new pin data ::=>', data);
            setNewPin(data);
            setFocusNewPin(false);
            setFocusConfirmPin(true);
        }
        setNewPinError('');
    }

    const _handleConfirmPin = (status, data) => {
        if (status) {
            // console.log('new pin data ::=>', data);
            setConfirmPin(data);
            setFocusConfirmPin(true);
        }
        setConfirmPinError('');
    }

    // handle update pin 
    const _handleUpdatPin = () => {
        Keyboard.dismiss();
        let valid = _handleValidation();
        if (valid) {
        }
    }

    // validation function
    function _handleValidation() {
        if (oldPin.length != 4) {
            setOldPinError('Invalid old  pin');
            return false;
        } else if (newPin.length != 4) {
            setNewPinError('Invalid new pin');
            return false;
        } else if (newPin.length == confirmPin.length) {
            setNewPinError('new pin and confirm pin not matching');
            return false;
        } else if (confirmPin.length != 4) {
            setConfirmPinError('Invalid confirm pin');
            return false;
        }
        return true;
    }

    // handle switch change
    function _handleChange(type) {
        if (type == 1) {
            setBiometric(!biometric);
        } else {
            setNotification(!notification);
        }

    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account settings"} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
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
                            <OTPInput onChangeOTP={_handleOldPin}
                                label={"Enter your old PIN*"}
                                onFocus={null}
                                error={oldPinError} />

                            {/* new pin input */}
                            <OTPInput onChangeOTP={_handleNewPin}
                                label={"Set new 4 digit PIN*"}
                                onFocus={focusNewPin}
                                error={newPinError} />

                            {/* confirm pin input */}
                            <OTPInput onChangeOTP={_handleConfirmPin}
                                label={"Confirm your 4 digit PIN*"}
                                onFocus={focusConfirmPin}
                                error={confirmPinError} />

                            {/* update pin Button */}
                            <View style={[Styles.paddingHorizontal16]}>
                                {/* Continue button */}
                                <PrimaryButton label={"Update PIN"}
                                    onPress={_handleUpdatPin} />
                            </View>
                        </View>

                        {/* screen lock */}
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