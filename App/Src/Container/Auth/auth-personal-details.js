/* File : auth-personal-details.js
 * Description : personal details page of the authentication flow
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking, Image } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { PrimaryButton } from '../../Components/Button';
import { AmountTextInput, CustomInputV2, DatePicker, Dropdown, FileSelector, RadioGroup } from '../../Components/FormElement';
import { _formatDate } from '../../../Helper';
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { KYCStepProgressCard } from '../../Components/Cards';

const GENDERS = [
    {
        id: 1,
        display_name: 'Male'
    },
    {
        id: 2,
        display_name: 'Female'
    },
    {
        id: 3,
        display_name: 'Others'
    },
];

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
    const address1Ref = useRef();
    const address2Ref = useRef();
    const pincodeRef = useRef();
    const proofNumberRef = useRef();
    const corresAddressLine1Ref = useRef();
    const corresAddressLine2Ref = useRef();
    const corresPinCodeRef = useRef();

    // useState variables
    const [userGeneralData, setUserGeneralData] = useState([]);
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('JOHN DOE');
    const [namerError, setNamerError] = useState('');
    const [maxDate, setMaxDate] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [minorStatus, setMinorStatus] = useState(false);
    const [gender, setGender] = useState(1);
    const [martialStatus, setMartialStatus] = useState(1);
    const [indianCitizen, setIndianCitizen] = useState(1);
    const [otherCountryTaxPayer, setOtherCountryTaxPayer] = useState(2);
    const [occupationId, setOccupationId] = useState(null);
    const [occupationIdError, setOccupationIdError] = useState('');
    const [incomeSourceId, setIncomeSourceId] = useState(null);
    const [incomeSourceIdError, setIncomeSourceIdError] = useState('');
    const [income, setIncome] = useState('');
    const [incomeError, setIncomeError] = useState('');
    const [countryData, setCountryData] = useState([]);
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
    const [isNRI, setIsNRI] = useState(true);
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

    useEffect(() => {
        _maxDate(18);
        _getCountry();
        let general_info = Store.getState().Reducer.USER_KYC_DATA;
        setUserGeneralData(general_info);
    }, []);

    useEffect(() => {
        setNamerError('');
    }, [name]);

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
    }, [countryId]);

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

    // Function handling primary button
    const _updateDetails = async () => {
        if (isNRI) {
            navigation.navigate('authAttachDocuments');
        } else {
            navigation.navigate('authNomineeDetails');
        }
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
        }
        else if (type == 2) {
            setBackSideDoc(data);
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

    // handling occupation type dropdown data
    function _handleDropdown(id, status, type) {
        if (status == true) {
            if (type == 1) {
                setOccupationId(id);
            } else if (type == 2) {
                setIncomeSourceId(id);
            } else if (type == 3) {
                setCountryId(id);
            } else if (type == 4) {
                if (id.id !== stateId) {
                    _getCityList(id.id, 1);
                }
                setStateId(id.id);
                setStateName(id.name);
                setStateError('');
            } else if (type == 5) {
                setCityId(id.id);
                setCity(id.name);
                setCityError('');
            } else if (type == 6) {
                setAddressProofId(data);
                setAddressProofIdError('');
            } else if (type == 7) {
                setCorresCountrId(data);
            } else if (type == 8) {
                if (id.id !== corresStateId) {
                    _getCityList(id.id, 2);
                }
                setCorresStateId(id.id);
                setCorresStateName(id.name);
                setCorresStateError('');
            } else if (type == 9) {
                setCorresCityId(id.id);
                setCorresCityName(id.name);
                setCorresCityError('');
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
                <CustomHeader type={1}
                    isV2={true}
                    label={"Personal Details"} />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.marginTop16]}>

                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom16]}>
                        <KYCStepProgressCard totalStep={isNRI ? 4 : 2}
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

                        <RadioGroup data={GENDERS}
                            type={1}
                            wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                            label={"Your gender*"}
                            addMargin={true}
                            selectedItem={gender}
                            onSelectItem={_handleSelectItem} />

                        <RadioGroup data={MARTIAL_STATUS}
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

                        <RadioGroup data={YES_NO}
                            type={3}
                            wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                            label={"Are you an Indian citizen?*"}
                            addMargin={true}
                            selectedItem={indianCitizen}
                            onSelectItem={_handleSelectItem} />

                        <RadioGroup data={YES_NO}
                            type={4}
                            wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                            label={"Are you a tax-paying resident in any other country?*"}
                            addMargin={true}
                            selectedItem={otherCountryTaxPayer}
                            onSelectItem={_handleSelectItem} />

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
                    </View>

                    <View style={[Styles.borderBottomColorLiteGrey, Styles.borderBottomWidth1, Styles.marginTop8, Styles.marginBottom24]} />

                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginBottom16]}>
                            Address Details
                        </Text>

                        <Dropdown label={'Country*'}
                            isV2={true}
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
                            returnKeyType={'next'}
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
                            keyboardType={'numeric'}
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

                        {
                            (differentCorrespondenceAddress) && (
                                <View>
                                    <Dropdown label={'Country*'}
                                        isV2={true}
                                        type={'country'}
                                        data={countryData}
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
                                        onSubmitEditing={() => corresAddressLine2Ref?.current?.blur()}
                                        returnKeyType={'next'}
                                        autoCompleteType={'off'}
                                        error={corresAddressLine2Error}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setCorresAddressLine2(value);
                                        }} />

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

                                    <CustomInputV2 id={'corres_pincode'}
                                        label={'Pincode*'}
                                        placeholder={'787878'}
                                        value={corresPinCode}
                                        focusId={focusId}
                                        inputRef={corresPinCodeRef}
                                        keyboardType={'numeric'}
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
                            (isNRI) && (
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
                    <PrimaryButton label={isNRI ? 'Save & Continue' : "Update"}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _updateDetails()} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}