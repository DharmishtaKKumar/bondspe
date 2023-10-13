

/*
    File: personal-details.js
    Description:  personal details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, Fragment } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView, Linking, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from '../../Components/Banner';
import { SectionTitle, CustomTextInput, DatePicker, RadioGroup, FileSelector, Dropdown } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';
import { _formatToRupees } from '../../../Helper';
import { Service } from '../../../Service';
import { Store } from '../../../Store';

// nationality data
const NATIONALITY_DATA = [
    {
        id: 1,
        display_name: 'Yes'
    },
    {
        id: 2,
        display_name: 'No'
    },
];

// tax paying data
const TAX_PAYING_DATA = [
    {
        id: 1,
        display_name: 'Yes'
    },
    {
        id: 2,
        display_name: 'No'
    },
];

export default function PersonalDetails(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variable
    const emailRef = useRef();
    const otpRef = useRef();
    const nameRef = useRef('');
    const fatherNameRef = useRef('');
    const motherNameRef = useRef('');
    const occupationRef = useRef();
    const incomeSourceRef = useRef();
    const incomeRef = useRef('');
    const aadharNumberRef = useRef('');
    // useState variable
    const [is_kyc_complaint, set_kyc_complaint] = useState(props.route.params.status);
    const [userGeneralData, setUserGeneralData] = useState([]);
    const [signupProData, setSignupProData] = useState([]);

    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [resend, setResend] = useState(null);

    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [fatherNameError, setFatherNameError] = useState('');
    const [motherName, setMotherName] = useState('');
    const [motherNameError, setMotherNameError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [occupationId, setOccupationId] = useState('');
    const [occupationIdError, setOccupationIdError] = useState('');
    const [incomeSourceId, setIncomeSourceId] = useState('');
    const [incomeSourceIdError, setIncomeSourceIdError] = useState('');

    const [minorStatus, setMinorStatus] = useState(false);

    const [gender, setGender] = useState(29);
    const [maritalStatus, setMaritalStatus] = useState(30);
    const [taxPayingStatus, setTaxPayingStatus] = useState(1);
    const [nationalityStatus, setNationalityStatus] = useState(1);
    const [income, setIncome] = useState('');
    const [incomeAmount, setIncomAmout] = useState('');
    const [incomeError, setIncomeError] = useState('');

    const [pan, setPan] = useState([]);
    const [panError, setPanError] = useState('');
    const [userImage, setUserImage] = useState([]);
    const [userImageError, setUserImageError] = useState('');
    const [signature, setSignature] = useState([]);
    const [signatureError, setSignatureError] = useState('');
    const [term, setTerm] = useState(false);
    const [termError, setTermError] = useState(false);
    const [validEmail, setValidEmail] = useState(false);
    const [otpPressed, setOtpPressed] = useState(false);


    const [aadharNumber, setAadharNumber] = useState('');
    const [aadharNumberError, setAadharNumberError] = useState('');


    // initial get user general data
    useEffect(() => {
        // _getSignupProgress();
        let general_info = Store.getState().Reducer.USER_KYC_DATA;
        let signup_progress = Store.getState().Reducer.SINGUP_PROGRESS_DATA;
        setUserGeneralData(general_info);
        setSignupProData(signup_progress);
        console.log('signup_progress.name ::=>', signup_progress.data);
        if (signup_progress) {
            setEmail(signup_progress.kyc_data.email);
            setName(signup_progress.kyc_data.name);
            setFatherName(signup_progress.kyc_data.father_name);
            setMotherName(signup_progress.kyc_data.mother_name);
            setAadharNumber(signup_progress.kyc_data.aadhaar_card_number);
            setDateOfBirth(signup_progress.kyc_data.dob);
            setGender(signup_progress.kyc_data.gender_id);
            setMaritalStatus(signup_progress.kyc_data.marital_status_id);
            setNationalityStatus((signup_progress.kyc_data.is_indian_citizen == true) ? 1 : 2);
            setTaxPayingStatus((signup_progress.kyc_data.is_indian_tax_payer == true) ? 1 : 2);
            setOccupationId(signup_progress.kyc_data.occupation_id);
            setIncomeSourceId(signup_progress.kyc_data.income_source_id);
            setIncome(signup_progress.kyc_data.anual_income);
            let defaultUrl = signup_progress.kyc_data.address_proof.address_proof_url;


            // setFileName();

            console.log((defaultUrl != null) && defaultUrl.substring(defaultUrl.lastIndexOf('/') + 1, defaultUrl.length).split('?')[0].trim());

        }

    }, []);

    // formate annual income
    useEffect(() => {
        let formatted_value = income == '' ? '' : typeof (income) != 'string' ? income.toString().replace(/[^0-9]/g, '') : income.replace(/[^0-9]/g, '');
        let extraLength = formatted_value.length - 9;
        formatted_value = formatted_value.length > 9 ? formatted_value.slice(0, -extraLength) : formatted_value;
        console.log('this is formated vlaue::=>', formatted_value);
        if (Number(income) != 0) {
            formatted_value = _formatToRupees(formatted_value);
            setIncome(formatted_value);
        }

        let income_amount = formatted_value.replaceAll(',', '');
        setIncomAmout(income_amount);
    }, [income]);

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

    // clear father name error
    useEffect(() => {
        setFatherNameError('');
    }, [fatherName]);

    // clear mother name error
    useEffect(() => {
        setMotherNameError('');
    }, [motherName]);


    // clear mother name error
    useEffect(() => {
        setAadharNumberError('');
    }, [aadharNumber]);


    // clear date of birth error
    useEffect(() => {
        setDateOfBirthError('');
    }, [dateOfBirth]);

    // clear occupation error
    useEffect(() => {
        setOccupationIdError('');
    }, [occupationId]);

    // clear income source error
    useEffect(() => {
        setIncomeSourceIdError('')
    }, [incomeSourceId])

    // clear income error
    useEffect(() => {
        setIncomeError('');
    }, [income]);

    // clear pan image error
    useEffect(() => {
        setPanError('');
    }, [pan]);

    // clear pan image error
    useEffect(() => {
        setUserImageError('');
    }, [userImage]);

    // clear pan image error
    useEffect(() => {
        setSignatureError('');
    }, [signature]);




    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        } else {
            setResend('');
        }
    }, [second]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }


    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };


    // const handle pan
    const _handleContinue = () => {
        const is_valid = validateFields();
        if (is_valid) {
            _handlePersonalDetails();
            setApiLoading(true);
        }
    }


    // validating all the fields
    const validateFields = () => {
        console.log('occupation id ::=>', dateOfBirth.length);
        if (email.length == 0) {
            setEmailError('Email is required');
            if (emailRef.current) {
                emailRef.current.focus();
            }
            return false;
        } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setEmailError('Invalid email');
            if (emailRef.current) {
                emailRef.current.focus();
            }
            return false;
        } else if (otp.length == 0) {
            setOtpError('OTP is required');
            setTimeout(() => {
                if (otpRef.current) {
                    otpRef.current.focus();
                }
            }, 700);
            return false;
        } else if (otp.length < 4) {
            setOtpError('Enter a valid OTP');
            return false;
        } else if (name.length == 0) {
            setNameError('Name is required');
            if (nameRef.current) {
                nameRef.current.focus();
            }
            return false;
        } else if (/^[a-zA-Z .]+$/.test(name) == false) {
            setNameError('Enter a valid name');
            if (nameRef.current) {
                nameRef.current.focus();
            }
            return false;
        } else if (is_kyc_complaint === false) {
            if (fatherName.length == 0) {
                setFatherNameError('Father name is required');
                fatherNameRef.current.focus();
                return false;
            } else if (/^[a-zA-Z .]+$/.test(fatherName) == false) {
                setFatherNameError('Enter a valid father name');
                fatherNameRef.current.focus();
                return false;
            } else if (motherName.length == 0) {
                setMotherNameError('Mother name is required');
                motherNameRef.current.focus();
                return false;
            } else if (/^[a-zA-Z .]+$/.test(motherName) == false) {
                setFatherNameError('Enter a valid mother name');
                motherNameRef.current.focus();
                return false;
            } else if (aadharNumber.length == 0) {
                setAadharNumberError('Aadhar number is required');
                aadharNumberRef.current.focus();
                return false;
            } else if (aadharNumber.length < 4) {
                setAadharNumberError('Enter a valid aadhar number');
                aadharNumberRef.current.focus();
                return false;
            }


            console.log("dateOfBirth.length ::=>", dateOfBirth.length);
        }
        if (dateOfBirth.length == 0) {
            setDateOfBirthError('Date of birth is required');
            return false;
        } else if (minorStatus == true) {
            setDateOfBirthError('Age must be minimum of 18 years');
            return false;
        } else if (occupationId == null || occupationId == 0) {
            setOccupationIdError('Occupation type is required');
            return false;
        } else if (incomeSourceId == null || incomeSourceId == 0) {
            setIncomeSourceIdError('Income source is required');
            return false;
        } else if (income.length == 0) {
            setIncomeError('Income is required');
            return false;
        } else if (is_kyc_complaint == false) {
            if (pan.length == 0) {
                setPanError('pan image is required');
                return false;
            } else if (userImage.length == 0) {
                setUserImageError('User image is required');
                return false;
            } else if (signature.length == 0) {
                setSignatureError('User signature is required');
                return false;
            }
        } if (term == false) {
            setTermError(true);
            return false;
        }
        return true;
    };

    // handle send otp
    function _handleSendOtp() {
        emailRef.current.blur();
        setOtpPressed(true);
        _sendOtp('null');
        setTimeout(() => {
            if (otpRef.current) {
                otpRef.current.focus();
            }
        }, 700);
        setSecond(30);
    }

    // handle resend otp
    function _handleResendOtp() {
        if (second == 0) {
            _sendOtp('RESEND');
            setOtp('');
            setSecond(30);
            // console.log('handle resend otp');
        }
    }


    function _getAge(dateString) {
        let today = new Date();
        let birthDate = new Date(dateString);
        let age = today.getFullYear() - birthDate.getFullYear();
        let m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    // handle date
    function _handleDate(date) {
        setDateOfBirthError('');
        setDateOfBirth(date.string);

        let age = _getAge(date.date);  // checking minor status
        if (age < 18) {
            setMinorStatus(true);
        } else {
            setMinorStatus(false);
        }
    }


    // handling occupation type dropdown data
    function _handleDropdown(id, status, type) {
        if (status == true) {
            console.log('occupation id ::=>', id);
            if (type == 1) {
                setOccupationId(id);
            }
            else if (type == 2) {
                setIncomeSourceId(id);
            }
        }
    }

    // handle selected item 
    function _handleSelectItem(data, type) {
        console.log('type ::=>', data);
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
        }
    }

    // handle term
    function _handleTerm() {
        setTermError(false);
        setTerm(!term);
    }

    // API - send otp 
    async function _sendOtp(type) {
        console.log('email  ::=>', typeof (email), typeof (type));
        let is_get = false;
        let api = 'kyc/send-otp';
        let params = {
            "email": email,
            "type": type  // null : send otp, RESEND: resend otp
        }
        try {
            let response = await Service(is_get, api, params);
            console.log('send otp response ::=>', response);
            if (response.status_code == 200) {

            }
        } catch (error) {
            console.log('api error')
        }
    }

    // API - handle personal details
    async function _handlePersonalDetails() {
        console.log('dob ::=>', dateOfBirth);
        let is_get = false;
        let api = 'kyc/save-personal-data';
        let params = {
            "name": name,
            "email_otp": otp,
            "father_name": fatherName,
            "mother_name": motherName,
            "dob": dateOfBirth,
            "gender_id": gender,
            "marital_status_id": maritalStatus,
            "is_indian_citizen": (nationalityStatus == 1) ? true : false,
            "is_indian_tax_payer": (taxPayingStatus == 1) ? true : false,
            "reference_proof_id": null,
            "tax_reference_number": null,
            "tax_country_id": null,
            "occupation_id": occupationId,
            "income_source_id": incomeSourceId,
            "annual_income": incomeAmount,
            "aadhaar_card_number": aadharNumber,
            "photo_proof_url": userImage,
            "signature_proof_url": signature,
            "identity_proof_url": pan,
        }
        console.log('personal data params ::=>', params);
        try {
            let response = await Service(is_get, api, params);
            console.log('send otp response ::=>', response);
            if (response.status_code == 200) {
                navigation.navigate('addressDetail', { status: is_kyc_complaint });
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

                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop4]}>
                        <KYCStepProgressCard totalStep={(is_kyc_complaint == true) ? 4 : 5}
                            currentStep={1} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Personal details'} />

                        {/* email input */}
                        <View style={[Styles.paddingHorizontal16, Styles.borderBottomWidth1, Styles.borderColorLightGrey]}>
                            <CustomTextInput id={'email'}
                                label={'Email verification via OTP is required.'}
                                placeholder={'johndoe@gmail.com'}
                                value={email}
                                focusId={focusId}
                                editable={true}
                                inputRef={emailRef}
                                autoCapitalize={'none'}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                keyboardType={'email-address'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={emailError}
                                maxLength={null}
                                validInput={false}
                                // inputButton={validEmail != true && true}
                                // disableButton={validEmail == true && true}
                                inputButton={validEmail != true && true}
                                disableButton={validEmail}
                                onEndEditing={() => _onBlurAnimation()}
                                onFocus={() => _onFocusAnimation('email')}
                                // onSubmitEditing={() => {otpRef.current.focus()}}
                                onSendOtp={_handleSendOtp}
                                onChangeText={value => {
                                    setEmail(value);
                                }} />

                            {/* verify otp */}
                            {
                                (otpPressed == true) &&
                                <View>
                                    <CustomTextInput id={'email'}
                                        label={'OTP received on Email ID*'}
                                        placeholder={'4616'}
                                        value={otp}
                                        focusId={focusId}
                                        editable={true}
                                        inputRef={otpRef}
                                        placeholderTextColor={COLORS.LAVENDER_GREY}
                                        onFocus={() => _onFocusAnimation('otp')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => { nameRef.current.focus() }}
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

                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16]}>
                                        {
                                            (second > 0) ?
                                                <Fragment>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                                        Time remaining {second} {(second > 1) ? 'seconds' : 'second'}
                                                    </Text>
                                                </Fragment>
                                                :
                                                <View />
                                        }

                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={_handleResendOtp}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, (second == 0) ? [Styles.colorBlue] : [Styles.colorGrey]]}>
                                                Resend OTP
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            }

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
                                returnKeyType={'next'}
                                keyboardType={'default'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={nameError}
                                maxLength={null}
                                onFocus={() => _onFocusAnimation('fatherName')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => { fatherNameRef.current.focus() }}
                                onChangeText={value => {
                                    setName(value);
                                }} />
                            <Fragment>
                                {
                                    (is_kyc_complaint == false) &&
                                    <Fragment>

                                        {/* father name input */}
                                        <CustomTextInput id={'fatherName'}
                                            label={`Father's name`}
                                            placeholder={'Jack Honai'}
                                            value={fatherName}
                                            autoCapitalize='words'
                                            focusId={focusId}
                                            editable={true}
                                            inputRef={fatherNameRef}
                                            placeholderTextColor={COLORS.LAVENDER_GREY}
                                            returnKeyType={'next'}
                                            keyboardType={'default'}
                                            secureTextEntry={false}
                                            autoCompleteType={'off'}
                                            selectionColor={COLORS.GREY}
                                            error={fatherNameError}
                                            maxLength={null}
                                            onFocus={() => _onFocusAnimation('motherName')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onSubmitEditing={() => { motherNameRef.current.focus() }}
                                            onChangeText={value => {
                                                setFatherName(value);
                                            }} />
                                        {/* mother name input */}
                                        <CustomTextInput id={'motherName'}
                                            label={`Mother's name`}
                                            placeholder={'Dayna Honai'}
                                            value={motherName}
                                            autoCapitalize='words'
                                            focusId={focusId}
                                            editable={true}
                                            inputRef={motherNameRef}
                                            placeholderTextColor={COLORS.LAVENDER_GREY}
                                            returnKeyType={'next'}
                                            keyboardType={'default'}
                                            secureTextEntry={false}
                                            autoCompleteType={'off'}
                                            selectionColor={COLORS.GREY}
                                            error={motherNameError}
                                            maxLength={null}
                                            onFocus={() => _onFocusAnimation('aadharNumber')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onSubmitEditing={() => { aadharNumberRef.current.focus() }}
                                            onChangeText={value => {
                                                setMotherName(value);
                                            }} />
                                        {/* mother name input */}
                                        <CustomTextInput id={'aadharNumber'}
                                            label={'Last 4 digit of your aadhaar'}
                                            placeholder={'4843'}
                                            value={aadharNumber}
                                            autoCapitalize='words'
                                            focusId={focusId}
                                            editable={true}
                                            inputRef={aadharNumberRef}
                                            placeholderTextColor={COLORS.LAVENDER_GREY}
                                            returnKeyType={'next'}
                                            keyboardType={'number-pad'}
                                            secureTextEntry={false}
                                            autoCompleteType={'off'}
                                            selectionColor={COLORS.GREY}
                                            error={aadharNumberError}
                                            maxLength={4}
                                            onFocus={() => _onFocusAnimation('')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onChangeText={value => {
                                                setAadharNumber(value);
                                            }} />
                                    </Fragment>
                                }
                            </Fragment>

                            {/* date picker */}
                            <DatePicker label={'Date of birth* '}
                                value={dateOfBirth}
                                error={dateOfBirthError}
                                onConfirm={_handleDate} />
                        </View>

                        {/* gender */}
                        <RadioGroup
                            data={userGeneralData.genders}
                            type={1}
                            label={"Your gender*"}
                            selectedItem={gender}
                            onSelectItem={_handleSelectItem} />

                        {/* marital status */}
                        <RadioGroup
                            data={userGeneralData.marital_statuses}
                            type={2}
                            label={"Your marital status*"}
                            selectedItem={maritalStatus}
                            onSelectItem={_handleSelectItem} />

                        <View style={[Styles.paddingTop24]}>
                            <SectionTitle title={'Nationality, Tax and Income source'}
                                bottom={8} />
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
                        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                            <Dropdown label={'Occupation*'}
                                type={'occupation'}
                                data={userGeneralData.occupation}
                                selectedId={occupationId}
                                placeholder={'Select'}
                                error={occupationIdError}
                                onSelect={(id, status) => _handleDropdown(id, status, 1)} />

                            <Dropdown label={'Source of income*'}
                                type={'incomeSource'}
                                data={userGeneralData.source_of_wealths}
                                selectedId={incomeSourceId}
                                placeholder={'Select'}
                                error={incomeSourceIdError}
                                onSelect={(id, status) => _handleDropdown(id, status, 2)} />

                        </View>

                        {/* income */}

                        {/* income */}
                        <View style={[Styles.paddingHorizontal16]}>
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
                                onSubmitEditing={() => incomeRef.current.focus()}
                                returnKeyType={'next'}
                                keyboardType={'number-pad'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={incomeError}
                                maxLength={8}
                                onChangeText={value => {
                                    setIncome(value);
                                }} />
                        </View>
                        {
                            (is_kyc_complaint == false) &&
                            <Fragment>

                                {/* upload pandcard  */}
                                < FileSelector
                                    label={"Upload PAN card image*(max. 5mb)"}
                                    type={1}
                                    error={panError}
                                    docType={'image'}
                                    onRemoveDoc={() => setPan('')}
                                    onSelect={_handleFileSelect} />

                                {/* uplaod photo */}
                                <FileSelector
                                    label={"Upload your photo*(max. 5mb)"}
                                    type={2}
                                    error={userImageError}
                                    docType={'image'}
                                    onRemoveDoc={() => setUserImage('')}
                                    onSelect={_handleFileSelect} />

                                {/* upload signature */}
                                <FileSelector
                                    label={"Upload your signature*(max. 5mb)"}
                                    type={3}
                                    error={signatureError}
                                    docType={'image'}
                                    onRemoveDoc={() => setSignature('')}
                                    onSelect={_handleFileSelect} />
                            </Fragment>

                        }

                        <View style={[Styles.row, Styles.marginHorizontal16, Styles.marginBottom66, Styles.marginTop16]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleTerm}>

                                <Icon name={(term) ? 'box-check' : 'box-uncheck'}
                                    size={CONSTANTS.Width24}
                                    color={(term) ? COLORS.BLUE : (termError) ? COLORS.RED : COLORS.LIVER}
                                    style={[Styles.width24]} />
                            </TouchableOpacity>

                            <View style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingLeft8]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorBlack]}>
                                    I agree to the Index Funds Sahi Hai{' '}
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.underLine]}
                                        onPress={() => Linking.openURL('https://www.google.com/webhp?hl=en&sa=X&ved=0ahUKEwj905eR4MyBAxURXWwGHelTBIsQPAgJ')}>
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