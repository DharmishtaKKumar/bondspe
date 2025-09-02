/*
    File: address.js
    Description:  address details screen for kyc
    Author URL: https://evoqins.com
    Integration: @react-navigation/native,react-redux,react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, useEffect, Fragment } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Keyboard, Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { CustomTextInput, DatePicker, Dropdown, FileSelector, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';
import { Service } from '../../../Service';
import { Store } from '../../../Store';
import { _getSignupProgress, _formatDate } from '../../../Helper';

export default function Address(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const COUNTRY_LIST = useState([...Store.getState().Reducer.COUNTRY_LIST]);

    // useRef variables
    const addressOneRef = useRef();
    const addressTwoRef = useRef();
    const stateRef = useRef();
    const cityRef = useRef();
    const pincodeRef = useRef();

    // useRef variables for corresponding address 
    const corresAddressOneRef = useRef();
    const corresAddressTwoRef = useRef();
    const corresStateRef = useRef();
    const corresCityRef = useRef();
    const corresPincodeRef = useRef();

    // useRef variables for addressProof 
    const addressProofRef = useRef();
    const proofNumberRef = useRef();

    //useState variables
    const [isKycComplaint, setKycComplaint] = useState(props.route.params.status);
    const [userGeneralData, setUserGeneralData] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [indianTaxPayer, setIndianTaxPayer] = useState(true);

    // useState variables for address 
    const [taxPayingCountryId, setTaxPayingCountryId] = useState('');
    const [countryName, setCountryName] = useState('');
    const [countryError, setCountryError] = useState('');
    const [countryCode, setCountryCode] = useState('');
    const [addressOne, setAddressOne] = useState('');
    const [addressOneError, setAddressOneError] = useState('');
    const [addressTwo, setAddressTwo] = useState('');
    const [addressTwoError, setAddressTwoError] = useState('');
    const [stateId, setStateId] = useState(null);
    const [cityId, setCityId] = useState(null);
    const [stateError, setStateError] = useState('');
    const [stateName, setStateName] = useState('');
    const [city, setCity] = useState('');
    const [cityError, setCityError] = useState('');
    const [pincode, setPincode] = useState('');
    const [pincodeError, setPincodeError] = useState('');
    const [focusId, setFocusId] = useState('');


    //correspondence address useState variables
    const [correspondenceAddress, setCorrespondenceAddress] = useState(false);
    const [corresCountry, setCorresCountry] = useState(null);
    const [corresCountryError, setCorresCountryError] = useState('');
    const [corresAddressOne, setCorresAddressOne] = useState('');
    const [corresAddressOneError, setCorresAddressOneError] = useState('');
    const [corresAddressTwo, setCorresAddressTwo] = useState('');
    const [corresAddressTwoError, setCorresAddressTwoError] = useState('');
    const [corresState, setCorresState] = useState(null);
    const [corresStateName, setCorresStateName] = useState('');
    const [corresCityId, setCorresCityId] = useState(null);
    const [corresStateError, setCorresStateError] = useState('');
    const [corresCity, setCorresCity] = useState('');
    const [corresCityError, setCorresCityError] = useState('');
    const [corresPincode, setCorresPincode] = useState('');
    const [corresPincodeError, setCorresPincodeError] = useState('');

    //address proof useState variables
    const [addressProofId, setAddressProofId] = useState(null);
    const [addressProofIdError, setAddressProofIdError] = useState('');
    const [proofNumber, setProofNumber] = useState('');
    const [proofNumberError, setProofNumberError] = useState('');
    const [issueDate, setIssueDate] = useState('');
    const [issueDateError, setIssueDateError] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [expiryDateError, setExpiryDateError] = useState('');

    //document upload useState variables
    const [frontSideDoc, setFrontSideDoc] = useState('');
    const [frontSideDocError, setFrontSideDocError] = useState('')
    const [backSideDoc, setBackSideDoc] = useState('');
    const [backSideDocError, setBackSideDocError] = useState('');
    const [countryData, setCountryData] = useState([]);
    const [stateData, setStateData] = useState([]);
    const [cityData, setCityData] = useState([]);
    const [corresCityData, setCorresCityData] = useState([]);

    // get initial user general data
    useEffect(() => {
        _getCountry();
        _getState();
        let general_info = Store.getState().Reducer.USER_KYC_DATA;
        setUserGeneralData(general_info);
    }, []);

    // initial set data
    useEffect(() => {
        setKycComplaint(SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant);
        setTaxPayingCountryId(SIGNUP_PROGRESS_DATA.kyc_data.tax_country_id);
        setIndianTaxPayer(SIGNUP_PROGRESS_DATA.kyc_data.is_indian_tax_payer);
        // if (SIGNUP_PROGRESS_DATA.kyc_data.country != 'India') {
        //     setCorresCountry(SIGNUP_PROGRESS_DATA.kyc_data.country_code);
        // } else {
        //     setCorresCountry(SIGNUP_PROGRESS_DATA.kyc_data.tax_country_id);
        // }
        if (SIGNUP_PROGRESS_DATA.kyc_data.is_indian_tax_payer == false) {
            setCorresCountry(SIGNUP_PROGRESS_DATA.kyc_data.tax_country_id);
        }

        if (SIGNUP_PROGRESS_DATA.current_step > 2 && isKycComplaint == true) {
            setCountryName(SIGNUP_PROGRESS_DATA.kyc_data.country);
            setAddressOne(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.address_line1);
            setAddressTwo(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.address_line2);
            setStateId(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.state_id);
            setCityId(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.city_id);

            // if (SIGNUP_PROGRESS_DATA.kyc_data.country_code == 251) {
            //     let state_id = SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.state_id
            //     _getCityList(state_id, 1);
            //     setStateId(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.state_id);
            //     setCityId(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.city_id);
            // }

            setStateName(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.state);
            setCity(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.city);
            setPincode(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.pincode);
            if (SIGNUP_PROGRESS_DATA.kyc_data.is_same_corresponding_address == false) {
                // setCorrespondenceAddress(true);
                // setCorresCountry(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.country_id ? SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.country_id : 251);
                setCorresAddressOne(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.address_line1);
                setCorresAddressTwo(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.address_line2);
                setCorresStateName(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.state)
                setCorresCity(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.city);
                setCorresPincode(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.pincode);

                if (SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.country_id == 251) {
                    let corres_state_id = SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.state_id
                    _getCityList(corres_state_id, 2);
                    setCorresState(corres_state_id);
                    setCorresCityId(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.city_id);
                }


            }
            // setAddressProofId(SIGNUP_PROGRESS_DATA.kyc_data.address_proof.proof_id);
            // setProofNumber(SIGNUP_PROGRESS_DATA.kyc_data.address_proof.proof_number);
            // setFrontSideDoc(SIGNUP_PROGRESS_DATA.kyc_data.address_proof.address_proof_url);
            // setBackSideDoc(SIGNUP_PROGRESS_DATA.kyc_data.address_proof.proof_back);
            // setIssueDate(SIGNUP_PROGRESS_DATA.kyc_data.address_proof.issue_date);
            // setExpiryDate(SIGNUP_PROGRESS_DATA.kyc_data.address_proof.expiry_date);
        } else if (isKycComplaint == false) {
            setCountryName(SIGNUP_PROGRESS_DATA.kyc_data.country);
            setAddressOne(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.address_line1);
            setStateId(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.state_id);
            setCityId(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.city_id);
            setStateName(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.state);
            setCity(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.city);
            setPincode(SIGNUP_PROGRESS_DATA.kyc_data.address.permanent_address.pincode);
            if (SIGNUP_PROGRESS_DATA.kyc_data.is_same_corresponding_address == false) {
                setCorresAddressOne(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.address_line1);
                setCorresAddressTwo(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.address_line2);
                setCorresStateName(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.state)
                setCorresCity(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.city);
                setCorresPincode(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.pincode);

                if (SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.country_id == 251) {
                    let corres_state_id = SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.state_id
                    _getCityList(corres_state_id, 2);
                    setCorresState(corres_state_id);
                    setCorresCityId(SIGNUP_PROGRESS_DATA.kyc_data.address.corresponding_address.city_id);
                }
            }
        }
    }, [SIGNUP_PROGRESS_DATA]);



    // clear address one error
    useEffect(() => {
        setAddressOneError('');
    }, [addressOne])

    // clear address two error
    useEffect(() => {
        setAddressTwoError('');
    }, [addressTwo])

    // clear state error
    useEffect(() => {
        setStateError('');
    }, [stateName]);

    // clear city error
    useEffect(() => {
        setCityError('');
    }, [city]);

    // clear pin code error
    useEffect(() => {
        setPincodeError('');
    }, [pincode]);

    // clear corresponding county error
    useEffect(() => {
        setCorresCountryError('');
    }, [corresCountry]);

    // clear corresponding address one error
    useEffect(() => {
        setCorresAddressOneError('');
    }, [corresAddressOne]);

    // clear corresponding address two error
    useEffect(() => {
        setCorresAddressTwoError('');
    }, [corresAddressTwo]);

    // clear corresponding state error
    useEffect(() => {
        setCorresStateError('');
    }, [corresStateName, corresState]);

    // clear corresponding city error
    useEffect(() => {
        setCorresCityError('');
    }, [corresCity, corresCityId]);

    // clear corresponding pin error
    useEffect(() => {
        setCorresPincodeError('');
    }, [corresPincode]);

    // clear voter id error
    useEffect(() => {
        setProofNumberError('');
    }, [proofNumber]);

    // clear date issue  error
    useEffect(() => {
        setIssueDateError('')
    }, [issueDate]);

    // clear expiry date error
    useEffect(() => {
        setExpiryDateError('')
    }, [expiryDate]);

    // clear DOB date error
    useEffect(() => {
        setFrontSideDocError('')
    }, [frontSideDoc]);

    useEffect(() => {
        setAddressProofIdError('');
    }, [addressProofId]);

    useEffect(() => {
        setIssueDateError('')
    }, [issueDate]);
    // clear address doc error
    useEffect(() => {
        setBackSideDocError('')
    }, [backSideDoc]);

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    //validating the fields
    const validateFields = () => {

        if (isKycComplaint == true) {
            if (addressOne.length == 0) {
                setAddressOneError('Please provide your address details');
                addressOneRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(addressOne) == false) {
                setAddressOneError('Please enter a valid address');
                addressOneRef.current.focus();
                return false;
            }

            if (addressTwo.length == 0) {
                setAddressTwoError('Please provide your additional address details');
                addressTwoRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(addressTwo) == false) {
                setAddressTwoError('Please enter a valid address');
                addressTwoRef.current.focus();
                return false;
            }
        }

        if (taxPayingCountryId == null) {       // validation on permanent country is INDIA
            if (stateId === null) {
                setStateError('Please select your state');
                return false;
            };
            if (cityId === null && city.trim().length === 0) {
                setCityError('Please select your city');
                return false;
            };
        } else {
            if (stateName.trim().length === 0) {
                setStateError('Please provide your state name');
                setTimeout(() => {
                    if (stateRef.current) {
                        stateRef.current.focus();
                    }
                }, 700);
                return false;
            };
            if (city.trim().length === 0) {
                setCityError('Please provide your city name');
                setTimeout(() => {
                    if (cityRef.current) {
                        cityRef.current.focus();
                    }
                }, 700);
                return false;
            };
        };

        if (pincode.length == 0) {
            setPincodeError((taxPayingCountryId == 251 || taxPayingCountryId == null) ? 'Provide your PIN code.' : 'Provide your ZIP code.');
            pincodeRef.current.focus();
            return false;
        }
        if (/^[1-9][0-9]{5}$/.test(pincode) == false && taxPayingCountryId == 251) {
            setPincodeError('Enter a valid PIN code');
            pincodeRef.current.focus();
            return false;
        }

        // correspondence address validation
        // if (correspondenceAddress == true) {

        //     if (corresAddressOne.length == 0) {
        //         setCorresAddressOneError('Address line 1 is required');
        //         corresAddressOneRef.current.focus();
        //         return false;
        //     }

        //     if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(corresAddressOne) == false) {
        //         setCorresAddressOneError('Please enter a valid address');
        //         addressOneRef.current.focus();
        //         return false;
        //     }
        //     if (corresAddressTwo.length == 0) {
        //         setCorresAddressTwoError('Address line 2 is required');
        //         corresAddressTwoRef.current.focus();
        //         return false;
        //     }
        //     if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(corresAddressTwo) == false) {
        //         setCorresAddressTwoError('Please enter a valid address');
        //         corresAddressTwoRef.current.focus();
        //         return false;
        //     }
        //     if (corresCountry == 251) {
        //         if (corresState == null) {
        //             setCorresStateError('State is required');
        //             return false;
        //         };
        //         if (corresCityId == null && corresCity.trim().length == 0) {
        //             setCorresCityError('City is required');
        //             return false;
        //         };
        //     } else {
        //         if (corresStateName.trim().length == 0) {
        //             setCorresStateError('State is required');
        //             setTimeout(() => {
        //                 if (corresStateRef.current) {
        //                     corresStateRef.current.focus();
        //                 }
        //             }, 700);
        //             return false;
        //         };
        //         if (corresCity.trim().length == 0) {
        //             setCorresCityError('City is required');
        //             setTimeout(() => {
        //                 if (corresCityRef.current) {
        //                     corresCityRef.current.focus();
        //                 }
        //             }, 700);
        //             return false;
        //         };
        //     };

        //     if (/^\s*[a-zA-Z]{1}[0-9a-zA-Z][0-9a-zA-Z '-.=#/]*$/.test(corresCity) == false) {
        //         setCorresCityError('Please a valid city name');
        //         corresCityRef.current.focus();
        //         return false;
        //     }
        //     if (corresPincode.length == 0) {
        //         setCorresPincodeError('Pincode is required');
        //         corresPincodeRef.current.focus();
        //         return false;
        //     }
        //     if (/^[1-9][0-9]{5}$/.test(corresPincode) == false && corresCountry == 251) {
        //         setCorresPincodeError('Enter a valid pincode');
        //         corresPincodeRef.current.focus();
        //         return false;
        //     }
        // }
        //validation for overseas address
        if (SIGNUP_PROGRESS_DATA.kyc_data.tax_country_id != null) {
            if (corresAddressOne.length == 0) {
                setCorresAddressOneError('Address line 1 is required');
                corresAddressOneRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(corresAddressOne) == false) {
                setCorresAddressOneError('Please enter a valid address');
                addressOneRef.current.focus();
                return false;
            }
            if (corresAddressTwo.length == 0) {
                setCorresAddressTwoError('Address line 2 is required');
                corresAddressTwoRef.current.focus();
                return false;
            }
            if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(corresAddressTwo) == false) {
                setCorresAddressTwoError('Please enter a valid address');
                corresAddressTwoRef.current.focus();
                return false;
            }
            if (corresStateName.length == 0) {
                setCorresStateError('State name is required');
                return false;
            }
            if (corresCity.length == 0) {
                setCorresCityError('City name is required');
                return false;
            }
            if (corresPincode.length == 0) {
                setCorresPincodeError('Zipcode is required');
                corresPincodeRef.current.focus();
                return false;
            }

        }

        // if (isKycComplaint == false) {
        //     //address proof validation
        //     if (addressProofId == null) {
        //         setAddressProofIdError('Please select your address proof')
        //         setTimeout(() => {
        //             if (addressProofRef.current) {
        //                 addressProofRef.current.focus();
        //             }
        //         }, 700);

        //         return false;
        //     }
        //     if (proofNumber.length == 0) {
        //         setProofNumberError('Please provide a valid ID number')
        //         proofNumberRef.current.focus();
        //         return false;
        //     }
        //     if (addressProofId == 25 || addressProofId == 26) {
        //         if (issueDate.length == 0) {
        //             setIssueDateError(`Select your Id's issue date`)
        //             return false;
        //         }
        //         if (expiryDate.length == 0) {
        //             setExpiryDateError(`Select your Id's expiry date`)
        //             return false;
        //         }
        //     }

        //     //document upload validation
        //     if (frontSideDoc.length == 0) {
        //         setFrontSideDocError(`Please upload the document's front image`)
        //         return false;
        //     }
        //     if (backSideDoc.length == 0) {
        //         setBackSideDocError(`Please upload the document's back image`)
        //         return false;
        //     }
        // }

        return true;
    }

    // function - get future year
    function getFutureYear(year) {
        var centuryFromNow = new Date();
        let d = (centuryFromNow.getUTCDate() < 10 ? '0' : '') + centuryFromNow.getUTCDate();
        let y = centuryFromNow.getUTCFullYear() + year;
        let m = ((centuryFromNow.getUTCMonth()) < 10 ? '0' : '') + (centuryFromNow.getUTCMonth());

        let js_date = [d, m, y].join('-');
        js_date = _formatDate(js_date);
        return new Date(js_date + 'T00:00:00.000Z');
    }


    //handling primary button
    const _handleSave = () => {
        Keyboard.dismiss();
        const is_valid = validateFields();
        if (is_valid == true) {
            setApiLoading(true);
            _saveAddressDetail();
        }
    }

    //handling the issue date
    function _handleIssueDate(date) {
        setIssueDate(date.string);
    }

    //handling expiry date
    function _handleExpiryDate(date) {
        setExpiryDate(date.string);
    }

    //handling document file input
    function _handleFileSelect(data, type) {
        if (type == 1) {
            setFrontSideDoc(data);
        }
        else if (type == 2) {
            setBackSideDoc(data);
        }
    }


    // handling occupation type dropdown data
    const _handleDropdown = (data, status, type) => {
        if (status == true) {
            if (type == 1) {
                setTaxPayingCountryId(data.id);
                setCountryCode(data.ansi_code);
                setCountryError('');
                setCity('');
                setStateName('');
            } else if (type == 2) {
                if (data.id !== stateId) {
                    _getCityList(data.id, 1);
                }
                setStateId(data.id);
                setStateName(data.name);
                setStateError('');
                setCity('');
            } else if (type == 3) {
                setCorresCountry(data.id);
                setCorresCountryError('');
                setCorresCity('');
                setCorresStateName('');
                corresAddressOneRef.current.focus();
            } else if (type == 4) {
                if (data.id !== corresState) {
                    _getCityList(data.id, 2);
                }
                setCorresState(data.id);
                setCorresStateName(data.name);
                setCorresStateError('');
                setCorresCity('');
            } else if (type == 5) {
                setAddressProofId(data);
                setAddressProofIdError('');
            } else if (type == 6) {
                setCityId(data.id);
                setCity(data.name);
                setCityError('');
            } else if (type == 7) {
                setCorresCityId(data.id);
                setCorresCity(data.name);
                setCityError('');
            }
        }

    }

    // //  handle  Correspondence address
    // function _handleCorAddress() {
    //     setCorrespondenceAddress(!correspondenceAddress);
    // }


    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    // API - get country data
    async function _getCountry() {
        let is_get = true;
        let api = 'general/countries';
        let params = null;
        try {
            let response = await Service(is_get, api, params);

            if (response.status_code == 200) {
                setCountryData(response.data.countries);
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
            if (response.status_code == 200) {
                setStateData(response.data);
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

            if (response.status_code == 200) {
                if (type === 1) {  // set permanent address CityList
                    setCityData(response.data);
                } else {    // set corresponding address CityList
                    setCorresCityData(response.data);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }

    }

    // API - save address details
    async function _saveAddressDetail() {
        let corresponding_address;
        let permanent_address = {
            "address_line1": addressOne,
            "address_line2": addressTwo,
            "pincode": pincode,
            // "country_id": Number(taxPayingCountryId),
            "country_id": 251,
            "state_name": stateName,
            "city": city,
            "state_id": Number(stateId),
            "city_id": cityId
        }

        if (indianTaxPayer == true) {
            corresponding_address = {}
        } else {
            corresponding_address = {
                "address_line1": corresAddressOne,
                "address_line2": corresAddressTwo,
                "pincode": corresPincode,
                "country_id": (SIGNUP_PROGRESS_DATA.kyc_data.tax_country_id != null || SIGNUP_PROGRESS_DATA.kyc_data.is_indian_tax_payer != true || countryName != 'India') ? corresCountry : 251,
                "state_name": (Number(corresCountry) == 251) ? null : corresStateName,
                "city": corresCity,
                "state_id": (Number(corresCountry) == 251) ? Number(corresState) : null,
                "city_id": (Number(corresCountry) == 251) ? corresCityId : null
            }
        }
        //have to do the oversea address

        let is_get = false;
        let api = 'kyc/save-address';
        let params = {
            "address": {
                "permanent_address": permanent_address,
                "corresponding_address": corresponding_address
            },
            "is_same_corresponding_address": indianTaxPayer,
            "address_proof": {
                "proof_id": Number(addressProofId),
                "address_proof_url": frontSideDoc,
                "proof_back": backSideDoc,
                "proof_number": proofNumber,
                "issue_date": issueDate,
                "expiry_date": expiryDate
            }
        };
        try {
            let response = await Service(is_get, api, params);
            console.log('response', response, params);
            if (response.status_code == 200) {
                let update_signup_progress = await _getSignupProgress();
                navigation.navigate('bankDetail', { status: isKycComplaint });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            // console.log('api error')
        }

    }


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges= {['top', 'bottom']}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account setup"} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                        <KYCStepProgressCard totalStep={(isKycComplaint == true) ? 5 : 7}
                            currentStep={isKycComplaint == true ? 3 : 4} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Permanent address'} />
                    </View>

                    {/* address one  */}
                    <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>

                        {
                            (isKycComplaint == true) ?
                                <View>
                                    <CustomTextInput id={'addressOne'}
                                        label={isKycComplaint == true ? 'Address line 1*' : 'Address'}
                                        placeholder={'202, Madhav Apts, Jawahar Road.....'}
                                        value={addressOne}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        isMandatory={true}
                                        // editable={isKycComplaint == true ? true : false}
                                        // addressOpacity={isKycComplaint == true ? false : true}
                                        inputRef={addressOneRef}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('addressOne')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => addressTwoRef.current.focus()}
                                        returnKeyType={'next'}
                                        autoCompleteType={'off'}
                                        error={addressOneError}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setAddressOne(value);
                                        }}
                                    />


                                    <CustomTextInput id={'addressTwo'}
                                        label={'Address line 2*'}
                                        placeholder={'202, Madhav Apts, Jawahar Road.....'}
                                        value={addressTwo}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        // editable={isKycComplaint == true ? true : false}
                                        inputRef={addressTwoRef}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('addressTwo')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => addressTwoRef.current.blur()}
                                        returnKeyType={'next'}
                                        autoCompleteType={'off'}
                                        error={addressTwoError}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setAddressTwo(value);
                                        }} />


                                    <View style={[Styles.row]}>
                                        <View style={[Styles.flexTwo]}>
                                            {/* {
                                            (isKycComplaint == true) ? */}
                                            <Fragment>
                                                <Dropdown label={'State*'}
                                                    type={'search-state'}
                                                    data={stateData}
                                                    placeholder={'Select'}
                                                    selectedId={stateId}
                                                    searchInput={true}
                                                    selectedName={stateName}
                                                    disbleClr={true}
                                                    // disabled={stateId == null}
                                                    disabled={(isKycComplaint == false) ? true : false}
                                                    error={stateError}
                                                    onSelect={(id, status) => _handleDropdown(id, status, 2)} />
                                            </Fragment>
                                        </View>

                                        <View style={[Styles.flexTwo, Styles.marginLeft8]}>
                                            {/* {
                                            (isKycComplaint == true) ?
                                                <Fragment> */}
                                            <Dropdown label={'City*'}
                                                type={'search-city'}
                                                data={cityData}
                                                placeholder={'Select'}
                                                selectedId={cityId}
                                                searchInput={true}
                                                selectedName={city}
                                                disbleClr={true}
                                                disabled={stateId == null || isKycComplaint == false}
                                                error={cityError}
                                                onSelect={(id, status) => _handleDropdown(id, status, 6)} />
                                        </View>
                                    </View>

                                    <CustomTextInput id={'pincode'}
                                        label={isKycComplaint == true ? 'Pincode*' : 'Pincode'}
                                        placeholder={'787878'}
                                        value={pincode}
                                        focusId={focusId}
                                        // editable={isKycComplaint == true ? true : false}
                                        // addressOpacity={isKycComplaint == true ? false : true}
                                        inputRef={pincodeRef}
                                        keyboardType={'numeric'}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('pincode')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => pincodeRef.current.focus()}
                                        returnKeyType={'done'}
                                        autoCompleteType={'off'}
                                        error={pincodeError}
                                        maxLength={6}
                                        onChangeText={value => {
                                            setPincode(value);
                                        }}
                                    />
                                </View>
                                :
                                <View style={[Styles.marginTopMinus24]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack]}>
                                        (as per Aadhaar)
                                    </Text>
                                    <View style={[Styles.borderRadius8, Styles.padding16, Styles.borderWidth1, Styles.borderColorLightGrey, Styles.marginVertical16]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack]}>
                                            {addressOne}, {city}, {stateName}, {pincode}
                                        </Text>
                                    </View>
                                </View>
                        }


                        {/* {(taxPayingCountryId != 251 || indianTaxPayer != true) && */}
                        {/* {
                            (SIGNUP_PROGRESS_DATA.kyc_data.country == 'India' && SIGNUP_PROGRESS_DATA.kyc_data.tax_country_id == null) &&
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleCorAddress}
                                style={[Styles.rowCenter, Styles.paddingLeft4, (isKycComplaint == true) && Styles.marginBottom22]}>
                                <Icon name={correspondenceAddress == true ? 'box-check' : 'box-uncheck'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.BLUE}
                                    style={[Styles.paddingRight8]} />
                                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack]}>
                                    Have different correspondence address
                                </Text>
                            </TouchableOpacity>
                        } */}

                        {/* } */}
                    </View>

                    {
                        (correspondenceAddress == true) &&
                        // correspondence address inputs
                        <View>
                            <View style={[Styles.marginTop24]}>
                                <SectionTitle title={'correspondence address details'} />
                            </View>

                            <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>

                                {/* <CustomTextInput id={'corresAddressOne'}
                                    label={'Address line 1*'}
                                    placeholder={'202, Madhav Apts, Jawahar Road.....'}
                                    value={corresAddressOne}
                                    autoCapitalize='words'
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={corresAddressOneRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresAddressOne')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => corresAddressTwoRef.current.focus()}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    error={corresAddressOneError}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setCorresAddressOne(value);
                                    }}
                                />
                                <CustomTextInput id={'corresAddressTwo'}
                                    label={'Address line 2*'}
                                    placeholder={'202, Madhav Apts, Jawahar Road.....'}
                                    value={corresAddressTwo}
                                    autoCapitalize='words'
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={corresAddressTwoRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresAddressTwo')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    error={corresAddressTwoError}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setCorresAddressTwo(value);
                                    }}
                                /> */}

                                <View style={[Styles.row]}>
                                    {/* <View style={[Styles.flexTwo]}>
                                        {(taxPayingCountryId == null || taxPayingCountryId == 251) ?
                                            (
                                                <Dropdown label={'State*'}
                                                    data={stateData}
                                                    type={'state'}
                                                    placeholder={'Select'}
                                                    selectedId={corresState}
                                                    error={corresStateError}
                                                    onSelect={(id, status) => _handleDropdown(id, status, 4)} />
                                            ) :
                                            <CustomTextInput id={'state'}
                                                label={'State*'}
                                                placeholder={'Karnataka'}
                                                value={corresStateName}
                                                autoCapitalize='words'
                                                focusId={focusId}
                                                // editable={true}
                                                inputRef={corresCityRef}
                                                placeholderTextColor={COLORS.LIGHT_GREY}
                                                onFocus={() => _onFocusAnimation('state')}
                                                onSubmitEditing={() => corresStateRef.current.focus()}
                                                onEndEditing={() => _onBlurAnimation()}
                                                returnKeyType={'next'}
                                                autoCompleteType={'off'}
                                                error={corresStateError}
                                                maxLength={null}
                                                onChangeText={value => {
                                                    setCorresStateName(value);
                                                }}
                                            />
                                        }

                                    </View> */}

                                    {/* <View style={[Styles.flexTwo, Styles.marginLeft8]}>
                                        {
                                            (taxPayingCountryId == null || taxPayingCountryId == 251) ?
                                                <Dropdown label={'City*'}
                                                    type={'city'}
                                                    data={corresCityData}
                                                    placeholder={'Select'}
                                                    selectedId={corresCityId}
                                                    selectedName={corresCity}
                                                    disabled={corresState == null}
                                                    error={corresCityError}
                                                    onSelect={(id, status) => _handleDropdown(id, status, 7)} />
                                                :
                                                <CustomTextInput id={'corresCity'}
                                                    label={'City*'}
                                                    placeholder={'Bangalore'}
                                                    value={corresCity}
                                                    autoCapitalize='words'
                                                    focusId={focusId}
                                                    // editable={true}
                                                    inputRef={corresCityRef}
                                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                                    onFocus={() => _onFocusAnimation('corresCity')}
                                                    onSubmitEditing={() => corresPincodeRef.current.focus()}
                                                    onEndEditing={() => _onBlurAnimation()}
                                                    returnKeyType={'next'}
                                                    autoCompleteType={'off'}
                                                    error={corresCityError}
                                                    maxLength={null}
                                                    onChangeText={value => {
                                                        setCorresCity(value);
                                                    }}
                                                />
                                        }
                                    </View> */}
                                </View>
                                {/* <CustomTextInput id={'corresPincode'}
                                    label={(taxPayingCountryId == null) ? 'Pincode*' : 'Zipcode*'}
                                    placeholder={'787878'}
                                    value={corresPincode}
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={corresPincodeRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresPincode')}
                                    onEndEditing={() => _onBlurAnimation('corresPincode')}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    keyboardType={(taxPayingCountryId == null) ? 'numeric' : 'default'}
                                    error={corresPincodeError}
                                    maxLength={(taxPayingCountryId == null) ? 6 : null}
                                    onChangeText={value => {
                                        setCorresPincode(value);
                                    }}
                                /> */}
                            </View>
                        </View>
                    }

                    {/* if the tax paying country is not india */}
                    {
                        (indianTaxPayer == false) &&
                        <View>
                            <View style={[Styles.marginTop8]}>
                                <SectionTitle title={'Overseas address'} />
                            </View>

                            <View style={[Styles.paddikngTop8, Styles.paddingHorizontal16]}>

                                {
                                    (indianTaxPayer == false) &&
                                    <Dropdown label={'Country*'}
                                        type={'country'}
                                        data={countryData}
                                        placeholder={'Select'}
                                        selectedId={corresCountry}
                                        error={corresCountryError}
                                        onSelect={(data, status) => _handleDropdown(data, status, 1)} />
                                }


                                <CustomTextInput id={'corresAddressOne'}
                                    label={'Address line 1*'}
                                    placeholder={'202, Apts, Jawahar Road.....'}
                                    value={corresAddressOne}
                                    autoCapitalize='words'
                                    focusId={focusId}
                                    inputRef={corresAddressOneRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresAddressOne')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => corresAddressTwoRef.current.focus()}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    error={corresAddressOneError}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setCorresAddressOne(value);
                                    }} />

                                <CustomTextInput id={'corresAddressTwo'}
                                    label={'Address line 2*'}
                                    placeholder={'202, Madhav Apts, Jawahar Road.....'}
                                    value={corresAddressTwo}
                                    autoCapitalize='words'
                                    focusId={focusId}
                                    inputRef={corresAddressTwoRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresAddressTwo')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    error={corresAddressTwoError}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setCorresAddressTwo(value);
                                    }} />

                                <View style={[Styles.row]}>
                                    <View style={[Styles.flexTwo]}>
                                        <CustomTextInput id={'state'}
                                            label={'State*'}
                                            placeholder={'Karnataka'}
                                            value={corresStateName}
                                            autoCapitalize='words'
                                            focusId={focusId}
                                            inputRef={corresStateRef}
                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                            onFocus={() => _onFocusAnimation('state')}
                                            returnKeyType={'next'}
                                            autoCompleteType={'off'}
                                            error={corresStateError}
                                            maxLength={null}
                                            onChangeText={value => {
                                                setCorresStateName(value);
                                            }} />
                                    </View>

                                    <View style={[Styles.flexTwo, Styles.marginLeft8]}>

                                        <CustomTextInput id={'corresCity'}
                                            label={'City*'}
                                            placeholder={'Bangalore'}
                                            value={corresCity}
                                            autoCapitalize='words'
                                            focusId={focusId}
                                            // editable={true}
                                            inputRef={corresCityRef}
                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                            onFocus={() => _onFocusAnimation('corresCity')}
                                            onSubmitEditing={() => corresPincodeRef.current.focus()}
                                            onEndEditing={() => _onBlurAnimation()}
                                            returnKeyType={'next'}
                                            autoCompleteType={'off'}
                                            error={corresCityError}
                                            maxLength={null}
                                            onChangeText={value => {
                                                setCorresCity(value);
                                            }}
                                        />

                                    </View>
                                </View>
                                <CustomTextInput id={'corresPincode'}
                                    label={'Zipcode*'}
                                    placeholder={'787878'}
                                    value={corresPincode}
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={corresPincodeRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresPincode')}
                                    onEndEditing={() => _onBlurAnimation('corresPincode')}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    keyboardType={(taxPayingCountryId == null) ? 'numeric' : 'default'}
                                    error={corresPincodeError}
                                    maxLength={(taxPayingCountryId == null) ? 6 : null}
                                    onChangeText={value => {
                                        setCorresPincode(value);
                                    }}
                                />
                            </View>
                        </View>
                    }

                    {
                        (isKycComplaint == false) &&
                        // proof inputs
                        <View style={[Styles.paddingBottom32]}>
                            <View style={[Styles.paddingHorizontal16, Styles.paddingTop20]}>

                                {/* <Dropdown label={'Address proof*'}
                                    type={'addressProof'}
                                    data={userGeneralData.individual_identity_proof}
                                    selectedId={addressProofId}
                                    placeholder={'Select'}
                                    error={addressProofIdError}
                                    onSelect={(id, status) => _handleDropdown(id, status, 5)} /> */}


                                {
                                    // (addressProofId != null) &&
                                    // <CustomTextInput id={'proofNumber'}
                                    //     label={addressProofId == 24 ? 'Voter ID number*' : addressProofId == 25 ? 'Passport number*' : 'Driving license*'}
                                    //     placeholder={addressProofId == 24 ? 'ABC1234567' : addressProofId == 25 ? 'AA00011122' : 'AA-12-1234-1234567'}
                                    //     value={proofNumber}
                                    //     autoCapitalize='characters'
                                    //     focusId={focusId}
                                    //     // editable={true}
                                    //     inputRef={proofNumberRef}
                                    //     placeholderTextColor={COLORS.LIGHT_GREY}
                                    //     onFocus={() => _onFocusAnimation('proofNumber')}
                                    //     onEndEditing={() => _onBlurAnimation()}
                                    //     onSubmitEditing={() => proofNumberRef.current.focus()}
                                    //     returnKeyType={'next'}
                                    //     autoCompleteType={'off'}
                                    //     error={proofNumberError}
                                    //     maxLength={null}
                                    //     onChangeText={value => {
                                    //         setProofNumber(value);
                                    //     }}
                                    // />

                                }


                                {
                                    // (addressProofId == 25 || addressProofId == 26) &&

                                    // <View style={[Styles.row]}>
                                    //     <View style={[Styles.flexTwo]}>
                                    //         <DatePicker label={'Issue date* '}
                                    //             value={issueDate}
                                    //             type={1}
                                    //             error={issueDateError}
                                    //             onConfirm={_handleIssueDate} />
                                    //     </View>

                                    //     <View style={[Styles.flexTwo, Styles.paddingLeft8]}>
                                    //         <DatePicker label={'Expire date* '}
                                    //             value={expiryDate}
                                    //             maxDate={getFutureYear(20)}
                                    //             minDate={new Date()}
                                    //             switchInitialDate={true}
                                    //             defaultDate={''}
                                    //             type={1}
                                    //             error={expiryDateError}
                                    //             onConfirm={_handleExpiryDate} />
                                    //     </View>
                                    // </View>
                                }
                            </View>

                            {/* file uploads */}
                            {/* <FileSelector
                                label={(addressProofId == 24) ? "Front side for name and DOB*(max. 5mb) " : "Upload front side*(max. 5mb)"}
                                type={1}
                                fileName={frontSideDoc}
                                docType={'image'}
                                error={frontSideDocError}
                                onRemoveDoc={() => setFrontSideDoc('')}
                                onToastError={_handleToastError}
                                onSelect={_handleFileSelect} /> */}

                            {/* <FileSelector
                                label={(addressProofId == 24) ? "Back side for address*(max. 5mb)" : "Upload back side*(max. 5mb)"}
                                type={2}
                                fileName={backSideDoc}
                                docType={'image'}
                                error={backSideDocError}
                                onRemoveDoc={() => setBackSideDoc('')}
                                onToastError={_handleToastError}
                                onSelect={_handleFileSelect} /> */}
                        </View>
                    }

                </ScrollView>


                {/* save and continue button */}
                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.marginTop8]}>
                    <PrimaryButton label={'Save & continue'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handleSave} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}