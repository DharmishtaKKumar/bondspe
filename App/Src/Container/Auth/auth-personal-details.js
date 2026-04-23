/* File : auth-personal-details.js
 * Description : personal details page of the authentication flow
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo
 * version : v1.1
*/

import React, { useState, useEffect, useRef, Fragment } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking, Image } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { PrimaryButton } from '../../Components/Button';
import { AmountTextInput, CustomInputV2, DatePicker, Dropdown, FileSelector, RadioGroup } from '../../Components/FormElement';
import { _formatDate, _getSignupProgress } from '../../../Helper';
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { KYCStepProgressCard } from '../../Components/Cards';
import { ActivityIndicators } from '../../Components/Activity-Indicator';


const MARTIAL_STATUS = [
    {
        id: 1,
        display_name: 'Married'
    },
    {
        id: 2,
        display_name: 'Single'
    },
];

const YES_NO = [
    {
        id: 1,
        display_name: 'Yes'
    },
    {
        id: 2,
        display_name: 'No'
    },
];

export default function AuthPersonalDetails(props) {

    // navigation variables
    const navigation = useNavigation();

    // reference variables
    const nameRef = useRef();
    const incomeRef = useRef();
    const fatherNameRef = useRef();
    const motherNameRef = useRef();
    const address1Ref = useRef();
    const address2Ref = useRef();
    const pincodeRef = useRef();
    const proofNumberRef = useRef();
    const corresAddressLine1Ref = useRef();
    const corresAddressLine2Ref = useRef();
    const corresStateRef = useRef();
    const corresCityRef = useRef();
    const corresPinCodeRef = useRef();
    const taxRefNumberRef = useRef('');
    const countryOfBirthRef = useRef();
    const placeOfBirthRef = useRef();
    const tinNumberRef = useRef();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [isKycComplaint, setIsKycComplaint] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA.kyc_data?.is_kyc_compliant);
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('JOHN DOE');
    const [namerError, setNamerError] = useState('');
    const [maxDate, setMaxDate] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [minorStatus, setMinorStatus] = useState(false);
    const [gender, setGender] = useState(Store.getState().Reducer.USER_KYC_DATA?.genders[0]?.id);
    const [martialStatus, setMartialStatus] = useState(Store.getState().Reducer.USER_KYC_DATA?.marital_statuses[0]?.id);
    const [indianCitizen, setIndianCitizen] = useState(1);
    const [otherCountryTaxPayer, setOtherCountryTaxPayer] = useState(2);
    const [taxPayingCountryId, setTaxPayingCountryId] = useState(null);
    const [taxPayingCountryError, setTaxPayingCountryError] = useState('');
    const [taxRefNumber, setTaxRefNumber] = useState('');
    const [taxRefNumberError, setTaxRefNumberError] = useState('');
    const [taxProofId, setTaxProofId] = useState(null);
    const [taxProofError, setTaxProofError] = useState('');
    const [occupationId, setOccupationId] = useState(null);
    const [occupationIdError, setOccupationIdError] = useState('');
    const [incomeSourceId, setIncomeSourceId] = useState(null);
    const [incomeSourceIdError, setIncomeSourceIdError] = useState('');
    const [income, setIncome] = useState('');
    const [incomeError, setIncomeError] = useState('');
    const [pan, setPan] = useState('');
    const [panError, setPanError] = useState('');
    const [userImage, setUserImage] = useState('');
    const [userImageError, setUserImageError] = useState('');
    const [signature, setSignature] = useState('');
    const [signatureError, setSignatureError] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [fatherNameError, setFatherNameError] = useState('');
    const [motherName, setMotherName] = useState('');
    const [motherNameError, setMotherNameError] = useState('');
    const [countryData, setCountryData] = useState([]);
    const [overseasCountry, setOverseasCountry] = useState([]);
    const [countryId, setCountryId] = useState(251);
    const [countryError, setCountryError] = useState('');
    const [addressLine1, setAddressLine1] = useState('');
    const [addressLine1Error, setAddressLine1Error] = useState('');
    const [addressLine2, setAddressLine2] = useState('');
    const [addressLine2Error, setAddressLine2Error] = useState('');
    const [stateData, setStateData] = useState([]);
    const [cityData, setCityData] = useState([]);
    const [stateId, setStateId] = useState(null);
    const [cityId, setCityId] = useState(null);
    const [stateName, setStateName] = useState('');
    const [stateError, setStateError] = useState('');
    const [city, setCity] = useState('');
    const [cityError, setCityError] = useState('');
    const [pincode, setPincode] = useState('');
    const [pincodeError, setPincodeError] = useState('');
    const [differentCorrespondenceAddress, setDifferentCorrespondenceAddress] = useState(false);
    const [isNRI, setIsNRI] = useState(false);
    const [addressProofId, setAddressProofId] = useState(null);
    const [addressProofIdError, setAddressProofIdError] = useState('');
    const [proofNumber, setProofNumber] = useState('');
    const [proofNumberError, setProofNumberError] = useState('');
    const [frontSideDoc, setFrontSideDoc] = useState('');
    const [frontSideDocError, setFrontSideDocError] = useState('');
    const [backSideDoc, setBackSideDoc] = useState('');
    const [backSideDocError, setBackSideDocError] = useState('');

    const [corresCountrId, setCorresCountrId] = useState(251);
    const [corresCountryIdError, setCorresCountryIdError] = useState('');
    const [corresAddressLine1, setCorresAddressLine1] = useState('');
    const [corresAddressLine1Error, setCorresAddressLine1Error] = useState('');
    const [corresAddressLine2, setCorresAddressLine2] = useState('');
    const [corresAddressLine2Error, setCorresAddressLine2Error] = useState('');
    const [corresStateData, setCorresStateData] = useState([]);
    const [corresStateId, setCorresStateId] = useState(null);
    const [corresStateName, setCorresStateName] = useState('');
    const [corresStateError, setCorresStateError] = useState('');
    const [corresCityData, setCorresCityData] = useState([]);
    const [corresCityId, setCorresCityId] = useState(null);
    const [corresCityName, setCorresCityName] = useState('');
    const [corresCityError, setCorresCityError] = useState('');
    const [corresPinCode, setCorresPinCode] = useState('');
    const [corresPinCodeError, setCorresPinCodeError] = useState('');
    const [otherCitizenCountry, setOtherCitizenCountry] = useState(null);
    const [otherCitizenCountryError, setOtherCitizenCountryError] = useState('');
    const [signupProgress, setSignupProgress] = useState({});

    const [nationalityCountryId, setNationalityCountryId] = useState(null);
    const [nationalityCountryError, setNationalityCountryError] = useState('');
    const [countryOfBirth, setCountryOfBirth] = useState('');
    const [countryOfBirthError, setCountryOfBirthError] = useState('');
    const [placeOfBirth, setPlaceOfBirth] = useState('');
    const [placeOfBirthError, setPlaceOfBirthError] = useState('');
    const [applicableFrom, setApplicableFrom] = useState('');
    const [applicableFromDate, setApplicableFromDate] = useState(null);
    const [applicableFromError, setApplicableFromError] = useState('');
    const [applicableTo, setApplicableTo] = useState('');
    const [applicableToDate, setApplicableToDate] = useState(null);
    const [applicableToError, setApplicableToError] = useState('');
    const [tinNumber, setTinNumber] = useState('');
    const [tinNumberError, setTinNumberError] = useState('');

    useEffect(() => {
        _maxDate(18);
        _getDetails();
    }, []);

    useEffect(() => {
        setNamerError('');
    }, [name]);

    useEffect(() => {
        setOtherCitizenCountryError('');
    }, [otherCitizenCountry]);

    useEffect(() => {
        setOccupationIdError('');
    }, [occupationId]);

    useEffect(() => {
        setIncomeSourceIdError('');
    }, [incomeSourceId]);

    useEffect(() => {
        setIncomeError('');
    }, [income]);

    useEffect(() => {
        setPanError('');
    }, [pan]);

    useEffect(() => {
        setUserImageError('');
    }, [userImage]);

    useEffect(() => {
        setTaxPayingCountryError('');
    }, [taxPayingCountryId]);

    useEffect(() => {
        setTaxProofError('');
    }, [taxProofId]);

    useEffect(() => {
        setTaxRefNumberError('');
    }, [taxRefNumber]);

    useEffect(() => {
        setNationalityCountryError('');
    }, [nationalityCountryId]);

    useEffect(() => {
        setCountryOfBirthError('');
    }, [countryOfBirth]);

    useEffect(() => {
        setPlaceOfBirthError('');
    }, [placeOfBirth]);

    useEffect(() => {
        setApplicableFromError('');
    }, [applicableFrom]);

    useEffect(() => {
        setApplicableToError('');
    }, [applicableTo]);

    useEffect(() => {
        setTinNumberError('');
    }, [tinNumber]);

    useEffect(() => {
        setUserImageError('');
    }, [userImage]);

    useEffect(() => {
        setSignatureError('');
    }, [signature]);

    useEffect(() => {
        setFatherNameError('');
    }, [fatherName]);

    useEffect(() => {
        setMotherNameError('');
    }, [motherName]);

    useEffect(() => {
        setCountryError('');
    }, [countryId]);

    useEffect(() => {
        setAddressLine1Error('');
    }, [addressLine1]);

    useEffect(() => {
        setAddressLine2Error('');
    }, [addressLine2]);

    useEffect(() => {
        setPincodeError('');
    }, [pincode]);

    useEffect(() => {
        setAddressProofIdError('');
    }, [addressProofId]);

    useEffect(() => {
        setProofNumberError('');
    }, [proofNumber]);

    useEffect(() => {
        setFrontSideDocError('')
    }, [frontSideDoc]);

    useEffect(() => {
        setBackSideDocError('')
    }, [backSideDoc]);

    useEffect(() => {
        setCorresCountryIdError('');
    }, [corresCountrId]);

    useEffect(() => {
        setCorresAddressLine1Error('');
    }, [corresAddressLine1]);

    useEffect(() => {
        setCorresAddressLine2Error('');
    }, [corresAddressLine2]);

    useEffect(() => {
        setCorresStateError('');
    }, [corresStateId, corresStateName]);

    useEffect(() => {
        setCorresCityError('');
    }, [corresCityId, corresCityName]);

    useEffect(() => {
        setCorresPinCodeError('');
    }, [corresPinCode]);

    useEffect(() => {
        if (stateId != null) {
            _getCityList(stateId, 1);
        }
    }, [stateId]);

    useEffect(() => {
        if (corresStateId != null) {
            _getCityList(corresStateId, 2);
        }
    }, [corresStateId]);

    const _handleBack = () => {
       navigation.replace('reviewDetails');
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

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }


    //handling document file input
    function _handleFileSelect(data, type) {
        if (type == 1) {
            setFrontSideDoc(data);
        } else if (type == 2) {
            setBackSideDoc(data);
        } else if (type == 3) {
            setPan(data);
        } else if (type == 4) {
            setUserImage(data);
        } else if (type == 5) {
            setSignature(data);
        }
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


    // handle selected item 
    function _handleSelectItem(data, type) {
        if (type == 1) {
            setGender(data);
        } else if (type == 2) {
            setMartialStatus(data);
        } else if (type == 3) {
            setIndianCitizen(data);
        } else if (type == 4) {
            setOtherCountryTaxPayer(data);
        }
    }

    const _handleProofModal = () => {
    }

    // handling occupation type dropdown data
    function _handleDropdown(id, status, type) {
        if (status == true) {
            if (type == 1) {
                setOccupationId(id);
            } else if (type == 2) {
                setIncomeSourceId(id);
            } else if (type == 3) {
                setCountryId(id.id);
            } else if (type == 4) {
                setStateId(id.id);
                setStateName(id.name);
                setStateError('');
            } else if (type == 5) {
                setCityId(id.id);
                setCity(id.name);
                setCityError('');
            } else if (type == 6) {
                setAddressProofId(id);
                setAddressProofIdError('');
            } else if (type == 7) {
                setCorresCountrId(id.id);
                setCorresStateName('');
                setCorresCityName('')
            } else if (type == 8) {
                setCorresStateId(id.id);
                setCorresStateName(id.name);
                setCorresStateError('');
            } else if (type == 9) {
                setCorresCityId(id.id);
                setCorresCityName(id.name);
                setCorresCityError('');
            } else if (type == 10) {
                setTaxPayingCountryId(id.id);
            } else if (type == 11) {
                setTaxProofId(id);
            } else if (type == 12) {
                setOtherCitizenCountry(id.id);
            } else if (type == 13) {
                setNationalityCountryId(id.id);
            }
        }
    }

    // handle applicable from / to date confirm
    function _handleApplicableFrom(date) {
        setApplicableFrom(date.string);
        setApplicableFromDate(new Date(date.date));
    }

    function _handleApplicableTo(date) {
        setApplicableTo(date.string);
        setApplicableToDate(new Date(date.date));
    }

    // format Date -> YYYY-MM-DD for API
    function _formatDateForApi(dateObj) {
        let d = new Date(dateObj);
        let year = d.getFullYear();
        let month = String(d.getMonth() + 1).padStart(2, '0');
        let day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // fields validation
    const _validateFields = () => {
        const addressRegex = /^[a-zA-Z0-9\s,'\-./#()]{3,100}$/;
        if (name.length == 0) {
            setNamerError('Please enter a name');
            nameRef.current.focus();
            return false;
        }
        if (/^[a-zA-Z .]+$/.test(name) == false) {
            setNameError('Enter a valid name')
            nameRef.current.focus();
            return false;
        }
        if (dateOfBirth.length == 0) {
            setDateOfBirthError('Please select your date of birth');
            return false;
        }
        if (indianCitizen == 2 && isNRI == true) {
            if (otherCitizenCountry == null) {
                setOtherCitizenCountryError('Please select Country of citizenship');
                return false;
            }
        }
        if (otherCountryTaxPayer == 1) {
            if (taxPayingCountryId == null) {
                setTaxPayingCountryError('Please select country to which tax is paid');
                return false;
            }
            if (taxProofId == null) {
                setTaxProofError('Please select tax proof');
                return false;
            }
            if (taxRefNumber?.length == 0 || taxRefNumber == null) {
                setTaxRefNumberError('Please provide tax ref. number');
                taxRefNumberRef.current?.focus();
                return false;
            }
        }
        if (occupationId == null) {
            setOccupationIdError('Please select your occupation');
            return false;
        }
        if (incomeSourceId == null) {
            setIncomeSourceIdError('Please select your income source');
            return false;
        }
        if (income.length == 0) {
            setIncomeError('Please provide your income information');
            incomeRef.current?.focus();
            return false;
        }
        if (income == 0) {
            setIncomeError('Please provide your income information');
            incomeRef.current?.focus();
            return false;
        }
        if (!nationalityCountryId) {
            setNationalityCountryError('Please select your nationality country');
            return false;
        }
        if (countryOfBirth.trim().length == 0) {
            setCountryOfBirthError('Please enter your country of birth');
            countryOfBirthRef.current?.focus();
            return false;
        }
        if (placeOfBirth.trim().length == 0) {
            setPlaceOfBirthError('Please enter your place of birth');
            placeOfBirthRef.current?.focus();
            return false;
        } else if (placeOfBirth.trim().toLowerCase() === countryOfBirth.trim().toLowerCase()) {
            setPlaceOfBirthError('Place of birth cannot be same as country of birth');
            placeOfBirthRef.current?.focus();
            return false;
        }
        if (isNRI) {
            if (!applicableFromDate) {
                setApplicableFromError('Please select applicable from date');
                return false;
            }
            if (!applicableToDate) {
                setApplicableToError('Please select applicable to date');
                return false;
            } else if (applicableToDate < applicableFromDate) {
                setApplicableToError('Applicable to date cannot be before applicable from date');
                return false;
            }
            if (tinNumber.trim().length == 0) {
                setTinNumberError('Please enter your TIN number');
                tinNumberRef.current?.focus();
                return false;
            }
        }
        if (isKycComplaint == false) {
            if (pan.length == 0) {
                setPanError(`Please upload a photo of your PAN card`);
                return false;
            }
            if (userImage.length == 0) {
                setUserImageError('Please upload your photograph');
                return false;
            }
            if (signature.length == 0) {
                setSignatureError('Please upload a clear image of your signature');
                return false;
            }
            if (fatherName.length == 0) {
                setFatherNameError(`Please provide your father's name`);
                fatherNameRef.current.focus();
                return false;
            }
            if (fatherName.length < 2) {
                setFatherNameError('Please enter a name with at least 2 characters');
                fatherNameRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z .]+$/.test(fatherName) == false) {
                setFatherNameError('Please enter a name with at least 2 characters');
                fatherNameRef.current.focus();
                return false;
            }
            if (motherName.length == 0) {
                setMotherNameError(`Please provide your mother's name`);
                motherNameRef.current.focus();
                return false;
            }
            if (motherName.length < 2) {
                setMotherNameError('Please enter a name with at least 2 characters');
                motherNameRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z .]+$/.test(motherName) == false) {
                setMotherNameError('Enter a valid mother name');
                motherNameRef.current.focus();
                return false;
            }
        }
        if (countryId == null) {
            setCountryError('Please select your country');
            return false;
        }
        if (addressLine1.length == 0) {
            setAddressLine1Error('Please enter your address');
            address1Ref.current?.focus();
            return false;
        }
        if (!addressRegex.test(addressLine1)) {
            setAddressLine1Error('Please enter valid address');
            address1Ref.current?.focus();
            return false;
        }
        if (addressLine2.length == 0) {
            setAddressLine2Error('Please enter your address');
            address2Ref.current.focus();
            return false;
        }
        if (!addressRegex.test(addressLine2)) {
            setAddressLine2Error('Please enter valid address');
            address2Ref.current.focus();
            return false;
        }
        if (stateId == null) {
            setStateError('Please select your state');
            return false;
        }
        if (cityId == null) {
            setCityError('Please select your city');
            return false;
        }
        if (pincode.length == 0) {
            setPincodeError('Please enter your pincode');
            pincodeRef.current?.focus();
            return false;
        }
        if (differentCorrespondenceAddress == true || isNRI == true) {
            if (corresCountrId == null) {
                setCorresCountryIdError(isNRI ? 'Please select Overseas country' : 'Please select your country');
                return false;
            }
            if (corresAddressLine1.length == 0) {
                setCorresAddressLine1Error('Please enter your address');
                corresAddressLine1Ref.current?.focus();
                return false;
            }
            if (!addressRegex.test(corresAddressLine1)) {
                setCorresAddressLine1Error('Please enter valid address');
                corresAddressLine1Ref.current?.focus();
                return false;
            }
            if (corresAddressLine2.length == 0) {
                setCorresAddressLine2Error('Please enter your address');
                corresAddressLine2Ref.current.focus();
                return false;
            }
            if (!addressRegex.test(corresAddressLine2)) {
                setCorresAddressLine2Error('Please enter valid address');
                corresAddressLine2Ref.current?.focus();
                return false;
            }
            if (corresCountrId == 251) {
                if (corresStateId == null) {
                    setCorresStateError('Please select your state');
                    return false;
                }
                if (corresCityId == null) {
                    setCorresCityError('Please select your city');
                    return false;
                }
            } else {
                if (corresStateName?.length == 0) {
                    setCorresStateError('Please enter your state');
                    corresStateRef?.current?.focus();
                    return false;
                }
                if (!addressRegex.test(corresStateName)) {
                    setCorresStateError('Please enter valid state');
                    corresStateRef?.current?.focus();
                    return false;
                }
                if (corresCityName?.length == 0) {
                    setCorresCityError('Please enter your city');
                    corresCityRef?.current?.focus();
                    return false;
                }
                if (!addressRegex.test(corresCityName)) {
                    setCorresCityError('Please enter valid city');
                    corresCityRef?.current?.focus();
                    return false;
                }
            }
            if (corresPinCode.length == 0) {
                setCorresPinCodeError('Please enter your pincode');
                corresPinCodeRef.current?.focus();
                return false;
            }
        }


        // if (addressProofId == null) {
        //     setAddressProofIdError('Please select your address proof');
        //     return false;
        // }
        // if (proofNumber.length == 0) {
        //     setProofNumberError('Please enter your proof number');
        //     proofNumberRef.current?.focus();
        //     return false;
        // }
        // if (frontSideDoc.length == 0) {
        //     setFrontSideDocError('Please upload your Adress proof front side');
        //     return false;
        // }
        // if (backSideDoc.length == 0) {
        //     setBackSideDocError('Please uplpoad your Address proof back side');
        //     return false;
        // }
        return true;
    }

    // API - getting details
    const _getDetails = async () => {

        try {
            await _getCountry();
            await _getState();

            let signup_progress = await _getSignupProgress();
            console.log('signup_progress |', JSON.stringify(signup_progress));

            let kyc_data = signup_progress?.data?.kyc_data;
            setSignupProgress(signup_progress?.data);

            setIsKycComplaint(kyc_data?.is_kyc_compliant);
            setName(kyc_data?.name ?? '');
            setDateOfBirth(kyc_data?.dob ?? '');
            if (kyc_data?.gender_id != null) setGender(kyc_data?.gender_id);
            if (kyc_data?.marital_status_id != null) setMartialStatus(kyc_data?.marital_status_id);
            if (kyc_data?.is_indian_citizen != null) setIndianCitizen(kyc_data?.is_indian_citizen == true ? 1 : 2);
            setIsNRI(kyc_data?.is_nri ? kyc_data?.is_nri : false);
            if (kyc_data?.is_nri == true) {
                setOtherCountryTaxPayer(1);
                setCorresCountrId(null);
            } else {
                if (kyc_data?.is_indian_tax_payer != null) setOtherCountryTaxPayer(kyc_data?.is_indian_tax_payer == true ? 2 : 1);
            }
            if (kyc_data?.tax_payer_other_country == true) {
                setTaxProofId(kyc_data?.reference_proof_id ?? null);
                setTaxRefNumber(kyc_data?.tax_reference_number ?? '');
                setTaxPayingCountryId(kyc_data?.tax_country_id ?? null);
            }
            setOccupationId(kyc_data?.occupation_id);
            setIncomeSourceId(kyc_data?.income_source_id);
            setIncome(kyc_data?.anual_income ?? '');
            if (kyc_data?.is_kyc_compliant == false) {
                setPan(kyc_data?.identity_proof_url ?? '');
                setUserImage(kyc_data?.photo_proof_url ?? '');
                setSignature(kyc_data?.signature_proof_url ?? '');
                setFatherName(kyc_data?.father_name ?? '');
                setMotherName(kyc_data?.mother_name ?? '');
            }
            setCountryId(kyc_data?.address?.permanent_address?.country_id ?? 251);
            setAddressLine1(kyc_data?.address?.permanent_address?.address_line1 ?? '');
            setAddressLine2(kyc_data?.address?.permanent_address?.address_line2 ?? '');
            setStateId(kyc_data?.address?.permanent_address?.state_id);
            setStateName(kyc_data?.address?.permanent_address?.state ?? '');
            setCityId(kyc_data?.address?.permanent_address?.city_id);
            setCity(kyc_data?.address?.permanent_address?.city ?? '');
            setPincode(kyc_data?.address?.permanent_address?.pincode ?? '');
            setDifferentCorrespondenceAddress(kyc_data?.is_same_corresponding_address != null ? !kyc_data?.is_same_corresponding_address : false)
            if (kyc_data?.is_same_corresponding_address != true && (Object?.keys(kyc_data?.address?.corresponding_address ?? [])?.length != 0)) {
                setCorresCountrId(kyc_data?.address?.corresponding_address?.country_id);
                setCorresAddressLine1(kyc_data?.address?.corresponding_address?.address_line1 ?? '');
                setCorresAddressLine2(kyc_data?.address?.corresponding_address?.address_line2 ?? '');
                setCorresStateId(kyc_data?.address?.corresponding_address?.state_id);
                setCorresStateName(kyc_data?.address?.corresponding_address?.state ?? '');
                setCorresCityId(kyc_data?.address?.corresponding_address?.city_id);
                setCorresCityName(kyc_data?.address?.corresponding_address?.city ?? '');
                setCorresPinCode(kyc_data?.address?.corresponding_address?.pincode ?? '');
            }

            setTimeout(() => {
                setScreenLoading(false);
            }, 1000);
        } catch (error) {
            console.log('personal details catch error |', error);
        }
    }

    // API - update details
    const _updateDetails = async () => {
        let is_valid = _validateFields();

        if (is_valid) {
            let is_get = false;
            let api = 'kyc/update-details';
            let personal_data = {
                name: name,
                dob: dateOfBirth,
                gender_id: gender,
                is_indian_citizen: indianCitizen == 1 ? true : false,
                annual_income: income,
                occupation_id: occupationId,
                marital_status_id: martialStatus,
                income_source_id: incomeSourceId,
                is_indian_tax_payer: (otherCountryTaxPayer == 2) ? true : false,
                reference_proof_id: (otherCountryTaxPayer == 2) ? null : taxProofId,
                tax_reference_number: (otherCountryTaxPayer == 2) ? null : taxRefNumber,
                tax_country_id: (otherCountryTaxPayer == 2) ? null : taxPayingCountryId,
                nationality_country_id: nationalityCountryId,
                country_of_birth: countryOfBirth.trim(),
                place_of_birth_city: placeOfBirth.trim(),
            };

            if (isNRI == true && indianCitizen == 2) {
                personal_data.country_id = otherCitizenCountry;
            }

            if (isNRI == true) {
                personal_data.tax_residency_from_date = _formatDateForApi(applicableFromDate);
                personal_data.tax_residency_to_date = _formatDateForApi(applicableToDate);
                personal_data.tax_id_type = tinNumber.trim();
            }

            if (isKycComplaint == false) {
                personal_data.identity_proof_url = pan;
                personal_data.signature_proof_url = signature;
                personal_data.photo_proof_url = userImage;
                personal_data.father_name = fatherName;
                personal_data.mother_name = motherName;
            }
            let permanent_address = {
                address_line1: addressLine1,
                address_line2: addressLine2,
                pincode: pincode,
                country_id: countryId,
                city: city,
                state_name: stateName,
                state_id: stateId,
                city_id: cityId
            }

            let corresponding_address = {};
            if (differentCorrespondenceAddress || isNRI == true) {
                corresponding_address.address_line1 = corresAddressLine1;
                corresponding_address.address_line2 = corresAddressLine2;
                corresponding_address.pincode = corresPinCode;
                corresponding_address.country_id = corresCountrId;
                corresponding_address.city = corresCityName;
                corresponding_address.state_name = corresStateName;
                corresponding_address.state_id = corresCountrId == 251 ? corresStateId : null;
                corresponding_address.city_id = corresCountrId == 251 ? corresCityId : null;
            };

            let params = {
                personal_data: personal_data,
                address: {
                    permanent_address: permanent_address,
                    corresponding_address: corresponding_address,
                    is_same_corresponding_address: isNRI == true ? false : !differentCorrespondenceAddress
                }
            };

            try {
                Keyboard.dismiss();
                setApiLoading(true);
                let response = await Service(is_get, api, params, undefined, true);
                console.log(api, 'response |', response, params);

                if (response.status_code == 200) {
                    await _getSignupProgress();
                    navigation.replace('reviewDetails');
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
                setApiLoading(false);
            } catch (error) {
                console.log(api, 'catch error |', error);
            }
        }
    }

    // API - get country data
    async function _getCountry() {
        let is_get = true;
        let api = 'general/countries';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                await Store.dispatch({ type: 'UPDATE_COUNTRY_DATA', payload: response.data.countries_for_address });
                setCountryData(response.data.countries_for_address ?? []);
                setOverseasCountry(response.data.countries ?? []);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }
    }

    // API - get state data
    async function _getState() {
        let is_get = true;
        let api = 'general/states';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setStateData(response.data);
                setCorresStateData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }

    };

    // API - get city data
    async function _getCityList(state_id, type) {
        let is_get = false;
        let api = 'general/cities';
        let params = {
            state_id: state_id
        };
        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                if (type == 1) {
                    setCityData(response.data);
                } else {
                    setCorresCityData(response.data);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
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
                {
                    (!screenLoading) && (
                        <CustomHeader type={1}
                            isV2={true}
                            isHideIcon={signupProgress?.kyc_data?.status === 'PAN_ADDED'}
                            onBack={_handleBack}
                            label={"Personal Details"} />
                    )
                }

                {
                    (screenLoading) ? (
                        <View style={[Styles.flexOne, Styles.spaceBetween, Styles.alignItemsCenter]}>
                            <Image source={require('../../../Assets/images/logo.png')}
                                resizeMode={'contain'}
                                style={[Styles.width84, Styles.height75, Styles.marginTop40]} />

                            <Image source={require('../../../Assets/images/rotating-loader.gif')}
                                resizeMode={'contain'}
                                style={[Styles.width155, Styles.height120]} />

                            <View style={[Styles.row, Styles.center, Styles.marginBottom16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize20, Styles.lineHeight22, Styles.colorBlack]}>
                                    Fetching Details
                                </Text>

                                <Image source={require('../../../Assets/images/spinning-loader.gif')}
                                    resizeMode={'contain'}
                                    style={[Styles.heightWidth40]} />
                            </View>
                        </View>
                    ) : (
                        <View style={[Styles.flexOne]}>
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={[Styles.marginTop16]}>

                                {/* step bar */}
                                <View style={[Styles.paddingHorizontal16, Styles.marginBottom16]}>
                                    <KYCStepProgressCard totalStep={isKycComplaint ? 3 : 4}
                                        currentStep={1} />
                                </View>

                                <View style={[Styles.paddingHorizontal16]}>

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
                                        returnKeyType={'next'}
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

                                    <DatePicker label={'Date of birth*'}
                                        isV2={true}
                                        maxDate={maxDate}
                                        value={dateOfBirth}
                                        error={dateOfBirthError}
                                        onConfirm={_handleDate} />

                                    <RadioGroup data={userGeneralData?.genders}
                                        type={1}
                                        wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                                        label={"Your gender*"}
                                        addMargin={true}
                                        selectedItem={gender}
                                        onSelectItem={_handleSelectItem} />

                                    <RadioGroup data={userGeneralData?.marital_statuses}
                                        type={2}
                                        wrapperStyle={[{ paddingHorizontal: 0 }]}
                                        label={"Your marital status*"}
                                        addMargin={true}
                                        selectedItem={martialStatus}
                                        onSelectItem={_handleSelectItem} />
                                </View>

                                <View style={[Styles.borderBottomColorLiteGrey, Styles.borderBottomWidth1, Styles.marginTop24, Styles.marginBottom24]} />

                                <View style={[Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginBottom16]}>
                                        Nationality, Tax & Source
                                    </Text>

                                    {
                                        (isNRI == true) && (
                                            <RadioGroup data={YES_NO}
                                                type={3}
                                                wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                                                label={"Are you an Indian citizen?*"}
                                                addMargin={true}
                                                selectedItem={indianCitizen}
                                                onSelectItem={_handleSelectItem} />
                                        )
                                    }

                                    {
                                        (indianCitizen == 2 && isNRI) && (
                                            <Dropdown label={'Country of citizenship*'}
                                                isV2={true}
                                                type={'country'}
                                                data={countryData}
                                                selectedId={otherCitizenCountry}
                                                placeholder={'Select'}
                                                error={otherCitizenCountryError}
                                                onSelect={(data, status) => _handleDropdown(data, status, 12)} />
                                        )
                                    }

                                    {
                                        (isNRI == true) && (
                                            <RadioGroup data={YES_NO}
                                                type={4}
                                                wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                                                label={"Are you a tax-paying resident in any other country?*"}
                                                addMargin={true}
                                                selectedItem={otherCountryTaxPayer}
                                                onSelectItem={_handleSelectItem} />
                                        )
                                    }

                                    {
                                        (otherCountryTaxPayer == 1) && (
                                            <View>
                                                <Dropdown label={'Tax paying country*'}
                                                    isV2={true}
                                                    type={'country'}
                                                    data={countryData}
                                                    selectedId={taxPayingCountryId}
                                                    placeholder={'Select'}
                                                    error={taxPayingCountryError}
                                                    onSelect={(data, status) => _handleDropdown(data, status, 10)} />

                                                <Dropdown label={'Tax proof*'}
                                                    isV2={true}
                                                    type={'taxProof'}
                                                    data={userGeneralData.fatca_verification}
                                                    selectedId={taxProofId}
                                                    placeholder={'Select'}
                                                    error={taxProofError}
                                                    updateModalStatus={_handleProofModal}
                                                    onSelect={(data, status) => _handleDropdown(data, status, 11)} />

                                                <CustomInputV2 id={'taxRefNumber'}
                                                    label={'Tax Reference number*'}
                                                    placeholder={'AYHE12345'}
                                                    value={taxRefNumber}
                                                    autoCapitalize='characters'
                                                    focusId={focusId}
                                                    editable={true}
                                                    inputRef={taxRefNumberRef}
                                                    placeholderTextColor={COLORS.LAVENDER_GREY}
                                                    returnKeyType={'done'}
                                                    keyboardType={'default'}
                                                    secureTextEntry={false}
                                                    autoCompleteType={'off'}
                                                    selectionColor={COLORS.GREY}
                                                    error={taxRefNumberError}
                                                    maxLength={null}
                                                    onFocus={() => setFocusId('taxRefNumber')}
                                                    onEndEditing={() => setFocusId('')}
                                                    onSubmitEditing={() => taxRefNumberRef.current?.blur()}
                                                    onChangeText={value => {
                                                        setTaxRefNumber(value);
                                                    }} />
                                            </View>
                                        )
                                    }

                                    <Dropdown label={'Occupation*'}
                                        isV2={true}
                                        type={'occupation'}
                                        data={userGeneralData.occupation}
                                        selectedId={occupationId}
                                        placeholder={'Select'}
                                        error={occupationIdError}
                                        onSelect={(id, status) => _handleDropdown(id, status, 1)} />

                                    <Dropdown label={'Source of income*'}
                                        isV2={true}
                                        type={'incomeSource'}
                                        data={userGeneralData.source_of_wealths}
                                        selectedId={incomeSourceId}
                                        placeholder={'Select'}
                                        error={incomeSourceIdError}
                                        onSelect={(id, status) => _handleDropdown(id, status, 2)} />

                                    <AmountTextInput id={'income'}
                                        label={'Annual income*'}
                                        placeHolder={'1,80,000'}
                                        isV2={true}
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
                                        onFocus={() => setFocusId('income')}
                                        onEndEditing={() => setFocusId('')}
                                        onSubmitEditing={() => incomeRef.current?.blur()}
                                        onChangeText={value => {
                                            setIncome(value);
                                        }} />

                                    {/* nationality country */}
                                    <Dropdown label={'Nationality country*'}
                                        isV2={true}
                                        type={'country'}
                                        data={countryData}
                                        selectedId={nationalityCountryId}
                                        placeholder={'Select'}
                                        error={nationalityCountryError}
                                        onSelect={(item, status) => _handleDropdown(item, status, 13)} />

                                    {/* country of birth */}
                                    <CustomInputV2 id={'countryOfBirth'}
                                        label={'Country of birth*'}
                                        placeholder={'India'}
                                        value={countryOfBirth}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        editable={true}
                                        inputRef={countryOfBirthRef}
                                        placeholderTextColor={COLORS.LAVENDER_GREY}
                                        returnKeyType={'next'}
                                        keyboardType={'default'}
                                        secureTextEntry={false}
                                        autoCompleteType={'off'}
                                        selectionColor={COLORS.GREY}
                                        error={countryOfBirthError}
                                        maxLength={null}
                                        onFocus={() => setFocusId('countryOfBirth')}
                                        onEndEditing={() => setFocusId('')}
                                        onSubmitEditing={() => placeOfBirthRef.current?.focus()}
                                        onChangeText={value => {
                                            setCountryOfBirth(value);
                                        }} />

                                    {/* place of birth */}
                                    <CustomInputV2 id={'placeOfBirth'}
                                        label={'Place of birth*'}
                                        placeholder={'Mumbai'}
                                        value={placeOfBirth}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        editable={true}
                                        inputRef={placeOfBirthRef}
                                        placeholderTextColor={COLORS.LAVENDER_GREY}
                                        returnKeyType={'done'}
                                        keyboardType={'default'}
                                        secureTextEntry={false}
                                        autoCompleteType={'off'}
                                        selectionColor={COLORS.GREY}
                                        error={placeOfBirthError}
                                        maxLength={null}
                                        onFocus={() => setFocusId('placeOfBirth')}
                                        onEndEditing={() => setFocusId('')}
                                        onSubmitEditing={() => placeOfBirthRef.current?.blur()}
                                        onChangeText={value => {
                                            setPlaceOfBirth(value);
                                        }} />

                                    {
                                        isNRI && (
                                            <Fragment>
                                                {/* applicable from */}
                                                <DatePicker label={'Applicable from*'}
                                                    isV2={true}
                                                    value={applicableFrom}
                                                    maxDate={applicableToDate ?? undefined}
                                                    error={applicableFromError}
                                                    onConfirm={_handleApplicableFrom} />

                                                {/* applicable to */}
                                                <DatePicker label={'Applicable to*'}
                                                    isV2={true}
                                                    value={applicableTo}
                                                    minDate={applicableFromDate ?? undefined}
                                                    error={applicableToError}
                                                    onConfirm={_handleApplicableTo} />

                                                {/* TIN number */}
                                                <CustomInputV2 id={'tinNumber'}
                                                    label={'TIN number*'}
                                                    placeholder={'Enter TIN number'}
                                                    value={tinNumber}
                                                    autoCapitalize='characters'
                                                    focusId={focusId}
                                                    editable={true}
                                                    inputRef={tinNumberRef}
                                                    placeholderTextColor={COLORS.LAVENDER_GREY}
                                                    returnKeyType={'done'}
                                                    keyboardType={'default'}
                                                    secureTextEntry={false}
                                                    autoCompleteType={'off'}
                                                    selectionColor={COLORS.GREY}
                                                    error={tinNumberError}
                                                    maxLength={null}
                                                    onFocus={() => setFocusId('tinNumber')}
                                                    onEndEditing={() => setFocusId('')}
                                                    onSubmitEditing={() => tinNumberRef.current?.blur()}
                                                    onChangeText={value => {
                                                        setTinNumber(value);
                                                    }} />
                                            </Fragment>
                                        )
                                    }

                                    {
                                        (isKycComplaint == false) &&
                                        <Fragment>

                                            {/* upload pan card  */}
                                            <FileSelector label={"Upload PAN card image*(max. 5mb)"}
                                                isV2={true}
                                                type={3}
                                                fileName={pan}
                                                error={panError}
                                                docType={'image'}
                                                wrapperStyle={[{ paddingHorizontal: 0 }]}
                                                onRemoveDoc={() => setPan('')}
                                                onToastError={_handleToastError}
                                                onSelect={_handleFileSelect} />

                                            {/* upload photo */}
                                            <FileSelector label={"Upload your photo*(max. 5mb)"}
                                                isV2={true}
                                                type={4}
                                                fileName={userImage}
                                                error={userImageError}
                                                docType={'image'}
                                                wrapperStyle={[{ paddingHorizontal: 0 }]}
                                                onRemoveDoc={() => setUserImage('')}
                                                onToastError={_handleToastError}
                                                onSelect={_handleFileSelect} />

                                            {/* upload signature */}
                                            <FileSelector label={"Upload your signature*(max. 5mb)"}
                                                isV2={true}
                                                type={5}
                                                fileName={signature}
                                                error={signatureError}
                                                docType={'image'}
                                                wrapperStyle={[{ paddingHorizontal: 0 }]}
                                                onRemoveDoc={() => setSignature('')}
                                                onToastError={_handleToastError}
                                                onSelect={_handleFileSelect} />
                                        </Fragment>

                                    }
                                </View>

                                {
                                    (isKycComplaint == false) && (
                                        <Fragment>
                                            <View style={[Styles.borderBottomColorLiteGrey, Styles.borderBottomWidth1, Styles.marginTop8, Styles.marginBottom24]} />

                                            <View style={[Styles.paddingHorizontal16]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginBottom16]}>
                                                    Parents Details
                                                </Text>

                                                <CustomInputV2 id={'fatherName'}
                                                    label={`Fathers name*`}
                                                    placeholder={'JOHN DOE'}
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
                                                    onFocus={() => setFocusId('fatherName')}
                                                    onEndEditing={() => setFocusId('')}
                                                    onSubmitEditing={() => { motherNameRef.current?.focus() }}
                                                    onChangeText={value => {
                                                        setFatherName(value);
                                                    }} />

                                                <CustomInputV2 id={'motherName'}
                                                    label={`Mothers name*`}
                                                    placeholder={'ANN JOHN'}
                                                    value={motherName}
                                                    autoCapitalize='words'
                                                    focusId={focusId}
                                                    editable={true}
                                                    inputRef={motherNameRef}
                                                    placeholderTextColor={COLORS.LAVENDER_GREY}
                                                    returnKeyType={'done'}
                                                    keyboardType={'default'}
                                                    secureTextEntry={false}
                                                    autoCompleteType={'off'}
                                                    selectionColor={COLORS.GREY}
                                                    error={motherNameError}
                                                    maxLength={null}
                                                    onFocus={() => setFocusId('motherName')}
                                                    onEndEditing={() => setFocusId('')}
                                                    onSubmitEditing={() => { motherNameRef.current?.blur() }}
                                                    onChangeText={value => {
                                                        setMotherName(value);
                                                    }} />
                                            </View>
                                        </Fragment>
                                    )
                                }

                                <View style={[Styles.borderBottomColorLiteGrey, Styles.borderBottomWidth1, Styles.marginTop8, Styles.marginBottom24]} />

                                <View style={[Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginBottom16]}>
                                        Address Details
                                    </Text>

                                    <Dropdown label={'Country*'}
                                        isV2={true}
                                        disabled={true}
                                        disbleClr={false}
                                        type={'country'}
                                        data={countryData}
                                        selectedId={countryId}
                                        placeholder={'Select'}
                                        error={countryError}
                                        onSelect={(id, status) => _handleDropdown(id, status, 3)} />

                                    <CustomInputV2 id={'address_line1'}
                                        label={'Address line 1*'}
                                        placeholder={'202, Apts, Jawahar Road.....'}
                                        value={addressLine1}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        inputRef={address1Ref}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => setFocusId('address_line1')}
                                        onEndEditing={() => setFocusId('')}
                                        onSubmitEditing={() => address2Ref?.current?.focus()}
                                        returnKeyType={'next'}
                                        autoCompleteType={'off'}
                                        error={addressLine1Error}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setAddressLine1(value);
                                        }} />

                                    <CustomInputV2 id={'address_line2'}
                                        label={'Address line 2*'}
                                        placeholder={'202, Apts, Jawahar Road.....'}
                                        value={addressLine2}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        inputRef={address2Ref}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => setFocusId('address_line2')}
                                        onEndEditing={() => setFocusId('')}
                                        onSubmitEditing={() => address2Ref?.current?.blur()}
                                        returnKeyType={'done'}
                                        autoCompleteType={'off'}
                                        error={addressLine2Error}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setAddressLine2(value);
                                        }} />

                                    <View style={[Styles.rowCenter]}>
                                        <View style={[Styles.flexOne, Styles.marginRight8]}>
                                            <Dropdown label={'State*'}
                                                isV2={true}
                                                type={'search-state'}
                                                data={stateData}
                                                placeholder={'Select'}
                                                selectedId={stateId}
                                                searchInput={true}
                                                selectedName={stateName}
                                                error={stateError}
                                                onSelect={(id, status) => _handleDropdown(id, status, 4)} />
                                        </View>

                                        <View style={[Styles.flexOne]}>
                                            <Dropdown label={'City*'}
                                                isV2={true}
                                                type={'search-city'}
                                                data={cityData}
                                                placeholder={'Select'}
                                                selectedId={cityId}
                                                searchInput={true}
                                                selectedName={city}
                                                disbleClr={true}
                                                error={cityError}
                                                onSelect={(id, status) => _handleDropdown(id, status, 5)} />
                                        </View>
                                    </View>

                                    <CustomInputV2 id={'pincode'}
                                        label={'Pincode*'}
                                        placeholder={'787878'}
                                        value={pincode}
                                        focusId={focusId}
                                        // editable={isKycComplaint == true ? true : false}
                                        // addressOpacity={isKycComplaint == true ? false : true}
                                        inputRef={pincodeRef}
                                        keyboardType={isNRI ? 'default' : 'numeric'}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => setFocusId('pincode')}
                                        onEndEditing={() => setFocusId('')}
                                        onSubmitEditing={() => pincodeRef.current?.blur()}
                                        returnKeyType={'done'}
                                        autoCompleteType={'off'}
                                        error={pincodeError}
                                        maxLength={6}
                                        onChangeText={value => {
                                            setPincode(value);
                                        }} />
                                    {
                                        (isNRI == true) ?
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginBottom16]}>
                                                Overseas address
                                            </Text>
                                            :
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => setDifferentCorrespondenceAddress(!differentCorrespondenceAddress)}
                                                style={[Styles.rowCenter, Styles.marginBottom24]}>
                                                <View style={[Styles.width24, Styles.marginRight8]}>
                                                    <Icon name={differentCorrespondenceAddress == true ? 'box-check' : 'box-uncheck'}
                                                        size={CONSTANTS.Width24}
                                                        color={COLORS.BLUE} />
                                                </View>
                                                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, { color: '#212121CC' }]}>
                                                    Have different correspondence addres
                                                </Text>
                                            </TouchableOpacity>
                                    }

                                    {
                                        (differentCorrespondenceAddress || isNRI == true) && (
                                            <View style={[Styles.paddingBottom20]}>
                                                <Dropdown label={'Country*'}
                                                    isV2={true}
                                                    type={'country'}
                                                    data={isNRI == true ? overseasCountry : countryData}
                                                    selectedId={corresCountrId}
                                                    placeholder={'Select'}
                                                    error={corresCountryIdError}
                                                    onSelect={(id, status) => _handleDropdown(id, status, 7)} />

                                                <CustomInputV2 id={'corres_address_line1'}
                                                    label={'Address line 1*'}
                                                    placeholder={'202, Apts, Jawahar Road.....'}
                                                    value={corresAddressLine1}
                                                    autoCapitalize='words'
                                                    focusId={focusId}
                                                    inputRef={corresAddressLine1Ref}
                                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                                    onFocus={() => setFocusId('corres_address_line1')}
                                                    onEndEditing={() => setFocusId('')}
                                                    onSubmitEditing={() => corresAddressLine2Ref?.current?.focus()}
                                                    returnKeyType={'next'}
                                                    autoCompleteType={'off'}
                                                    error={corresAddressLine1Error}
                                                    maxLength={null}
                                                    onChangeText={value => {
                                                        setCorresAddressLine1(value);
                                                    }} />

                                                <CustomInputV2 id={'corres_address_line2'}
                                                    label={'Address line 2*'}
                                                    placeholder={'202, Apts, Jawahar Road.....'}
                                                    value={corresAddressLine2}
                                                    autoCapitalize='words'
                                                    focusId={focusId}
                                                    inputRef={corresAddressLine2Ref}
                                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                                    onFocus={() => setFocusId('corres_address_line2')}
                                                    onEndEditing={() => setFocusId('')}
                                                    onSubmitEditing={() => (corresCountrId == 251) ? corresAddressLine2Ref?.current?.blur() : corresStateRef?.current?.focus()}
                                                    returnKeyType={(corresCountrId == 251) ? 'done' : 'next'}
                                                    autoCompleteType={'off'}
                                                    error={corresAddressLine2Error}
                                                    maxLength={null}
                                                    onChangeText={value => {
                                                        setCorresAddressLine2(value);
                                                    }} />

                                                {
                                                    (corresCountrId == 251) ?
                                                        <View style={[Styles.rowCenter]}>
                                                            <View style={[Styles.flexOne, Styles.marginRight8]}>
                                                                <Dropdown label={'State*'}
                                                                    isV2={true}
                                                                    type={'search-state'}
                                                                    data={corresStateData}
                                                                    placeholder={'Select'}
                                                                    selectedId={corresStateId}
                                                                    searchInput={true}
                                                                    selectedName={corresStateName}
                                                                    error={corresStateError}
                                                                    onSelect={(id, status) => _handleDropdown(id, status, 8)} />
                                                            </View>

                                                            <View style={[Styles.flexOne]}>
                                                                <Dropdown label={'City*'}
                                                                    isV2={true}
                                                                    type={'search-city'}
                                                                    data={corresCityData}
                                                                    placeholder={'Select'}
                                                                    selectedId={corresCityId}
                                                                    searchInput={true}
                                                                    selectedName={corresCityName}
                                                                    disbleClr={true}
                                                                    error={corresCityError}
                                                                    onSelect={(id, status) => _handleDropdown(id, status, 9)} />
                                                            </View>
                                                        </View>
                                                        :
                                                        <View>
                                                            <CustomInputV2 id={'state'}
                                                                label={'State*'}
                                                                placeholder={'state'}
                                                                value={corresStateName}
                                                                autoCapitalize='words'
                                                                focusId={focusId}
                                                                inputRef={corresStateRef}
                                                                placeholderTextColor={COLORS.LIGHT_GREY}
                                                                onFocus={() => setFocusId('state')}
                                                                onEndEditing={() => setFocusId('')}
                                                                onSubmitEditing={() => corresCityRef?.current?.focus()}
                                                                returnKeyType={'next'}
                                                                autoCompleteType={'off'}
                                                                error={corresStateError}
                                                                maxLength={null}
                                                                onChangeText={value => {
                                                                    setCorresStateName(value);
                                                                }} />
                                                            <CustomInputV2 id={'city'}
                                                                label={'City*'}
                                                                placeholder={'city'}
                                                                value={corresCityName}
                                                                autoCapitalize='words'
                                                                focusId={focusId}
                                                                inputRef={corresCityRef}
                                                                placeholderTextColor={COLORS.LIGHT_GREY}
                                                                onFocus={() => setFocusId('city')}
                                                                onEndEditing={() => setFocusId('')}
                                                                onSubmitEditing={() => corresPinCodeRef?.current?.focus()}
                                                                returnKeyType={'next'}
                                                                autoCompleteType={'off'}
                                                                error={corresCityError}
                                                                maxLength={null}
                                                                onChangeText={value => {
                                                                    setCorresCityName(value);
                                                                }} />
                                                        </View>
                                                }

                                                <CustomInputV2 id={'corres_pincode'}
                                                    label={'Pincode*'}
                                                    placeholder={'787878'}
                                                    value={corresPinCode}
                                                    focusId={focusId}
                                                    inputRef={corresPinCodeRef}
                                                    keyboardType={isNRI ? 'default' : 'numeric'}
                                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                                    onFocus={() => setFocusId('corres_pincode')}
                                                    onEndEditing={() => setFocusId('')}
                                                    onSubmitEditing={() => corresPinCodeRef.current?.blur()}
                                                    returnKeyType={'done'}
                                                    autoCompleteType={'off'}
                                                    error={corresPinCodeError}
                                                    maxLength={6}
                                                    onChangeText={value => {
                                                        setCorresPinCode(value);
                                                    }} />
                                            </View>
                                        )
                                    }

                                    {
                                        (isNRI && false) && (
                                            <View>
                                                <Dropdown label={'Address proof*'}
                                                    isV2={true}
                                                    type={'addressProof'}
                                                    data={userGeneralData?.individual_identity_proof}
                                                    selectedId={addressProofId}
                                                    placeholder={'Select'}
                                                    error={addressProofIdError}
                                                    onSelect={(id, status) => _handleDropdown(id, status, 6)} />

                                                <CustomInputV2 id={'proof_number'}
                                                    label={'Proof Number*'}
                                                    placeholder={'123456789'}
                                                    value={proofNumber}
                                                    focusId={focusId}
                                                    inputRef={proofNumberRef}
                                                    keyboardType={'numeric'}
                                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                                    onFocus={() => setFocusId('proof_number')}
                                                    onEndEditing={() => setFocusId('')}
                                                    onSubmitEditing={() => proofNumberRef.current?.blur()}
                                                    returnKeyType={'done'}
                                                    autoCompleteType={'off'}
                                                    error={proofNumberError}
                                                    onChangeText={value => {
                                                        setProofNumber(value);
                                                    }} />

                                                <FileSelector label={"Upload front side*(max. 5mb)"}
                                                    isV2={true}
                                                    type={1}
                                                    fileName={frontSideDoc}
                                                    docType={'image'}
                                                    error={frontSideDocError}
                                                    wrapperStyle={[{ paddingHorizontal: 0 }]}
                                                    onRemoveDoc={() => setFrontSideDoc('')}
                                                    onToastError={_handleToastError}
                                                    onSelect={_handleFileSelect} />

                                                <FileSelector label={"Upload back side*(max. 5mb)"}
                                                    isV2={true}
                                                    type={2}
                                                    fileName={backSideDoc}
                                                    docType={'image'}
                                                    error={backSideDocError}
                                                    wrapperStyle={[{ paddingHorizontal: 0 }]}
                                                    onRemoveDoc={() => setBackSideDoc('')}
                                                    onToastError={_handleToastError}
                                                    onSelect={_handleFileSelect} />
                                            </View>
                                        )
                                    }
                                </View>
                            </ScrollView>

                            <View style={[Styles.padding16]}>
                                <PrimaryButton label={'Save & Continue'}
                                    loading={apiLoading}
                                    btnStyle={[Styles.borderRadius10]}
                                    onPress={() => _updateDetails()} />
                            </View>
                        </View>
                    )
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}