/*
    File: address-details.js
    Description:  address details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from "@react-navigation/native";

import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../../Navigator/Tab';
import { CustomTextInput, DatePicker, Dropdown, FileSelector, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';

const addressProofId = [
    {
        id: null,
        title: 'voterId'
    },
    {
        id: 1,
        title: 'passport'
    },
    {
        id: 2,
        title: 'driving'
    }
];

export default function Address() {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const countryRef = useRef();
    const addressOneRef = useRef();
    const addressTwoRef = useRef();
    const stateRef = useRef();
    const cityRef = useRef();
    const pincodeRef = useRef();
    const corresCountryRef = useRef();
    const corresAddressOneRef = useRef();
    const corresAddressTwoRef = useRef();
    const corresStateRef = useRef();
    const corresCityRef = useRef();
    const corresPincodeRef = useRef();
    const addressProofRef = useRef();
    const voterIdRef = useRef();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [country, setCountry] = useState('');
    const [countryError, setCountryError] = useState('');
    const [addressOne, setAddressOne] = useState('');
    const [addressOneError, setAddressOneError] = useState('');
    const [addressTwo, setAddressTwo] = useState('');
    const [addressTwoError, setAddressTwoError] = useState('');
    const [state, setState] = useState('');
    const [stateError, setStateError] = useState('');
    const [city, setCity] = useState('');
    const [cityError, setCityError] = useState('');
    const [pincode, setPincode] = useState('');
    const [pincodeError, setPincodeError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [countryId, setCountryId] = useState(null);
    const [countryIdError, setCountryIdError] = useState('');
    const [stateId, setStateId] = useState(null);
    const [stateIdError, setStateIdError] = useState('');

    //correspondance address useState variables
    const [correspondanceAddress, setCorresspondanceAddress] = useState(false);
    const [corresCountry, setCorresCountry] = useState('');
    const [corresCountryError, setCorresCountryError] = useState('');
    const [corresAddressOne, setCorresAddressOne] = useState('');
    const [corresAddressOneError, setCorresAddressOneError] = useState('');
    const [corresAddressTwo, setCorresAddressTwo] = useState('');
    const [corresAddressTwoError, setCorresAddressTwoError] = useState('');
    const [corresState, setCorresState] = useState('');
    const [corresStateError, setCorresStateError] = useState('');
    const [corresCity, setCorresCity] = useState('');
    const [corresCityError, setCorresCityError] = useState('');
    const [corresPincode, setCorresPincode] = useState('');
    const [corresPincodeError, setCorresPincodeError] = useState('');


    //address proof useState variables
    const [kycCompleted, setKycCompleted] = useState(false);
    const [addressProof, setAddressProof] = useState('');
    const [addressProofError, setAddressProofError] = useState('');
    const [addressProofId, setAddressProofId] = useState(1);
    const [voterId, setVoterId] = useState('');
    const [voterIdError, setVoterIdError] = useState('');
    const [issueDate, setIssueDate] = useState('');
    const [issueDateError, setIssueDateError] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [expiryDateError, setExpiryDateError] = useState('');

    //document upload useState variables
    const [dobDoc, setDobDoc] = useState([]);
    const [dobDocError, setDobDocError] = useState('')
    const [addressDoc, setAddressDoc] = useState([]);
    const [addressDocError, setAddressDocError] = useState('');


    //clearing error message
    useEffect(() => {
        setCountryError('');
    }, [country])

    useEffect(() => {
        setAddressOneError('');
    }, [addressOne])

    useEffect(() => {
        setAddressTwoError('');
    }, [addressTwo])

    useEffect(() => {
        setStateError('');
    }, [state]);

    useEffect(() => {
        setCityError('');
    }, [city])

    useEffect(() => {
        setPincodeError('');
    }, [pincode])

    useEffect(() => {
        setCorresCountryError('');
    }, [corresCountry])

    useEffect(() => {
        setCorresAddressOneError('');
    }, [corresAddressOne])

    useEffect(() => {
        setCorresAddressTwoError('');
    }, [corresAddressTwo])

    useEffect(() => {
        setCorresStateError('');
    }, [corresState])

    useEffect(() => {
        setCorresCityError('');
    }, [corresCity])

    useEffect(() => {
        setCorresPincodeError('');
    }, [corresPincode])

    useEffect(() => {
        setAddressProofError('');
    }, [addressProof])

    useEffect(() => {
        setVoterIdError('');
    }, [voterId])

    useEffect(() => {
        setIssueDateError('')
    }, [issueDate])

    useEffect(() => {
        setExpiryDateError('')
    }, [expiryDate])

    useEffect(() => {
        setDobDocError('')
    }, [dobDoc])

    useEffect(() => {
        setAddressDocError('')
    }, [addressDoc])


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
        if (country.length == 0) {
            setCountryError('Country name is required');
            countryRef.current.focus();
            return false;
        }
        if (addressOne.length == 0) {
            setAddressOneError('Address is required');
            addressOneRef.current.focus();
            return false;
        }
        if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(addressOne) == false) {
            setAddressOneError('Please enter a valid address');
            addressOneRef.current.focus();
            return false;
        }
        if (addressTwo.length == 0) {
            setAddressTwoError('Address is required');
            addressTwoRef.current.focus();
            return false;
        }
        if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(addressTwo) == false) {
            setAddressTwoError('Please enter a valid address');
            addressTwoRef.current.focus();
            return false;
        }
        if (state.length == 0) {
            setStateError('State is required');
            stateRef.current.focus();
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

        //correspondance address validation
        if (correspondanceAddress == true) {
            if (corresCountry.length == 0) {
                setCorresCountryError('Country is required');
                // corresCountryRef.current.focus();
                return false;
            }
            if (corresAddressOne.length == 0) {
                setCorresAddressOneError('Address is required');
                corresAddressOneRef.current.focus();
                return false;
            }

            if (/^[a-zA-Z0-9\s,.'-]{3,}$/.test(corresAddressOne) == false) {
                setCorresAddressOneError('Please enter a valid address');
                addressOneRef.current.focus();
                return false;
            }
            if (corresAddressTwo.length == 0) {
                setCorresAddressTwoError('Address is required');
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
                corresStateRef.current.focus();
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

        //address proof validation
        if (addressProof.length == 0) {
            setAddressProofError('Address proof is required')
            addressProofRef.current.focus();
            return false;
        }
        if (voterId.length == 0) {
            setVoterIdError('Id number is required')
            voterIdRef.current.focus();
            return false;
        }
        if (addressProofId == 1 || addressProofId == 2) {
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
        if (dobDoc.length == 0) {
            setDobDocError('Please upload the document')
            return false;
        }
        if (addressDoc.length == 0) {
            setAddressDocError('Please upload the document')
            return false;
        }
        return true;
    }

    //handling primary button
    const _handlePrimaryButton = () => {
        // const is_valid = validateFields();
        // if (is_valid == true) {
            
        // }
        navigation.navigate('bankDetail')
    }

    //handling the issue date
    function _handleIssueDate(date) {
        setIssueDate(date.string);
        console.log("handle date ::=>", date);
    }

    //handling expiry date
    function _handleExpiryDate(date) {
        setExpiryDate(date.string);
        console.log('expiry', expiryDate)
    }

    //handling document file input
    function _handleFileSelect(data, type) {
        if (type == 1) {
            setDobDoc(data);
        }
        else if (type == 2) {
            setAddressDoc(data);
        }
    }


    // handling occupation type dropdown data
    const _handleDropdown = (id, status, type) => {
        if (status == true) {
            if (type == 3) {
                setCountryId(id);
                setCountryIdError('');
            }
            if (type == 4) {
                setStateId(id);
                setStateIdError('');
            }
        }
        console.log('handledropdown', id, status, type)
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
                        <KYCStepProgressCard totalStep={5}
                            currentStep={2} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Address details'} />
                    </View>

                    {/* address one  */}
                    <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>

                        <Dropdown label={'Country*'}
                            type={'country'}
                            placeholder={'Select'}
                            title={'Country'}
                            error={countryIdError}
                            onSelect={(id, status) => _handleDropdown(id, status, 3)} />
                        {/* <CustomTextInput id={'country'}
                            placeholder={'Country'}
                            value={country}
                            autoCapitalize=''
                            focusId={focusId}
                            editable={true}
                            inputRef={countryRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('country')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => addressOneRef.current.focus()}
                            returnKeyType={'next'}
                            autoCompleteType={'off'}
                            error={countryError}
                            icon={'child-arrow'}
                            iconColor={COLORS.BLACK}
                            selectionColor={COLORS.GREY}
                            maxLength={null}
                            onChangeText={value => {
                                setCountry(value);
                            }}
                        /> */}

                        <CustomTextInput id={'addressOne'}
                            label={'Address line 1*'}
                            placeholder={'202, Madhav Apts, Jawahar Road.....'}
                            value={addressOne}
                            autoCapitalize=''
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
                            autoCapitalize=''
                            focusId={focusId}
                            // editable={true}
                            inputRef={addressTwoRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('addressOne')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => stateRef.current.focus()}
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
                                    placeholder={'Select'}
                                    // title={'State'}
                                    error={stateIdError}
                                    onSelect={(id, status) => _handleDropdown(id, status, 4)} />

                            </View>

                            <View style={[Styles.flexTwo, Styles.marginLeft8]}>
                                <CustomTextInput id={'city'}
                                    label={'City*'}
                                    placeholder={'Kannur'}
                                    value={city}
                                    autoCapitalize=''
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
                            autoCapitalize=''
                            focusId={focusId}
                            maxLength={6}
                            // editable={true}
                            inputRef={pincodeRef}
                            keyboardType={'numeric'}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('city')}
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
                            onPress={() => setCorresspondanceAddress(!correspondanceAddress)}
                            style={[Styles.rowCenter, Styles.paddingLeft4]}>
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
                        correspondanceAddress == true &&
                        // correspondance address inputs
                        <View>
                            <View style={[Styles.marginTop24]}>
                                <SectionTitle title={'Correspondance Address details'} />
                            </View>

                            <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>
                                <CustomTextInput id={'corresCountry'}
                                    placeholder={'country'}
                                    value={corresCountry}
                                    autoCapitalize=''
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={corresCountryRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresCountry')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => corresAddressOneRef.current.focus()}
                                    returnKeyType={'next'}
                                    icon={'child-arrow'}
                                    iconColor={COLORS.BLACK}
                                    autoCompleteType={'off'}
                                    error={corresCountryError}
                                    selectionColor={COLORS.GREY}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setCorresCountry(value);
                                    }}
                                />

                                <CustomTextInput id={'corresAddressOne'}
                                    label={'Address line 1*'}
                                    placeholder={'202, Madhav Apts, Jawahar Road.....'}
                                    value={corresAddressOne}
                                    autoCapitalize=''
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
                                    autoCapitalize=''
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={corresAddressTwoRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresAddressTwo')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => corresStateRef.current.focus()}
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
                                        <CustomTextInput id={'corresState'}
                                            label={'State*'}
                                            placeholder={'Kerala'}
                                            value={corresState}
                                            autoCapitalize=''
                                            focusId={focusId}
                                            // editable={true}
                                            inputRef={corresStateRef}
                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                            onFocus={() => _onFocusAnimation('corresState')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onSubmitEditing={() => corresCityRef.current.focus()}
                                            returnKeyType={'next'}
                                            autoCompleteType={'off'}
                                            icon={'child-arrow'}
                                            iconColor={COLORS.BLACK}
                                            error={corresStateError}
                                            maxLength={null}
                                            onChangeText={value => {
                                                setCorresState(value);
                                            }}
                                        />
                                    </View>

                                    <View style={[Styles.flexTwo, Styles.marginLeft8]}>
                                        <CustomTextInput id={'corresCity'}
                                            label={'City*'}
                                            placeholder={'Kannur'}
                                            value={corresCity}
                                            autoCapitalize=''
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
                                    autoCapitalize=''
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={corresPincodeRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('corresPincode')}
                                    onEndEditing={() => _onBlurAnimation()}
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
                        kycCompleted == false &&
                        // proof inputs
                        <View style={[Styles.paddingHorizontal16, Styles.paddingTop20]}>
                            <CustomTextInput id={'addressProof'}
                                label={'Address proof*'}
                                placeholder={'Select'}
                                value={addressProof}
                                autoCapitalize=''
                                focusId={focusId}
                                // editable={true}
                                inputRef={addressProofRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('addressProof')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => voterIdRef.current.focus()}
                                returnKeyType={'done'}
                                autoCompleteType={'off'}
                                icon={'child-arrow'}
                                iconColor={COLORS.BLACK}
                                error={addressProofError}
                                maxLength={null}
                                onChangeText={value => {
                                    setAddressProof(value);
                                }}
                            />

                            {
                                <CustomTextInput id={'voterId'}
                                    label={addressProofId == 1 ? 'Passport number*' : addressProofId == 2 ? 'Driving license*' : 'Voter ID number*'}
                                    placeholder={'98989IHHI'}
                                    value={voterId}
                                    autoCapitalize=''
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={voterIdRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('voterId')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => voterIdRef.current.focus()}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    error={voterIdError}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setVoterId(value);
                                    }}
                                />
                            }
                            {
                                (addressProofId == 1 || setAddressProofId == 2) &&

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
                    }

                    {/* file uploads */}
                    <View>
                        <FileSelector
                            label={addressProofId == 1 ? "Front side for name and DOB*(max. 5mb) " : "Upload front side*(max. 5mb)"}
                            data={dobDoc}
                            type={1}
                            docType={'image'}
                            error={dobDocError}
                            onSelect={_handleFileSelect} />

                        <FileSelector
                            label={addressProofId == 1 ? "Back side for address*(max. 5mb)" : "Upload back side*(max. 5mb)"}
                            data={addressDoc}
                            type={2}
                            docType={'image'}
                            error={addressDocError}
                            onSelect={_handleFileSelect} />
                    </View>

                </ScrollView>

                {/* primary button */}
                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                    <PrimaryButton label={'Save & continue'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handlePrimaryButton} />
                </View>


            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}