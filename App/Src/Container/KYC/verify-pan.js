
/*
    File: verify-pan.js
    Description:  verify pan screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native,react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from '../../Components/Banner';
import { CustomTextInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Service } from '../../../Service';
import { _getSignupProgress } from '../../../Helper';


export default function VerifyPan(props) {

    const CUSTOMER_NAME = useSelector((state) => state.Reducer.USER_DATA?.name != undefined ? state.Reducer.USER_DATA?.name : null);

    // navigation and useRef variable
    const navigation = useNavigation();
    const panRef = useRef();
    const nameRef = useRef();

    // useState variable
    const [panNumber, setPanNumber] = useState(props.route.params?.panNum ? props.route.params?.panNum : '');
    const [panNumberError, setPanNumberError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [validInput, setValidInput] = useState(false);
    const [name, setName] = useState(CUSTOMER_NAME ? CUSTOMER_NAME : '');
    const [nameError, setNameError] = useState('');


    // clear error message
    useEffect(() => {
        setPanNumberError('');
        setValidInput(false);
    }, [panNumber]);

    useEffect(() => {
        setNameError('');
    }, [name]);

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
        let status = true;
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        if (panNumber.length == 0) {
            setPanNumberError('Provide your PAN card number to continue');
            panRef.current.focus();
            status = false;
        }
        if (panNumber.length != 10) {
            setPanNumberError('Please provide a valid PAN number');
            panRef.current.focus();
            status = false;
        }
        if (!pan_regex.test(panNumber)) {
            setPanNumberError('Please provide a valid PAN number');
            panRef.current.focus();
            status = false;
        }
        if (name.trim().length == 0) {
            setNameError('Name is required');
            if (nameRef.current) {
                nameRef.current.focus();
            }
            status = false;
        }
        if (/^[a-zA-Z .]+$/.test(name) == false) {
            setNameError('Enter a valid name');
            if (nameRef.current) {
                nameRef.current.focus();
            }
            status = false;
        }
        return status;
    };

    // API - check  kyc status 
    async function _checkKycStatus() {
        let is_get = false;
        let api = 'kyc/check-kyc-status';
        let params = {
            "pan": panNumber,
            "name": name
        };
        try {
            let response = await Service(is_get, api, params);
            console.log('pan verify ', JSON.stringify(response), params);
            if (response.status_code == 200) {
                setValidInput(true);
                setPanNumberError('Your PAN is valid');
                let update_signup_progress = await _getSignupProgress();

                let emailVerified = update_signup_progress.data.kyc_data.is_email_verified;
                if (emailVerified == true) {
                    navigation.navigate('personalDetails', { status: response.data.is_kyc_compliant });
                } else {
                    navigation.replace('kycSummary', {
                        status: response.data.is_kyc_compliant,
                        panNum: response.data.pan
                    });
                }

            } else if (response.status_code == 400) {
                Toast.show({ type: 'failure', text1: response.message });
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
                            onSubmitEditing={() => nameRef.current.focus()}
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

                        <CustomTextInput id={'name'}
                            label={'Name on PAN'}
                            placeholder={'John Doe'}
                            value={name}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={nameRef}
                            placeholderTextColor={COLORS.LAVENDER_GREY}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={nameError}
                            maxLength={null}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => { !isKycComplaint && fatherNameRef.current.focus() }}
                            onChangeText={value => {
                                setName(value);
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
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}