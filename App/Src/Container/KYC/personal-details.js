

/*
    File: personal-details.js
    Description:  personal details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader } from '../../../Navigator/Tab';
import { Statusbar } from '../../Components/Banner';
import { SectionTitle, CustomTextInput, DatePicker, RadioGroup, FileSelector } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { NavigationContainer } from '@react-navigation/native';


// gender data

// radio button data
const GENDER_DATA = [
    {
        id: 1,
        label: 'Male'
    },
    {
        id: 2,
        label: 'Female'
    },
    {
        id: 3,
        label: 'Other'
    }
];
const MARITAL_STATUS_DATA = [
    {
        id: 1,
        label: 'Male'
    },
    {
        id: 2,
        label: 'Female'
    },
];

const NATIONALITY_DATA = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];

const TAX_PAYING_DATA = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];

export default function PersonalDetails(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variable
    const emailRef = useRef();
    const otpRef = useRef();
    const nameRef = useRef();

    // useState variable
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [resend, setResend] = useState(null);
    const [date, setDate] = useState('');
    const [gender, setGender] = useState(1);
    const [maritalStatus, setMaritalStatus] = useState(1);
    const [taxPayingStatus, setTaxPayingStatus] = useState(1);
    const [nationalityStatus, setNationalityStatus] = useState(1);

    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
    }, []);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        } else {
            setResend('');
        }
    }, [second]);


    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // const handle pan
    const _handleContinue = () => {
        const is_valid = validateFields();
        navigation.navigate('addressDetail')
    }

    // validating all the fields
    const validateFields = () => {

        if (name.length == 0) {
            setNameError('Name is required');
            nameRef.current.focus();
            return false;
        }
        if (/^[a-zA-Z .]+$/.test(name) == false) {
            setNameError('Enter a valid name')
            nameRef.current.focus();
            return false;
        }
        if (dateOfBirth.length == 0) {
            setDateOfBirthError('Date of birth is required');
            return false;
        }
        if (genderId == null) {
            setGenderIdError('Gender is required');
            return false;
        }
        if (minorStatus == true) {
            setDateOfBirthError('Age must be minimum of 18 years');
            return false;
        }
        if (email.length == 0) {
            setEmailError('Email is required');
            emailRef.current.focus();
            return false;
        }
        if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setEmailError('Invalid email');
            emailRef.current.focus();
            return false;
        }
        return true;
    };

    // handle send otp
    function _handleSendOtp() {
        _handleResendOtp();
    }

    // handle resend otp
    function _handleResendOtp() {
        setResend('RESEND');
        setSecond(30);
        console.log('handle resend otp');
    }

    // handle date
    function _handleDate(date) {
        setDate(date.string);
        console.log("handle date ::=>", date);
    }

    // handle selected item 
    function _handleSelectItem(data, type) {
        console.log('type ::=>', type);
        if (type == 1) {
            setGender(data);
        } else if (type == 2) {
            setMaritalStatus(data);
        } else if (type == 3) {
            setTaxPayingStatus(data);
        } else {
            setNationalityStatus(data);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* custom header */}
                    <CustomHeader type={1}
                        label={"Account setup"} />

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Personal details'} />

                        {/* email input */}
                        <View style={[Styles.paddingHorizontal16, Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingBottom16]}>
                            <CustomTextInput id={'email'}
                                label={'Email verification via OTP is required.'}
                                placeholder={'Eg: johndoe@gmail.com'}
                                value={email}
                                autoCapitalize=''
                                focusId={focusId}
                                editable={true}
                                inputRef={emailRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('email')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => emailRef.current.focus()}
                                returnKeyType={'next'}
                                keyboardType={'email-address'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={emailError}
                                maxLength={null}
                                validInput={false}
                                inputbutton={true}
                                onSendOtp={_handleSendOtp}
                                onChangeText={value => {
                                    setEmail(value);
                                }} />

                            {/* verify otp */}
                            <CustomTextInput id={'email'}
                                label={'OTP received on Email ID*'}
                                placeholder={'Eg:0000'}
                                value={otp}
                                autoCapitalize=''
                                focusId={focusId}
                                editable={true}
                                inputRef={otpRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('otp')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => otpRef.current.focus()}
                                returnKeyType={'next'}
                                keyboardType={'number-pad'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={otpError}
                                maxLength={4}
                                validInput={false}
                                onChangeText={value => {
                                    setOtp(value);
                                }} />

                            {/* resend otp */}
                            <View style={[Styles.row, Styles.spaceBetween]}>
                                {
                                    (second > 0) &&
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                        Time remaining {second}
                                    </Text>
                                }

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleResendOtp}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorGrey]}>
                                        Resend OTP
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                            <CustomTextInput id={'name'}
                                label={'Full name* (as per PAN)'}
                                placeholder={'John Honai'}
                                value={name}
                                autoCapitalize='word'
                                focusId={focusId}
                                editable={true}
                                inputRef={nameRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('name')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => nameRef.current.focus()}
                                returnKeyType={'next'}
                                keyboardType={'default'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={nameError}
                                maxLength={null}
                                validInput={false}
                                onChangeText={value => {
                                    name(value);
                                }} />

                            {/* date picker */}
                            <DatePicker label={'Date of birth* '}
                                value={date}
                                onConfirm={_handleDate} />
                        </View>

                        {/* gender */}
                        <RadioGroup
                            data={GENDER_DATA}
                            type={1}
                            label={"Your gender*"}
                            selectedItem={gender}
                            onSelectItem={_handleSelectItem} />

                        {/* marital status */}
                        <RadioGroup
                            data={MARITAL_STATUS_DATA}
                            type={2}
                            label={"Your marital status*"}
                            selectedItem={maritalStatus}
                            onSelectItem={_handleSelectItem} />

                        <View style={[Styles.marginTop24]}>
                            <SectionTitle title={'Nationality, Tax ans Source'} />
                        </View>

                        {/* nationality status */}
                        <RadioGroup
                            data={NATIONALITY_DATA}
                            type={3}
                            label={"Are you an Indian citizen?"}
                            selectedItem={taxPayingStatus}
                            onSelectItem={_handleSelectItem} />

                        {/* tax paying  status */}
                        <RadioGroup
                            data={TAX_PAYING_DATA}
                            type={4}
                            label={"Are you a tax-paying resident in any other country?"}
                            selectedItem={nationalityStatus}
                            onSelectItem={_handleSelectItem} />

                        <FileSelector
                            label={"Are you a tax-paying resident in any other country?"}
                            error={"error"} />
                    </View>
                </ScrollView>

                {/* get otp button */}
                <View style={[Styles.marginBottom24]}>
                    <PrimaryButton label={"Save & continue"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handleContinue} />
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}