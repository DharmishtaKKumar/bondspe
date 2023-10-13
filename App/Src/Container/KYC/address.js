/*
    File: address.js
    Description:  address details screen for kyc
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/



import React, { useState, useRef, useEffect } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { CustomTextInput, DatePicker, Dropdown, FileSelector, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';
import { Service } from '../../../Service';
import { Store } from '../../../Store';

export default function Address(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const countryRef = useRef();
    const addressOneRef = useRef();
    const addressTwoRef = useRef();
    const stateRef = useRef();
    const cityRef = useRef();
    const pincodeRef = useRef();

    // useRef variables for corresponding address 
    const corresCountryRef = useRef();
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

    // useState variables for address 
    const [countryId, setCountryId] = useState(null);
    const [countryError, setCountryError] = useState('');
    const [countryCode, setCountryCode] = useState('');
    const [addressOne, setAddressOne] = useState('');
    const [addressOneError, setAddressOneError] = useState('');
    const [addressTwo, setAddressTwo] = useState('');
    const [addressTwoError, setAddressTwoError] = useState('');
    const [stateId, setStateId] = useState(null);
    const [stateIdError, setStateIdError] = useState('');
    const [stateName, setStateName] = useState('');
    const [city, setCity] = useState('');
    const [cityError, setCityError] = useState('');
    const [pincode, setPincode] = useState('');
    const [pincodeError, setPincodeError] = useState('');
    const [focusId, setFocusId] = useState('');

    const [countryIdError, setCountryIdError] = useState('');


    //correspondance address useState variables
    const [correspondanceAddress, setCorresspondanceAddress] = useState(false);
    const [corresCountry, setCorresCountry] = useState('');
    const [corresCountryError, setCorresCountryError] = useState('');
    const [corresAddressOne, setCorresAddressOne] = useState('');
    const [corresAddressOneError, setCorresAddressOneError] = useState('');
    const [corresAddressTwo, setCorresAddressTwo] = useState('');
    const [corresAddressTwoError, setCorresAddressTwoError] = useState('');
    const [corresState, setCorresState] = useState('');
    const [corresStateName, setCorresStateName] = useState('');
    const [corresStateError, setCorresStateError] = useState('');
    const [corresCity, setCorresCity] = useState('');
    const [corresCityError, setCorresCityError] = useState('');
    const [corresPincode, setCorresPincode] = useState('');
    const [corresPincodeError, setCorresPincodeError] = useState('');


    //address proof useState variables
    const [kycCompleted, setKycCompleted] = useState(false);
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

    // get initial user general data
    useEffect(() => {
        _getCountry();
        _getState();
        let general_info = Store.getState().Reducer.USER_KYC_DATA;
        setUserGeneralData(general_info);
        let signup_progress = Store.getState().Reducer.SINGUP_PROGRESS_DATA;
        console.log('signup_progress kyc data ::=>', signup_progress.kyc_data.is_same_corresponding_address);
        if (signup_progress.current_step > 1) {
            setCountryId(signup_progress.kyc_data.address.permanent_address.country_id);
            setAddressOne(signup_progress.kyc_data.address.permanent_address.address_line1);
            setAddressTwo(signup_progress.kyc_data.address.permanent_address.address_line2);
            setCity(signup_progress.kyc_data.address.permanent_address.city);
            setStateId(signup_progress.kyc_data.address.permanent_address.state_id);
            setStateName(signup_progress.kyc_data.address.permanent_address.state);
            setPincode(signup_progress.kyc_data.address.permanent_address.pincode);
            if (signup_progress.kyc_data.is_same_corresponding_address == false) {
                setCorresspondanceAddress(true);
                setCorresCountry(signup_progress.kyc_data.address.corresponding_address.country_id);
                setCorresAddressOne(signup_progress.kyc_data.address.corresponding_address.address_line1);
                setCorresAddressTwo(signup_progress.kyc_data.address.corresponding_address.address_line2);
                setCorresState(signup_progress.kyc_data.address.corresponding_address.state_id);
                setCorresStateName(signup_progress.kyc_data.address.corresponding_address.state)
                setCorresCity(signup_progress.kyc_data.address.corresponding_address.city);
                setCorresPincode(signup_progress.kyc_data.address.corresponding_address.pincode);

            }
            setAddressProofId(signup_progress.kyc_data.address_proof.proof_id);
            setProofNumber(signup_progress.kyc_data.address_proof.proof_number);
            setFrontSideDoc(signup_progress.kyc_data.address_proof.address_proof_url);
            setBackSideDoc(signup_progress.kyc_data.address_proof.proof_back);





        }

    }, []);




    //clearing error message
    useEffect(() => {
        setCountryError('');
    }, [countryId])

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
        setStateIdError('');
    }, [stateId]);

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
    }, [corresState]);

    // clear corresponding city error
    useEffect(() => {
        setCorresCityError('');
    }, [corresCity]);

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

        //validating address details
        if (countryId == null) {
            setCountryError('Country name is required');
            return false;
        }
        if (addressOne.length == 0) {
            setAddressOneError('Address line 1 is required');
            addressOneRef.current.focus();
            return false;
        }
        if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(addressOne) == false) {
            setAddressOneError('Please enter a valid address');
            addressOneRef.current.focus();
            return false;
        }
        if (addressTwo.length == 0) {
            setAddressTwoError('Address line 2 is required');
            addressTwoRef.current.focus();
            return false;
        }
        if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(addressTwo) == false) {
            setAddressTwoError('Please enter a valid address');
            addressTwoRef.current.focus();
            return false;
        }
        if (stateId == null) {
            setStateIdError('State is required');
            setTimeout(() => {
                if (stateRef.current) {
                    stateRef.current.focus();
                }
            }, 700);
            return false;
        }
        if (city.length == 0) {
            setCityError('City is required');
            cityRef.current.focus();
            return false;
        }
        if (/^\s*[a-zA-Z]{1}[0-9a-zA-Z][0-9a-zA-Z '-.=#/]*$/.test(city) == false) {
            setCityError('Please enter a valid city name');
            cityRef.current.focus();
            return false;
        }
        if (pincode.length == 0) {
            setPincodeError('Pincode is required');
            pincodeRef.current.focus();
            return false;
        }
        if (/^[1-9][0-9]{5}$/.test(pincode) == false) {
            setPincodeError('Enter a valid pincode');
            pincodeRef.current.focus();
            return false;
        }

        // correspondance address validation
        if (correspondanceAddress == true) {
            if (corresCountry == 0 || corresCountry == null) {
                setCorresCountryError('Country is required');
                return false;
            }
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
            if (corresState.length == 0) {
                setCorresStateError('State is required');
                setTimeout(() => {
                    if (corresStateRef.current) {
                        corresStateRef.current.focus();
                    }
                }, 700);

                return false;
            }
            if (corresCity.length == 0) {
                setCorresCityError('City is required');
                corresCityRef.current.focus();
                return false;
            }
            if (/^\s*[a-zA-Z]{1}[0-9a-zA-Z][0-9a-zA-Z '-.=#/]*$/.test(corresCity) == false) {
                setCorresCityError('Please a valid city name');
                corresCityRef.current.focus();
                return false;
            }
            if (corresPincode.length == 0) {
                setCorresPincodeError('Pincode is required');
                corresPincodeRef.current.focus();
                return false;
            }
            if (/^[1-9][0-9]{5}$/.test(corresPincode) == false) {
                setCorresPincodeError('Enter a valid pincode');
                corresPincodeRef.current.focus();
                return false;
            }
        }

        if (isKycComplaint == false) {
            //address proof validation
            if (addressProofId == null) {
                setAddressProofIdError('Address proof is required')
                setTimeout(() => {
                    if (addressProofRef.current) {
                        addressProofRef.current.focus();
                    }
                }, 700);

                return false;
            }
            if (proofNumber.length == 0) {
                setProofNumberError('Id number is required')
                proofNumberRef.current.focus();
                return false;
            }
            if (addressProofId == 25 || addressProofId == 26) {
                if (issueDate.length == 0) {
                    setIssueDateError('Issue date is required')
                    return false;
                }
                if (expiryDate.length == 0) {
                    setExpiryDateError('Expiry date is required')
                    return false;
                }
            }

            //document upload validation
            if (frontSideDoc.length == 0) {
                setFrontSideDocError('Please upload the document')
                return false;
            }
            if (backSideDoc.length == 0) {
                setBackSideDocError('Please upload the document')
                return false;
            }
        }

        return true;
    }

    //handling primary button
    const _handleSave = () => {
        const is_valid = validateFields();
        console.log('this is validation :;=>', is_valid);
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
        console.log('expiry', expiryDate)
    }

    //handling document file input
    function _handleFileSelect(data, type) {
        if (type == 1) {
            setFrontSideDoc(data);
            // console.log('data', data)
        }
        else if (type == 2) {
            setBackSideDoc(data);
        }
    }


    // handling occupation type dropdown data
    const _handleDropdown = (data, status, type) => {
        console.log('data drop down ::=>', data.name);
        if (status == true) {
            if (type == 1) {
                setCountryId(data.id);
                setCountryCode(data.ansi_code);
                setCountryError('');
            } else if (type == 2) {
                setStateId(data.id);
                setStateName(data.name);
                setStateIdError('');
            } else if (type == 3) {
                setCorresCountry(data.id);
                setCorresCountryError('');
                corresAddressOneRef.current.focus();
            } else if (type == 4) {
                setCorresState(data.id);
                setCorresStateName(data.name);
                setCorresStateError('')
            } else if (type == 5) {
                setAddressProofId(data);
                setAddressProofIdError('');
                // setProofNumber('');
                // setProofNumberError('');
                // setIssueDate('');
                // setIssueDateError('');
                // setExpiryDate('');
                // setExpiryDateError('');
                // setFrontSideDoc('');
                // setFrontSideDocError('');
                // setBackSideDoc('');
                // setBackSideDocError('');
            }
        }

    }

    //  handle  Correspondance address
    function _handleCorAddress() {
        setCorresspondanceAddress(!correspondanceAddress);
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
                Alert.alert(response.message);
            }
        } catch (error) {
            console.log('api error')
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
                console.log('state data ::=>', response.data);
            } else {
                Alert.alert(response.message);
            }
        } catch (error) {
            console.log('api error')
        }

    }

    // API - save address details
    async function _saveAddressDetail() {
        let corresponding_address;
        let permanent_address = {
            "address_line1": addressOne,
            "address_line2": addressTwo,
            "pincode": pincode,
            "country_id": Number(countryId),
            "city": city,
            "state_name": stateName,
            "state_id": Number(stateId),
            "city_id": null
        }

        if (correspondanceAddress == false) {
            corresponding_address = {}
        } else {
            corresponding_address = {
                "address_line1": corresAddressOne,
                "address_line2": corresAddressTwo,
                "pincode": corresPincode,
                "country_id": Number(corresCountry),
                "city": corresCity,
                "state_name": corresStateName,
                "state_id": Number(corresState),
                "city_id": null
            }
        }

        let is_get = false;
        let api = 'kyc/save-address';
        let params = {
            "address": {
                "permanent_address": permanent_address,
                "corresponding_address": corresponding_address
            },
            "is_same_corresponding_address": !correspondanceAddress,
            "country_code": 251,
            "address_proof": {
                "proof_id": Number(addressProofId),
                "address_proof_url": frontSideDoc,
                "proof_back": backSideDoc,
                "proof_number": proofNumber,
                "issue_date": issueDate,
                "expiry_date": expiryDate
            }
        };

        console.log('this is address  ========>', params);
        try {
            let response = await Service(is_get, api, params);
            console.log('this is address save respons ::=>', response);
            if (response.status_code == 200) {
                _updateDetails();
                navigation.navigate('bankDetail', { status: isKycComplaint });
            } else {
                Alert.alert(response.message);
            }
            setApiLoading(false);
        } catch (error) {
            console.log('api error')
        }

    }


    //API - get signup progress
    async function _updateDetails() {
        let is_get = true;
        let api = 'profile/signup-progress';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                Store.dispatch({ type: 'SINGUP_PROGRESS', data: response.data });
            } else {
                Alert.alert(response.message);
            }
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
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                        <KYCStepProgressCard totalStep={(isKycComplaint == true) ? 4 : 5}
                            currentStep={2} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Address details'} />
                    </View>

                    {/* address one  */}
                    <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>

                        <Dropdown label={'Country*'}
                            type={'country'}
                            data={countryData}
                            placeholder={'Select'}
                            selectedId={countryId}
                            error={countryError}
                            onSelect={(data, status) => _handleDropdown(data, status, 1)} />

                        <CustomTextInput id={'addressOne'}
                            label={'Address line 1*'}
                            placeholder={'202, Madhav Apts, Jawahar Road.....'}
                            value={addressOne}
                            autoCapitalize='words'
                            focusId={focusId}
                            isMandatory={true}
                            // editable={true}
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
                            // editable={true}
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
                            }}
                        />

                        <View style={[Styles.row]}>
                            <View style={[Styles.flexTwo]}>
                                <Dropdown label={'State*'}
                                    type={'state'}
                                    data={stateData}
                                    placeholder={'Select'}
                                    selectedId={stateId}
                                    error={stateIdError}
                                    onSelect={(id, status) => _handleDropdown(id, status, 2)} />

                            </View>

                            <View style={[Styles.flexTwo, Styles.marginLeft8]}>
                                <CustomTextInput id={'city'}
                                    label={'City*'}
                                    placeholder={'Kannur'}
                                    value={city}
                                    autoCapitalize='words'
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={cityRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('city')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => pincodeRef.current.focus()}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    error={cityError}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setCity(value);
                                    }}
                                />
                            </View>
                        </View>

                        <CustomTextInput id={'pincode'}
                            label={'Pincode*'}
                            placeholder={'787878'}
                            value={pincode}
                            focusId={focusId}
                            maxLength={6}
                            // editable={true}
                            inputRef={pincodeRef}
                            keyboardType={'numeric'}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('pincode')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => pincodeRef.current.focus()}
                            returnKeyType={'done'}
                            autoCompleteType={'off'}
                            error={pincodeError}
                            onChangeText={value => {
                                setPincode(value);
                            }}
                        />

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleCorAddress}
                            style={[Styles.rowCenter, Styles.paddingLeft4, (isKycComplaint == true) && Styles.marginBottom22]}>
                            <Icon name={correspondanceAddress == true ? 'box-check' : 'box-uncheck'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLUE}
                                style={[Styles.paddingRight8]} />
                            <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack]}>
                                Have different correspondence address
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {
                        (correspondanceAddress == true) &&
                        // correspondance address inputs
                        <View>
                            <View style={[Styles.marginTop24]}>
                                <SectionTitle title={'Correspondance Address details'} />
                            </View>

                            <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>

                                <Dropdown label={'Country*'}
                                    data={countryData}
                                    type={'country'}
                                    placeholder={'Select'}
                                    selectedId={corresCountry}
                                    error={corresCountryError}
                                    onSelect={(id, status) => _handleDropdown(id, status, 3)} />

                                <CustomTextInput id={'corresAddressOne'}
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
                                />

                                <View style={[Styles.row]}>
                                    <View style={[Styles.flexTwo]}>
                                        <Dropdown label={'State*'}
                                            data={stateData}
                                            type={'state'}
                                            placeholder={'Select'}
                                            selectedId={corresState}
                                            error={corresStateError}
                                            onSelect={(id, status) => _handleDropdown(id, status, 4)} />
                                    </View>

                                    <View style={[Styles.flexTwo, Styles.marginLeft8]}>
                                        <CustomTextInput id={'corresCity'}
                                            label={'City*'}
                                            placeholder={'Kannur'}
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
                                    label={'Pincode*'}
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
                                    keyboardType={'numeric'}
                                    error={corresPincodeError}
                                    maxLength={6}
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

                                <Dropdown label={'Address proof*'}
                                    type={'addressProof'}
                                    data={userGeneralData.individual_identity_proof}
                                    selectedId={addressProofId}
                                    placeholder={'Select'}
                                    error={addressProofIdError}
                                    onSelect={(id, status) => _handleDropdown(id, status, 5)} />


                                {
                                    (addressProofId != null) &&
                                    < CustomTextInput id={'proofNumber'}
                                        label={addressProofId == 24 ? 'Voter ID number*' : addressProofId == 25 ? 'Passport number*' : 'Driving license*'}
                                        placeholder={'98989IHHI'}
                                        value={proofNumber}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        // editable={true}
                                        inputRef={proofNumberRef}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('proofNumber')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => proofNumberRef.current.focus()}
                                        returnKeyType={'next'}
                                        autoCompleteType={'off'}
                                        error={proofNumberError}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setProofNumber(value);
                                        }}
                                    />

                                }


                                {
                                    (addressProofId == 25 || addressProofId == 26) &&

                                    <View style={[Styles.row]}>
                                        <View style={[Styles.flexTwo]}>
                                            <DatePicker label={'Issue date* '}
                                                value={issueDate}
                                                type={1}
                                                error={issueDateError}
                                                onConfirm={_handleIssueDate} />
                                        </View>

                                        <View style={[Styles.flexTwo, Styles.paddingLeft8]}>
                                            <DatePicker label={'Expire date* '}
                                                value={expiryDate}
                                                type={1}
                                                error={expiryDateError}
                                                onConfirm={_handleExpiryDate} />
                                        </View>
                                    </View>
                                }
                            </View>

                            {/* file uploads */}
                            <FileSelector
                                label={(addressProofId == 24) ? "Front side for name and DOB*(max. 5mb) " : "Upload front side*(max. 5mb)"}
                                type={1}
                                fileName={frontSideDoc}
                                docType={'image'}
                                error={frontSideDocError}
                                onRemoveDoc={() => setFrontSideDoc('')}
                                onSelect={_handleFileSelect} />

                            <FileSelector
                                label={(addressProofId == 24) ? "Back side for address*(max. 5mb)" : "Upload back side*(max. 5mb)"}
                                type={2}
                                fileName={backSideDoc}
                                docType={'image'}
                                error={backSideDocError}
                                onRemoveDoc={() => setBackSideDoc('')}
                                onSelect={_handleFileSelect} />
                        </View>
                    }

                    {/* primary button */}
                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                        <PrimaryButton label={'Save & continue'}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={_handleSave} />
                    </View>
                </ScrollView>



            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}