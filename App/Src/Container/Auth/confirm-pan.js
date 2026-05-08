/* File : confirm-pan.js
 * Description : pan confirmation screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { PrimaryButton } from '../../Components/Button';
import { CustomInputV2, DatePicker, PhoneInput, RadioGroup } from '../../Components/FormElement';
import { Service } from '../../../Service';
import { _getSignupProgress } from '../../../Helper';
import { NRIWarningModal } from '../../Components/Modal';
import { Store } from '../../../Store';
import { useSelector } from 'react-redux';

const NRI_OPTIONS = [
    { id: 1, label: 'Yes' },
    { id: 2, label: 'No' },
];

export default function ConfirmPAN(props) {

    // navigation variables
    const navigation = useNavigation();
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const USER_DATA = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);

    // reference variables
    const panRef = useRef();
    const nameRef = useRef();
    const phoneRef = useRef();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [pan, setPan] = useState('');
    const [validPan, setValidPan] = useState(false);
    const [panError, setPanError] = useState('');
    const [name, setName] = useState('');
    const [validName, setValidName] = useState(false);
    const [namerError, setNameError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [maxDate, setMaxDate] = useState(null);
    const [nriOption, setNriOption] = useState(2);
    const [phone, setPhone] = useState(USER_DATA?.phone?.number ?? '');
    const [phoneError, setPhoneError] = useState('');
    const [countryCode, setCountryCode] = useState(USER_DATA?.phone?.country_code ?? '+91');
    const [nriModal, setNriModal] = useState(false);

    useEffect(() => {
        // 18 years ago = max date for DOB
        let today = new Date();
        let max = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
        setMaxDate(max);

        if (SIGNUP_PROGRESS_DATA?.kyc_data?.status === 'KYC_REJECTED') {
            setPan(SIGNUP_PROGRESS_DATA?.kyc_data?.pan ?? '');
            setName(SIGNUP_PROGRESS_DATA?.kyc_data?.name ?? '');
        }
    }, [])

    useEffect(() => {
        setDateOfBirthError('');
    }, [dateOfBirth]);

    useEffect(() => {
        setPhoneError('');
    }, [phone, countryCode]);

    useEffect(() => {
        setPanError('');
        let pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
        setValidPan(pan_regex.test(pan));
    }, [pan]);

    useEffect(() => {
        setNameError('');
        setValidName(name.length > 3);
    }, [name]);

    //handle close modal
    function _handleCloseModal() {
        navigation.popToTop()
        setNriModal(false);
    }

    //handle the primary button
    function _handleButton() {
        navigation.popToTop()
        setNriModal(false);
    }

    // handle date of birth selection
    function _handleDate(date) {
        setDateOfBirth(date.string);
    }

    // handle NRI option selection
    function _handleNriSelect(id) {
        setNriOption(id);
    }

    // handle country code selection
    function _handleCountryCode(code) {
        setCountryCode(code);
        setPhone('');
    }

    // fields validation
    const _validateFields = () => {
        let status = true;
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        if (pan.length == 0) {
            setPanError('Provide your PAN card number to continue');
            panRef.current.focus();
            status = false;
        }
        if (pan.length != 10) {
            setPanError('Please provide a valid PAN number');
            panRef.current.focus();
            status = false;
        }
        if (!pan_regex.test(pan)) {
            setPanError('Please provide a valid PAN number');
            panRef.current.focus();
            status = false;
        }
        if (name.length == 0) {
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
        if (dateOfBirth.length == 0) {
            setDateOfBirthError('Please select your date of birth');
            status = false;
        }
        if (phone.length == 0) {
            setPhoneError('Please enter your phone number');
            if (phoneRef.current) {
                phoneRef.current.focus();
            }
            status = false;
        } else if (countryCode == '+91' && phone.length != 10) {
            setPhoneError('Please enter a valid phone number');
            if (phoneRef.current) {
                phoneRef.current.focus();
            }
            status = false;
        }
        return status;
    }

    // API - checking KYC status
    const _confirmPAN = async () => {
        let is_valid = _validateFields();
        if (is_valid) {
            let api = 'kyc/check-kyc-status';
            let get = false;
            let params = {
                pan: pan,
                name: name,
                dob: dateOfBirth,
                is_nri: nriOption == 1,
                mobile: phone,
                country_code: countryCode,
            }

            try {
                Keyboard.dismiss();
                setApiLoading(true);
                let response = await Service(get, api, params, undefined, 'v3');
                console.log(api, 'response |', response, params);

                if (response.status_code == 200) {
                    let is_nri = Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri;
                    if (response.data?.is_kyc_compliant == false && is_nri == true) {
                        setNriModal(true);
                    } else {
                        navigation.replace('authPersonalDetails');
                    }
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
                setApiLoading(false);
            } catch (error) {
                console.log(api, 'catch error |', error)
            }
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                {/* custom header */}
                <CustomHeader type={1}
                    isV2={true}
                    label={"Account setup"} />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                    {/* pan */}
                    <CustomInputV2 id={'pan'}
                        label={`10 Digit PAN*`}
                        placeholder={'IHRPK2866H'}
                        value={pan}
                        autoCapitalize='character'
                        focusId={focusId}
                        editable={true}
                        inputRef={panRef}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        validInput={validPan}
                        returnKeyType={'next'}
                        keyboardType={'default'}
                        secureTextEntry={false}
                        autoCompleteType={'off'}
                        selectionColor={COLORS.GREY}
                        error={panError}
                        maxLength={10}
                        onFocus={() => setFocusId('pan')}
                        onEndEditing={() => setFocusId('')}
                        onSubmitEditing={() => { nameRef.current?.focus() }}
                        onChangeText={value => {
                            setPan(value?.toUpperCase());
                        }} />

                    {/* name */}
                    <CustomInputV2 id={'name'}
                        label={`Name as per PAN*`}
                        placeholder={'JOHN DOE'}
                        value={name}
                        autoCapitalize='words'
                        focusId={focusId}
                        editable={true}
                        inputRef={nameRef}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        // validInput={validName}
                        returnKeyType={'done'}
                        keyboardType={'default'}
                        secureTextEntry={false}
                        autoCompleteType={'off'}
                        selectionColor={COLORS.GREY}
                        error={namerError}
                        maxLength={null}
                        onFocus={() => setFocusId('name')}
                        onEndEditing={() => setFocusId('')}
                        onSubmitEditing={() => { nameRef.current?.blur() }}
                        onChangeText={value => {
                            setName(value);
                        }} />

                    {/* date of birth */}
                    <DatePicker label={'Date of birth*'}
                        isV2={true}
                        maxDate={maxDate}
                        value={dateOfBirth}
                        error={dateOfBirthError}
                        onConfirm={_handleDate} />

                    {/* phone */}
                    <PhoneInput id={'phone'}
                        isV2={true}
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
                        onFocus={() => setFocusId('phone')}
                        onBlur={() => setFocusId('')}
                        onChangeCountryCode={_handleCountryCode}
                        onChangeText={(value) => setPhone(value)} />

                    {/* NRI option */}
                    <RadioGroup data={NRI_OPTIONS}
                        type={2}
                        wrapperStyle={{ paddingHorizontal: 0 }}
                        label={'Are you a NRI investor?*'}
                        addMargin={true}
                        selectedItem={nriOption}
                        onSelectItem={_handleNriSelect} />
                </ScrollView>

                {/* get started button */}
                <View style={[Styles.padding16]}>
                    <PrimaryButton label={"Confirm PAN"}
                        loading={apiLoading}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _confirmPAN()} />
                </View>

                {
                    (nriModal == true) &&
                    <NRIWarningModal show={nriModal}
                        onClose={() => _handleCloseModal()}
                        onPress={_handleButton} />
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}