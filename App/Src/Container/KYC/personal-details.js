

/*
    File: personal-details.js
    Description:  personal details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, Fragment } from 'react';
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
import { KYCStepProgressCard } from '../../Components/Cards';


// gender data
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
        label: 'Married'
    },
    {
        id: 2,
        label: 'Single'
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
    const incomeRef = useRef();

    // useState variable
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');


    const [focusId, setFocusId] = useState('');

    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [resend, setResend] = useState(null);

    const [gender, setGender] = useState(1);
    const [maritalStatus, setMaritalStatus] = useState(1);
    const [taxPayingStatus, setTaxPayingStatus] = useState(1);
    const [nationalityStatus, setNationalityStatus] = useState(1);
    const [income, setIncome] = useState('');
    const [incomeError, setIncomeError] = useState('');

    const [pan, setPan] = useState([]);
    const [panError, setPanError] = useState('');
    const [userImage, setUserImage] = useState([]);
    const [photoError, setPhotoError] = useState('');
    const [signature, setSignature] = useState([]);
    const [signatureError, setSignatureError] = useState('');
    const [addressProof, setAddressProof] = useState([]);
    const [addressError, setAddressError] = useState('');
    const [term, setTerm] = useState(false);
    const [validEmail, setValidEmail] = useState(false);


    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
    }, []);

    // clear email error
    useEffect(() => {
        if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setValidEmail(true);
        } else {
            setValidEmail(false);
        }
        setEmailError('');
    }, [email]);

    // clear otp error
    useEffect(() => {
        setOtpError('');
    }, [otp]);

    // clear name error
    useEffect(() => {
        setNameError('');
    }, [name]);

    // clear date of birth error
    useEffect(() => {
        setDateOfBirthError('');
    }, [dateOfBirth]);

    // clear income error
    useEffect(() => {
        setIncomeError('');
    }, [income]);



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
        if (is_valid) {
            navigation.navigate('addressDetail');
        }

    }

    // validating all the fields
    const validateFields = () => {
        if (email.length == 0) {
            setEmailError('Email is required');
            emailRef.current.focus();
            return false;
        } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setEmailError('Invalid email');
            emailRef.current.focus();
            return false;
        } else if (otp.length == 0) {
            setOtpError('OTP is required');
        } else if (otp.length < 4) {
            setOtpError('Enter a valid OTP');
        } else if (name.length == 0) {
            setNameError('Name is required');
            nameRef.current.focus();
            return false;
        } else if (/^[a-zA-Z .]+$/.test(name) == false) {
            setNameError('Enter a valid name')
            nameRef.current.focus();
            return false;
        } else if (dateOfBirth.length == 0) {
            setDateOfBirthError('Date of birth is required');
            return false;
        } else if (income.length == 0) {
            setIncomeError('Income is required');
            return false;
        } else {
            return true;
        }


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
        setDateOfBirth(date.string);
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

    // handle file select
    function _handleFileSelect(data, type) {
        console.log('file data :;=>', data, type);
        if (type == 1) {
            setPan(data);
        } else if (type == 2) {
            setUserImage(data);
        } else if (type == 3) {
            setSignature(data);
        } else {
            setAddressProof(data);
        }
    }

    // handle term
    function _handleTerm() {
        setTerm(!term);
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
                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                        <KYCStepProgressCard totalStep={5}
                            currentStep={1} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Personal details'} />

                        {/* email input */}
                        <View style={[Styles.paddingHorizontal16, Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingBottom16]}>
                            <CustomTextInput id={'email'}
                                label={'Email verification via OTP is required.'}
                                placeholder={'johndoe@gmail.com'}
                                value={email}
                                autoCapitalize='none'
                                focusId={focusId}
                                editable={true}
                                inputRef={emailRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('email')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => otpRef.current.focus()}
                                returnKeyType={'next'}
                                keyboardType={'email-address'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={emailError}
                                maxLength={null}
                                validInput={false}
                                inputbutton={true}
                                disableButton={validEmail}
                                onSendOtp={_handleSendOtp}
                                onChangeText={value => {
                                    setEmail(value);
                                }} />

                            {/* verify otp */}
                            <CustomTextInput id={'email'}
                                label={'OTP received on Email ID*'}
                                placeholder={'0000'}
                                value={otp}
                                autoCapitalize='none'
                                focusId={focusId}
                                editable={true}
                                inputRef={otpRef}
                                placeholderTextColor={COLORS.LAVENDER_GREY}
                                onFocus={() => _onFocusAnimation('otp')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => nameRef.current.focus()}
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
                                    (second > 0) ?
                                        <Fragment>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                                Time remaining {second}
                                            </Text>
                                        </Fragment>
                                        :
                                        <View />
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
                                autoCapitalize='words'
                                focusId={focusId}
                                editable={true}
                                inputRef={nameRef}
                                placeholderTextColor={COLORS.LAVENDER_GREY}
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
                                    setName(value);
                                }} />

                            {/* date picker */}
                            <DatePicker label={'Date of birth* '}
                                value={dateOfBirth}
                                onConfirm={_handleDate}
                                error={dateOfBirthError} />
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

                        <View style={[Styles.marginTop8]}>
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

                        {/* income */}
                        <View style={[Styles.paddingHorizontal16,Styles.paddingTop16]}>
                            <CustomTextInput id={'income'}
                                label={'Annual income*'}
                                placeholder={'180000'}
                                value={income}
                                autoCapitalize='none'
                                focusId={focusId}
                                editable={true}
                                inputRef={incomeRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('income')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => nameRef.current.focus()}
                                returnKeyType={'next'}
                                keyboardType={'number-pad'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={incomeError}
                                maxLength={null}
                                validInput={false}
                                onChangeText={value => {
                                    setIncome(value);
                                }} />
                        </View>
                        {/* upload pandcard */}
                        <FileSelector
                            label={"Upload PAN card image*(max. 5mb)"}
                            data={pan}
                            type={1}
                            error={panError}
                            docType={'image'}
                            onSelect={_handleFileSelect} />

                        {/* uplaod photo */}
                        <FileSelector
                            label={"Upload your photo*(max. 5mb)"}
                            data={userImage}
                            type={2}
                            error={photoError}
                            docType={'image'}
                            onSelect={_handleFileSelect} />

                        {/* upload signature */}
                        <FileSelector
                            label={"Upload your signature*(max. 5mb)"}
                            data={signature}
                            type={3}
                            error={signatureError}
                            docType={'image'}
                            onSelect={_handleFileSelect} />

                        {/* upload doc */}
                        <FileSelector
                            label={'Upload front side*(max. 5mb) '}
                            data={addressProof}
                            type={4}
                            error={addressError}
                            docType={'pdf'}
                            onSelect={_handleFileSelect}
                        />

                        <View style={[Styles.row, Styles.marginHorizontal16, Styles.marginBottom48, Styles.marginTop16]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleTerm}>

                                <Icon name={(term) ? 'box-check' : 'box-uncheck'}
                                    size={CONSTANTS.Width24}
                                    color={(term) ? COLORS.BLUE : COLORS.LIVER} />
                            </TouchableOpacity>

                            <View style={[Styles.paddingLeft8]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.width290]}>
                                    I agree to the Index Funds Sahi Hai{' '}
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.underLine]}
                                        onPress={null}>
                                        terms and conditions.
                                    </Text>
                                    {' '}Also, I assure that I will read KIM & SID of funds before investments.
                                </Text>
                            </View>

                        </View>

                    </View>
                    {/* get otp button */}
                    <View style={[Styles.marginBottom24, Styles.marginHorizontal16]}>
                        <PrimaryButton label={"Save & continue"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={_handleContinue} />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}