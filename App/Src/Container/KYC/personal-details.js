

/*
    File: personal-details.js
    Description:  personal details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, Fragment } from 'react';
import { View, KeyboardAvoidingView, ScrollView, Linking, TouchableOpacity, Text, Platform, Keyboard } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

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
import { _getSignupProgress, _formatDate } from '../../../Helper';
import { AmountTextInput } from '../../Components/FormElement';
import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { ManageEmailModal } from '../../Components/Modal';
import { _isValidDate } from '../../../Helper/converter';

// nationality data
const NATIONALITY_DATA = [
    {
        id: 1,
        display_name: 'Yes'
    }, {
        id: 2,
        display_name: 'No'
    },
];

// tax paying data
const TAX_PAYING_DATA = [{
    id: 1,
    display_name: 'Yes'
}, {
    id: 2,
    display_name: 'No'
},
];

const DATE_SELECT_METHOD = [
    {
        id: 1,
        display_name: 'Calendar'
    },
    {
        id: 2,
        display_name: 'Date input'
    },
];

export default function PersonalDetails(props) {

    // navigation declaration
    const navigation = useNavigation();

    // user-name from redux
    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const CUSTOMER_NAME = useSelector((state) => state.Reducer.USER_DATA?.name != undefined ? state.Reducer.USER_DATA?.name : null);


    // useRef variable
    const emailRef = useRef();
    const otpRef = useRef();
    const nameRef = useRef('');
    const fatherNameRef = useRef('');
    const motherNameRef = useRef('');
    const incomeRef = useRef('');
    // const aadhaarNumberRef = useRef('');
    const taxRefNumberRef = useRef('');
    const manualDateRef = useRef('');

    // useState variable
    const [isKycComplaint, setKycComplaint] = useState(props.route.params.status);
    const [userGeneralData, setUserGeneralData] = useState([]);
    const [maxDate, setMaxDate] = useState('');
    const [verifiedUser, setVerifiedUser] = useState(false);


    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [second, setSecond] = useState(0);

    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [oldEmail, setOldEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [name, setName] = useState(CUSTOMER_NAME);
    const [nameError, setNameError] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [fatherNameError, setFatherNameError] = useState('');
    const [motherName, setMotherName] = useState('');
    const [motherNameError, setMotherNameError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [occupationId, setOccupationId] = useState(null);
    const [occupationIdError, setOccupationIdError] = useState('');
    const [incomeSourceId, setIncomeSourceId] = useState(null);
    const [incomeSourceIdError, setIncomeSourceIdError] = useState('');

    const [minorStatus, setMinorStatus] = useState(false);

    const [gender, setGender] = useState(29);
    const [maritalStatus, setMaritalStatus] = useState(30);
    const [taxPayingStatus, setTaxPayingStatus] = useState(2);
    const [nationalityStatus, setNationalityStatus] = useState(1);
    const [income, setIncome] = useState('');
    const [incomeError, setIncomeError] = useState('');
    const [countryData, setCountryData] = useState([]);
    const [countryId, setCountryId] = useState(251);
    const [taxPayingCountryId, setTaxPayingCountryId] = useState(null);
    const [countryError, setCountryError] = useState('');
    const [taxPayingCountryError, setTaxPayingCountryError] = useState('');
    const [taxRefNumber, setTaxRefNumber] = useState('');
    const [taxRefNumberError, setTaxRefNumberError] = useState('');
    const [taxProofId, setTaxProofId] = useState(null);
    const [taxProofError, setTaxProofError] = useState('');
    const [pan, setPan] = useState('');
    const [panError, setPanError] = useState('');
    const [userImage, setUserImage] = useState('');
    const [userImageError, setUserImageError] = useState('');
    const [signature, setSignature] = useState('');
    const [signatureError, setSignatureError] = useState('');
    const [term, setTerm] = useState(false);
    const [termError, setTermError] = useState(false);
    const [validEmail, setValidEmail] = useState(false);
    const [otpPressed, setOtpPressed] = useState(false);
    const [otpSend, setOtpSend] = useState(false);


    // const [aadhaarNumber, setAadhaarNumber] = useState('');
    // const [aadhaarNumberError, setAadhaarNumberError] = useState('');
    const [editButtonStatus, setEditButtonStatus] = useState(false);
    const [emailOtpModal, setEmailOtpModal] = useState(false);
    const [showTaxProofModal, setTaxProofStatus] = useState(false);


    const [dateEnterMethod, setDateEnterMethod] = useState(1);
    const [manualDate, setManualDate] = useState('');
    const [manualDateError, setManualDateError] = useState('');
    const [isValidManual, setIsValidManual] = useState(false);


    // initial get user general data
    useEffect(() => {
        _maxDate(18);
        _getCountry();
        let general_info = Store.getState().Reducer.USER_KYC_DATA;
        // console.log('general_info', general_info);
        setUserGeneralData(general_info);
    }, []);


    // set initial data
    useEffect(() => {
        // console.log('SIGNUP_PROGRESS_DATA ====>', JSON.stringify(SIGNUP_PROGRESS_DATA));

        if (SIGNUP_PROGRESS_DATA.current_step > 1) {
            // console.log('SIGNUP_PROGRESS_DATA.current_step', SIGNUP_PROGRESS_DATA.current_step);

            setKycComplaint(SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant);
            setVerifiedUser(SIGNUP_PROGRESS_DATA.kyc_data.is_email_verified);
            setEmail(SIGNUP_PROGRESS_DATA.kyc_data.email);
            setOldEmail(SIGNUP_PROGRESS_DATA.kyc_data.email);
            setName(SIGNUP_PROGRESS_DATA.kyc_data.name);
            setFatherName(SIGNUP_PROGRESS_DATA.kyc_data.father_name);
            setMotherName(SIGNUP_PROGRESS_DATA.kyc_data.mother_name);
            // setAadhaarNumber(SIGNUP_PROGRESS_DATA.kyc_data.aadhaar_card_number);
            if (dateEnterMethod == 1) {
                setDateOfBirth(SIGNUP_PROGRESS_DATA.kyc_data.dob);
                // console.log('date ---->', dateOfBirth);
            } else {
                setManualDate(SIGNUP_PROGRESS_DATA.kyc_data.dob);
                // console.log('manual date ---->', manualDate);
            }
            setGender(SIGNUP_PROGRESS_DATA.kyc_data.gender_id);
            setMaritalStatus(SIGNUP_PROGRESS_DATA.kyc_data.marital_status_id);
            setNationalityStatus((SIGNUP_PROGRESS_DATA.kyc_data.is_indian_citizen == true) ? 1 : 2);
            setTaxPayingStatus((SIGNUP_PROGRESS_DATA.kyc_data.is_indian_tax_payer == true) ? 2 : 1);
            setCountryId(SIGNUP_PROGRESS_DATA.kyc_data.country_code)
            setOccupationId(SIGNUP_PROGRESS_DATA.kyc_data.occupation_id);
            setIncomeSourceId(SIGNUP_PROGRESS_DATA.kyc_data.income_source_id);
            setIncome(SIGNUP_PROGRESS_DATA.kyc_data.anual_income);
            setPan(SIGNUP_PROGRESS_DATA.kyc_data.identity_proof_url);
            setUserImage(SIGNUP_PROGRESS_DATA.kyc_data.photo_proof_url);
            setSignature(SIGNUP_PROGRESS_DATA.kyc_data.signature_proof_url);
            setTaxProofId(SIGNUP_PROGRESS_DATA.kyc_data.reference_proof_id);
            setTaxRefNumber(SIGNUP_PROGRESS_DATA.kyc_data.tax_reference_number);
            setTaxPayingCountryId(SIGNUP_PROGRESS_DATA.kyc_data.tax_country_id ? SIGNUP_PROGRESS_DATA.kyc_data.tax_country_id : null)
            setTerm(true);
        }

        if (SIGNUP_PROGRESS_DATA.kyc_data.is_email_verified == true || SIGNUP_PROGRESS_DATA.kyc_data.status === 'OTP_REQUESTED') {
            setEditButtonStatus(true);
            setEmail(SIGNUP_PROGRESS_DATA.kyc_data.email);
        }
    }, [SIGNUP_PROGRESS_DATA]);


    // clear email error
    useEffect(() => {
        if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)) {
            setValidEmail(true);
        } else {
            setOtpSend(false);
            setValidEmail(false);
        }
        setEmailError('');
    }, [email]);

    // check old and new email
    useEffect(() => {
        if (email.length != 0) {
            if (email == oldEmail && verifiedUser) {
                setEditButtonStatus(true);
            } else {
                setEditButtonStatus(false);
            }
        }
    }, [email]);


    // clear otp error
    // useEffect(() => {
    //     setOtpError('');
    // }, [otp]);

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
    // useEffect(() => {
    //     setAadhaarNumberError('');
    // }, [aadhaarNumber]);


    // clear date of birth error
    useEffect(() => {
        setDateOfBirthError('');
    }, [dateOfBirth]);

    // clear country error
    useEffect(() => {
        setCountryError('');
    }, [countryId]);

    // clear country error
    useEffect(() => {
        setTaxPayingCountryError('');
    }, [taxPayingCountryId]);

    // clear tax proof error
    useEffect(() => {
        setTaxProofError('');
    }, [taxProofId]);

    // clear tax ref number
    useEffect(() => {
        setTaxRefNumberError('');
    }, [taxRefNumber]);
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

    // clear manual date error
    useEffect(() => {
        setManualDateError('');
    }, [manualDate]);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            const otp_timer = setTimeout(() => setSecond(second - 1), 1000);
            return () => clearTimeout(otp_timer);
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
    const _handleSave = () => {
        const is_valid = validateFields();
        if (is_valid) {
            _savePersonalDetails();
        }
    }

    // validating all the fields
    const validateFields = () => {
        const manualDateRegex = /^((0[1-9]|1[0-2])-(0[1-9]|1\d|2\d|3[01])-(19|20)\d{2})$/;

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
        } else if (name.length == 0) {
            setNameError('Name is required');
            if (nameRef.current) {
                nameRef.current.focus();
            }
            return false;
        } else if (/^[a-zA-Z .]+$/.test(name) == false) {
            setNameError('Enter a valid name')
            if (nameRef.current) {
                nameRef.current.focus();

            }
            return false;
        }
        else if (isKycComplaint === false) {
            if (fatherName.length == 0) {
                setFatherNameError(`Please provide your father's name`);
                fatherNameRef.current.focus();
                return false;
            } else if (fatherName.length < 2) {
                setFatherNameError('Please enter a name with at least 2 characters');
                fatherNameRef.current.focus();
                return false;
            } else if (/^[a-zA-Z .]+$/.test(fatherName) == false) {
                setFatherNameError('Please enter a name with at least 2 characters');
                fatherNameRef.current.focus();
                return false;
            } else if (motherName.length == 0) {
                setMotherNameError(`Please provide your mother's name`);
                motherNameRef.current.focus();
                return false;
            } else if (motherName.length < 2) {
                setMotherNameError('Please enter a name with at least 2 characters');
                motherNameRef.current.focus();
                return false;
            } else if (/^[a-zA-Z .]+$/.test(motherName) == false) {
                setMotherNameError('Enter a valid mother name');
                motherNameRef.current.focus();
                return false;
            }
            //  else if (aadhaarNumber.length == 0) {
            //     setAadhaarNumberError('Please provide last 4 digit of aadhaar number');
            //     aadhaarNumberRef.current.focus();
            //     return false;
            // } else if (aadhaarNumber.length < 4) {
            //     setAadhaarNumberError('Enter a valid aadhaar number');
            //     aadhaarNumberRef.current.focus();
            //     return false;
            // }
        }
        if (dateEnterMethod == 1) {
            if (dateOfBirth.length == 0 || dateOfBirth == null) {
                setDateOfBirthError('Please select your date of birth');
                return false;
            }
        } else {
            if (manualDate.length == 0) {
                setManualDateError('Please enter your date of birth');
                return false;
            }
            // else if (!manualDateRegex.test(manualDate)) {
            //     setManualDateError('Invalid date');
            //     return false;
            // } 
            else {
                let is_valid = _isValidDate(manualDate);
                if (!is_valid) {
                    setManualDateError('Invalid date');
                    return false;
                }
            }
        }

        if (nationalityStatus == 2) {
            if (countryId == null) {
                setCountryError('Please select your country name');
                return false;
            }
        }
        if (taxPayingStatus == 1) {
            if (taxPayingCountryId == null) {
                setTaxPayingCountryError('Please select country to which tax is paid');
                return false;
            } else if (taxProofId == null) {
                setTaxProofError('Please select tax proof');
                return false;
            } else if (taxRefNumber == 0 || taxRefNumber == null) {
                setTaxRefNumberError('Please provide tax ref. number');
                taxRefNumberRef.current.focus();
                return false;
            }
        }
        if (minorStatus == true) {
            if (dateEnterMethod == 1) {
                setDateOfBirthError('Age must be minimum of 18 years');
                return false;
            } else {
                setManualDateError('Age must be minimum of 18 years');
                return false;
            }
        } else if (occupationId == null) {
            setOccupationIdError('Please select your occupation');
            return false;
        } else if (incomeSourceId == null) {
            setIncomeSourceIdError('Please select your income source');
            return false;
        } else if (income.length == 0 || income == 0) {
            setIncomeError('Please provide your income information');
            incomeRef.current.focus();
            return false;
        } else if (isKycComplaint == false) {
            if (pan.length == 0) {
                setPanError(`Please upload a photo of your PAN card`);
                return false;
            } else if (userImage.length == 0) {
                setUserImageError(`Please upload a clear photograph`);
                return false;
            } else if (signature.length == 0) {
                setSignatureError('Please upload a clear image of your signature');
                return false;
            }
        } if (term == false) {
            setTermError(true);
            return false;
        }
        return true;
    };


    //handling the manually entered date in DD-MM-YYYY format
    const _handleChangeDate = (value) => {
        const FormattedInput = value.replace(/\D/g, ''); // 
        let formattedDate = '';
        if (FormattedInput.length <= 2) {
            formattedDate = FormattedInput;
        } else if (FormattedInput.length <= 4) {
            formattedDate = FormattedInput.slice(0, 2) + '-' + FormattedInput.slice(2);
        } else {
            formattedDate = FormattedInput.slice(0, 2) + '-' + FormattedInput.slice(2, 4) + '-' + FormattedInput.slice(4);
        }
        setManualDate(formattedDate);

        // validating manual date
        if (value.length == 10) {
            let is_valid = _isValidDate(formattedDate);
            console.log('is_valid |', is_valid);
            if (is_valid) {

                // validating minor age from user entered custom date
                let age = _getManualAge(formattedDate);  // checking minor status
                console.log('age |', age);
                if (age < 18) {
                    setMinorStatus(true);
                } else {
                    setMinorStatus(false);
                }
            }
        }
    }

    // handle send otp
    function _handleSendOtp() {
        setEmailOtpModal(true);
    }

    // handle show otp input
    function _showOtpInput() {
        emailRef.current.blur();
        setOtpPressed(true);
        setSecond(30);
        setTimeout(() => {
            if (otpRef.current) {
                otpRef.current.focus();
            }
        }, 700);

    }

    // get age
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


    // handling and comparing the age from the entered date value
    function _getManualAge(manualDate) {

        const [day, month, year] = manualDate.split("-");

        let today = new Date();
        let age = today.getFullYear() - year;
        let todayMonth = (today.getMonth() + 1) - month;
        let todayDay = today.getDate();
        console.log('todayDay', todayDay);

        if (todayMonth < 0 || (todayMonth === 0 && todayDay < day)) {
            age--;
        }
        return age;
    }


    // handle date
    function _handleDate(date) {
        setDateOfBirthError('');
        setDateOfBirth(date.string);

        //validating minor age from calendar value
        let age = _getAge(date.date);  // checking minor status
        if (age < 18) {
            setMinorStatus(true);
        } else {
            setMinorStatus(false);
        }
    }

    // get 18 year ago date
    function _maxDate(years) {
        var today_date = new Date();
        let d = (today_date.getUTCDate() < 10 ? '0' : '') + today_date.getUTCDate();
        let y = today_date.getUTCFullYear() - years;
        let m = ((today_date.getUTCMonth()) < 10 ? '0' : '') + (today_date.getUTCMonth() + 1);
        let js_date = [d, m, y].join('-');
        js_date = _formatDate(js_date);
        let date = new Date(js_date + 'T00:00:00.000Z');
        setMaxDate(date);
    }


    // handling occupation type dropdown data
    function _handleDropdown(id, status, type) {
        if (status == true) {
            if (type == 1) {
                setOccupationId(id);
            }
            else if (type == 2) {
                setIncomeSourceId(id);
            } else if (type == 3) {
                setCountryError('');
                setCountryId(id.id);
            } else if (type == 4) {
                setTaxProofId(id);
            } else if (type == 5) {
                setTaxPayingCountryId(id.id);
            }
        }
    }

    // handle selected item 
    function _handleSelectItem(data, type) {
        if (type == 1) {
            setGender(data);
        } else if (type == 2) {
            setMaritalStatus(data);
        } else if (type == 3) {
            if (data == 1) {
                setCountryId(251);
            } else {
                setCountryId(countryData.id)
            }
            setNationalityStatus(data);
        } else {
            setTaxPayingStatus(data);
        } if (type == 5) {
            if (data == 1) {
                setDateEnterMethod(1);
            } else if (data == 2) {
                setDateEnterMethod(2);
            }
        }
    }


    // handle file select
    function _handleFileSelect(data, type) {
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

    const _closeModal = (type) => {
        if (type == 1) {
            setTaxProofStatus(false);
        } else {
        }
    }
    const _handleProofModal = () => {
    }

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    //handling modal
    const _onCloseModal = (status) => {
        setEmailOtpModal(status);
    }

    const _confirm = () => {
        setEmailOtpModal(false);
    }

    // API - get country data
    async function _getCountry() {
        let is_get = true;
        let api = 'general/countries';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                await Store.dispatch({ type: 'UPDATE_COUNTRY_DATA', payload: response.data.countries_for_address });
                setCountryData(response.data.countries);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }
    }


    // API - send otp 
    async function _sendOtp(type) {
        let is_get = false;
        let api = 'kyc/send-otp';
        let params = {
            "email": email,
            "type": type  // null : send otp, RESEND: resend otp
        }
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                if (type == 'null') {
                    _showOtpInput();
                    setOtpLoading(false);
                }

            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setOtpLoading(false);
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });
        }
    }

    // API - handle personal details
    async function _savePersonalDetails() {
        setApiLoading(true);
        console.log('api');
        let is_get = false;
        let api = 'kyc/save-personal-data';
        let params = {
            "father_name": fatherName,
            "mother_name": motherName,
            "dob": dateEnterMethod == 1 ? dateOfBirth : manualDate,
            "gender_id": gender,
            "marital_status_id": maritalStatus,
            "is_indian_citizen": (nationalityStatus == 1) ? true : false,
            "is_indian_tax_payer": (taxPayingStatus == 2) ? true : false,
            "reference_proof_id": taxProofId,
            "tax_reference_number": taxRefNumber,
            "tax_country_id": taxPayingCountryId,
            "country_id": countryId,
            "occupation_id": occupationId,
            "income_source_id": incomeSourceId,
            "annual_income": income,
            "photo_proof_url": userImage,
            "signature_proof_url": signature,
            "identity_proof_url": pan,
        };

        try {
            let response = await Service(is_get, api, params);
            
            if (response.status_code == 200) {
                const update_signup_progress = await _getSignupProgress();
                // console.log('update signup progress ===>', JSON.stringify(update_signup_progress));
                // if (isKycComplaint == true && SIGNUP_PROGRESS_DATA.kyc_data.status === 'ADDRESS_PROOF') {
                if (isKycComplaint == true) {
                    navigation.navigate('addressDetail', { status: isKycComplaint });
                } else {
                    console.log('1')
                    if (update_signup_progress.data.kyc_data.status === 'OTP_VERIFIED' || update_signup_progress.data.kyc_data.status === 'PERSONAL_DETAIL_ADDED' ) {
                        console.log('2')
                        navigation.navigate('fetch-aadhaar', {
                            status: isKycComplaint
                        });
                    } else {
                        console.log('3')
                        console.log('address');
                        navigation.navigate('addressDetail', {
                            status: isKycComplaint
                        });
                    }
                    console.log('4')
                }
                console.log('5')
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            console.log('6')
            setApiLoading(false);
        } catch (error) {
            console.log('api error', error)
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
                        <KYCStepProgressCard totalStep={(isKycComplaint == true) ? 5 : 7}
                            currentStep={2} />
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
                                editable={false}
                                inputButton={true}
                                keyboardType={'email-address'}
                                buttonType={2}
                                onSendOtp={_handleSendOtp}
                            // buttonType={(editButtonStatus == false) ? 1 : 2}
                            />
                            {/* <CustomTextInput id={'email'}
                                label={'Email verification via OTP is required.'}
                                placeholder={'johndoe@gmail.com'}
                                value={email}
                                focusId={focusId}
                                editable={editButtonStatus == false}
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
                                inputButton={validEmail != true}
                                buttonType={(editButtonStatus == false) ? 1 : 2}
                                // disableButton={otpSend}
                                onEndEditing={() => _onBlurAnimation()}
                                onFocus={() => _onFocusAnimation('email')}
                                // onSubmitEditing={() => {otpRef.current.focus()}}
                                onSendOtp={_handleSendOtp}
                                onChangeText={value => {
                                    setEmail(value);
                                }} /> */}

                            {/* verify otp */}
                            {/* 
                            {
                                (otpLoading) ?
                                    <View style={[Styles.padding16]}>
                                        <ActivityIndicators />
                                    </View>

                                    :
                                    <Fragment>
                                        {
                                            (otpPressed == true) &&
                                            <View>
                                                <CustomTextInput id={'otp'}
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
                                                        disabled={second > 0 || validEmail == true}
                                                        onPress={_handleResendOtp}>
                                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, (second == 0) ? [Styles.colorBlue] : [Styles.colorGrey]]}>
                                                            Resend OTP
                                                        </Text>
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        }
                                    </Fragment>
                            } */}
                        </View>

                        {/* {
                            (otpPressed || verifiedUser) && */}
                        <Fragment>
                            <View style={[Styles.paddingHorizontal16, Styles.marlginTop16]}>
                                {/* <CustomTextInput id={'name'}
                                    label={'Full name* (as per PAN)'}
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
                                    }} /> */}
                                <Fragment>
                                    {
                                        (isKycComplaint == false) &&
                                        <View style={[Styles.paddingTop16]}>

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
                                                onFocus={() => _onFocusAnimation('fatherName')}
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
                                                onFocus={() => _onFocusAnimation('motherName')}
                                                onEndEditing={() => _onBlurAnimation()}
                                                // onSubmitEditing={() => { aadhaarNumberRef.current.focus() }}
                                                onChangeText={value => {
                                                    setMotherName(value);
                                                }} />

                                            {/* <CustomTextInput id={'aadhaarNumber'}
                                                label={'Last 4 digit of your aadhaar'}
                                                placeholder={'4843'}
                                                value={aadhaarNumber}
                                                autoCapitalize='words'
                                                focusId={focusId}
                                                editable={true}
                                                inputRef={aadhaarNumberRef}
                                                placeholderTextColor={COLORS.LAVENDER_GREY}
                                                returnKeyType={'done'}
                                                keyboardType={'number-pad'}
                                                secureTextEntry={false}
                                                autoCompleteType={'off'}
                                                selectionColor={COLORS.GREY}
                                                error={aadhaarNumberError}
                                                maxLength={4}
                                                onFocus={() => _onFocusAnimation('aadhaarNumberRef')}
                                                onEndEditing={() => _onBlurAnimation()}
                                                onChangeText={value => {
                                                    setAadhaarNumber(value);
                                                }} /> */}
                                        </View>
                                    }
                                </Fragment>
                            </View>
                            {/* date picker */}
                            <RadioGroup
                                data={DATE_SELECT_METHOD}
                                type={5}
                                label={"Date of birth*"}
                                addMargin= {true}
                                selectedItem={dateEnterMethod}
                                onSelectItem={_handleSelectItem} />


                            {
                                (dateEnterMethod == 1) ?
                                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                        <DatePicker maxDate={maxDate}
                                            value={dateOfBirth}
                                            error={dateOfBirthError}
                                            onConfirm={_handleDate} />
                                    </View>
                                    :
                                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                        <CustomTextInput id={'manualDate'}
                                            placeholder={'DD-MM-YYYY'}
                                            value={manualDate}
                                            focusId={focusId}
                                            editable={true}
                                            inputRef={manualDateRef}
                                            placeholderTextColor={COLORS.LAVENDER_GREY}
                                            returnKeyType={'done'}
                                            keyboardType={'number-pad'}
                                            secureTextEntry={false}
                                            autoCompleteType={'off'}
                                            selectionColor={COLORS.GREY}
                                            error={manualDateError}
                                            maxLength={10}
                                            onFocus={() => _onFocusAnimation('manualDateRef')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onChangeText={value => _handleChangeDate(value)}
                                        />
                                    </View>
                            }


                            {/* gender */}

                            <View>
                                <RadioGroup
                                    data={userGeneralData.genders}
                                    type={1}
                                    label={"Your gender*"}
                                    addMargin={true}
                                    selectedItem={gender}
                                    onSelectItem={_handleSelectItem} />
                            </View>


                            {/* marital status */}
                            <View style={[Styles.paddingTop16]}>
                                <RadioGroup
                                    data={userGeneralData.marital_statuses}
                                    type={2}
                                    label={"Your marital status*"}
                                    addMargin={true}
                                    selectedItem={maritalStatus}
                                    onSelectItem={_handleSelectItem} />
                            </View>

                            <View style={[Styles.paddingTop32]}>
                                <SectionTitle style={[Styles.marginBottom8]}
                                    title={'Nationality, Tax and Income source'} />
                            </View>

                            {/* nationality status */}
                            <RadioGroup
                                data={NATIONALITY_DATA}
                                type={3}
                                label={"Are you an Indian citizen?"}
                                addMargin={true}
                                selectedItem={nationalityStatus}
                                onSelectItem={_handleSelectItem} />
                            {
                                (nationalityStatus == 2) &&
                                <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                    <Dropdown label={'Country*'}
                                        type={'country'}
                                        data={countryData}
                                        selectedId={countryId}
                                        placeholder={'Select'}
                                        error={countryError}
                                        onSelect={(id, status) => _handleDropdown(id, status, 3)} />
                                </View>
                            }

                            {/* tax paying  status */}
                            <View style={[(nationalityStatus == 2) && Styles.marginTopMinus16]}>
                                <RadioGroup
                                    data={TAX_PAYING_DATA}
                                    type={4}
                                    label={"Are you a tax-paying resident in any other country?"}
                                    
                                    selectedItem={taxPayingStatus}
                                    onSelectItem={_handleSelectItem} />
                                {
                                    (taxPayingStatus == 1) &&
                                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                                        <Dropdown label={'Tax paying country*'}
                                            type={'country'}
                                            data={countryData}
                                            selectedId={taxPayingCountryId}
                                            placeholder={'Select'}
                                            error={taxPayingCountryError}
                                            onSelect={(data, status) => _handleDropdown(data, status, 5)} />

                                        <Dropdown label={'Tax proof*'}
                                            type={'taxProof'}
                                            data={userGeneralData.fatca_verification}
                                            selectedId={taxProofId}
                                            placeholder={'Select'}
                                            error={taxProofError}
                                            updateModalStatus={_handleProofModal}
                                            onSelect={(data, status) => _handleDropdown(data, status, 4)} />

                                        <CustomTextInput id={'taxRefNumber'}
                                            label={'Tax Reference number*'}
                                            placeholder={'AYHE12345'}
                                            value={taxRefNumber}
                                            autoCapitalize='characters'
                                            focusId={focusId}
                                            editable={true}
                                            inputRef={taxRefNumberRef}
                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                            returnKeyType={'next'}
                                            keyboardType={'default'}
                                            secureTextEntry={false}
                                            autoCompleteType={'off'}
                                            selectionColor={COLORS.GREY}
                                            error={taxRefNumberError}
                                            maxLength={null}
                                            onFocus={() => _onFocusAnimation('taxRefNumber')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onChangeText={value => {
                                                setTaxRefNumber(value);
                                            }} />
                                    </View>

                                }
                            </View>

                            {/* income */}
                            <View style={[Styles.paddingHorizontal16, (taxPayingStatus == 2) && Styles.paddingTop16]}>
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

                                <AmountTextInput id={'income'}
                                    label={'Annual income*'}
                                    placeHolder={'1,80,000'}
                                    type={2}
                                    value={income}
                                    autoCapitalize='none'
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={incomeRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    returnKeyType={'done'}
                                    keyboardType={'number-pad'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    selectionColor={COLORS.GREY}
                                    error={incomeError}
                                    maxLength={8}
                                    onFocus={() => _onFocusAnimation('income')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => incomeRef.current.focus()}
                                    onChangeText={value => {
                                        setIncome(value);
                                    }} />
                            </View>
                            {
                                (isKycComplaint == false) &&
                                <Fragment>

                                    {/* upload pan card  */}
                                    <FileSelector label={"Upload PAN card image*(max. 5mb)"}
                                        type={1}
                                        fileName={pan}
                                        error={panError}
                                        docType={'image'}
                                        onRemoveDoc={() => setPan('')}
                                        onToastError={_handleToastError}
                                        onSelect={_handleFileSelect} />

                                    {/* upload photo */}
                                    <FileSelector label={"Upload your photo*(max. 5mb)"}
                                        type={2}
                                        fileName={userImage}
                                        error={userImageError}
                                        docType={'image'}
                                        onRemoveDoc={() => setUserImage('')}
                                        onToastError={_handleToastError}
                                        onSelect={_handleFileSelect} />

                                    {/* upload signature */}
                                    <FileSelector label={"Upload your signature*(max. 5mb)"}
                                        type={3}
                                        fileName={signature}
                                        error={signatureError}
                                        docType={'image'}
                                        onRemoveDoc={() => setSignature('')}
                                        onToastError={_handleToastError}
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
                                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsRegular, Styles.colorBlack]}>
                                        I agree to the Index Funds Sahi Hai{' '}
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlue, Styles.underLine]}
                                            onPress={() => Linking.openURL('https://indexfundssahihai.com/terms')}>
                                            terms and conditions.
                                        </Text>
                                        {' '}Also, I assure that I will read KIM & SID of funds before investments.
                                    </Text>
                                </View>

                            </View>
                        </Fragment>
                        {/* } */}
                    </View>

                </ScrollView>


                {/* save and continue button*/}
                {
                    <View style={[Styles.marginBottom24, Styles.marginHorizontal16, Styles.marginTop8]}>
                        <PrimaryButton label={"Save & continue"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={_handleSave} />
                    </View>
                }

                {/* tax proof modal */}
                {
                    showTaxProofModal == true &&
                        <RelationModal show={showTaxProofModal}
                            title={'Relation to guardian'}
                            data={userGeneralData.occupation}
                            selectedId={taxProof}
                            onClose={() => _closeModal(1)}
                            onSelect={_handleGuardianRelation} />
                }

                {
                    (emailOtpModal == true) &&
                        <ManageEmailModal show={emailOtpModal}
                            confirm={_confirm}
                            onClose={_onCloseModal} />
                }
            </KeyboardAvoidingView >
        </SafeAreaView >
    )
}