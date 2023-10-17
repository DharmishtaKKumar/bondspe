
/*
    File: verify-pan.js
    Description:  verify pan screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';


// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from '../../Components/Banner';
import { CustomTextInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Service } from '../../../Service';
import { Store } from '../../../Store';
import { ToastView } from "../../Components/Toast";
import { _getSignupProgress } from '../../../Helper';


export default function VerifyPan(props) {

    // navigation and useRef variable
    const navigation = useNavigation();
    const panRef = useRef();

    // useState variable
    const [panNumber, setPanNumber] = useState('');
    const [panNumberError, setPanNumberError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [validInput, setValidInput] = useState(false);
    const [currentSet, setCurrentStep] = useState(0);


    // get initial data
    useEffect(() => {
        _getGeneralData();
        _signupProgress();
    }, []);


    // clear error message
    useEffect(() => {
        setPanNumberError('');
        setValidInput(false);
    }, [panNumber]);

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // const handle pan
    const _handleVerifyPan = () => {
        const is_valid = validateFields();
        if (is_valid) {
            setApiLoading(true);
            _checkKycStatus();

        }
    }

    // validating all the fields
    const validateFields = () => {
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        if (panNumber.length == 0) {
            setPanNumberError('PAN card number is required');
            panRef.current.focus();
            return false;
        }
        if (panNumber.length != 10) {
            setPanNumberError('Enter a valid PAN number');
            panRef.current.focus();
            return false;
        }
        if (!pan_regex.test(panNumber)) {
            setPanNumberError('Enter a valid PAN number');
            panRef.current.focus();
            return false;
        }
        return true;
    };

    // get signup progress
    async function _signupProgress() {
        let update_signup_progress = await _getSignupProgress();
        let pan_number = update_signup_progress.data.kyc_data.pan
        setPanNumber((pan_number != null) ? pan_number : '');
        setCurrentStep(update_signup_progress.data.current_step);
    }
    


    // API - get general data
    async function _getGeneralData() {
        let is_get = true;
        let api = 'general/get';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                Store.dispatch({ type: 'GENERAL_KYC_INFO', data: response.data });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log('api error')
        }
    }


    // API - check  kyc status 
    async function _checkKycStatus() {
        let is_get = false;
        let api = 'kyc/check-kyc-status';
        let params = {
            "pan": panNumber
        };
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setValidInput(true);
                setPanNumberError('Your PAN is valid.');
                console.log('current set  ::=>', currentSet);
                if (currentSet > 0) {
                    navigation.navigate('personalDetails', { status: response.data.is_kyc_compliant });
                } else {
                    navigation.navigate('kycSummary', { status: response.data.is_kyc_compliant });
                }

            } else if (response.status_code == 400) {
                setPanNumberError(response.message);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            console.log('api error')

        }

    }


    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account setup"} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* pan input */}
                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop4]}>
                        <CustomTextInput id={'pan'}
                            label={'Enter your PAN number*'}
                            placeholder={'EHU890IK7'}
                            value={panNumber}
                            autoCapitalize='characters'
                            focusId={focusId}
                            editable={true}
                            inputRef={panRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('pan')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => panRef.current.focus()}
                            returnKeyType={'done'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={panNumberError}
                            maxLength={10}
                            validInput={validInput}
                            onChangeText={value => {
                                setPanNumber(value);
                            }} />
                    </View>

                </ScrollView>

                {/* get otp button */}
                <View style={[Styles.marginBottom24, Styles.paddingHorizontal16]}>
                    <PrimaryButton label={"Verify & continue"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handleVerifyPan} />
                </View>


                {/* toast view */}
                <ToastView />
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}