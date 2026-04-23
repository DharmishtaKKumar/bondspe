/*
    File: fatca-updates.js
    Description:  fatca updates screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native, react-native-toast-message
    Version:V1.1
*/

import React, { useEffect, useState, useRef } from 'react';
import { View, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from '../../Components/Banner';
import { IFSHIndicator } from '../../Components/Activity-Indicator';
import { CustomInputV2, Dropdown, DatePicker } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Service } from '../../../Service';
import { Store } from '../../../Store';

export default function FatcaUpdates(props) {

    // navigation variable
    const navigation = useNavigation();

    // ref variables
    const countryOfBirthRef = useRef();
    const placeOfBirthRef = useRef();
    const tinNumberRef = useRef();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [focusId, setFocusId] = useState('');
    const [isNRI, setIsNRI] = useState(false);

    const [countryData, setCountryData] = useState([]);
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

    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        _getCountry();
    }, []);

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

    // text input focus / blur
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle dropdown selection
    function _handleDropdown(item, status) {
        if (status == true) {
            setNationalityCountryId(item.id);
        }
    }

    // handle date confirm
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

    // validate fields top to bottom
    function _validateFields() {
        if (!nationalityCountryId) {
            setNationalityCountryError('Please select your nationality country');
            return false;
        }
        if (countryOfBirth.trim().length == 0) {
            setCountryOfBirthError('Please enter your country of birth');
            return false;
        }
        if (placeOfBirth.trim().length == 0) {
            setPlaceOfBirthError('Please enter your place of birth');
            return false;
        } else if (placeOfBirth.trim().toLowerCase() === countryOfBirth.trim().toLowerCase()) {
            setPlaceOfBirthError('Place of birth cannot be same as country of birth');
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
                return false;
            }
        }
        return true;
    }

    // handle submit
    function _handleSubmit() {
        if (_validateFields()) {
            setApiLoading(true);
            _updateCustomerDetails();
        }
    }

    // API - get country data
    async function _getCountry() {
        let is_get = true;
        let api = 'general/countries';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            // console.log(api, 'response |', JSON.stringify(response));
            
            if (response.status_code == 200) {
                let SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS_DATA;
                setIsNRI(SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri ?? false);
                setCountryData(response.data.countries_for_address);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setScreenLoading(false);
        } catch (error) {
            setScreenLoading(false);
        }
    }

    // API - update customer details
    async function _updateCustomerDetails() {
        let is_get = false;
        let api = 'kyc/update-customer-details';
        let params = {
            nationality_country_id: nationalityCountryId,
            country_of_birth: countryOfBirth.trim(),
            place_of_birth_city: placeOfBirth.trim(),
        };
        if (isNRI) {
            params.tax_residency_from_date = _formatDateForApi(applicableFromDate);
            params.tax_residency_to_date = _formatDateForApi(applicableToDate);
            params.tax_id_type = tinNumber.trim();
        }
        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', response, params);
            
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message ?? 'Details updated successfully' });
                setTimeout(() => {
                    navigation.goBack();
                }, 1000);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            setApiLoading(false);
        }
    }

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                isV2={true}
                label={"FATCA updates"} />

            {
                (screenLoading) ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <IFSHIndicator type={2} />
                    </View>
                ) : (
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        enabled={true}
                        style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            showsVerticalScrollIndicator={false}>

                            <View style={[Styles.paddingHorizontal16, Styles.paddingTop4]}>

                                {/* nationality country */}
                                <Dropdown label={'Nationality country*'}
                                    isV2={true}
                                    type={'country'}
                                    data={countryData}
                                    selectedId={nationalityCountryId}
                                    placeholder={'Select'}
                                    error={nationalityCountryError}
                                    onSelect={_handleDropdown} />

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
                                    onFocus={() => _onFocusAnimation('countryOfBirth')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => placeOfBirthRef.current.focus()}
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
                                    onFocus={() => _onFocusAnimation('placeOfBirth')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => placeOfBirthRef.current.blur()}
                                    onChangeText={value => {
                                        setPlaceOfBirth(value);
                                    }} />

                                {
                                    isNRI && (
                                        <>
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
                                                onFocus={() => _onFocusAnimation('tinNumber')}
                                                onEndEditing={() => _onBlurAnimation()}
                                                onSubmitEditing={() => tinNumberRef.current.blur()}
                                                onChangeText={value => {
                                                    setTinNumber(value);
                                                }} />
                                        </>
                                    )
                                }
                            </View>
                        </ScrollView>

                        {/* submit button */}
                        <View style={[Styles.marginBottom24, Styles.paddingHorizontal16]}>
                            <PrimaryButton label={"Submit"}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={_handleSubmit} />
                        </View>
                    </KeyboardAvoidingView>
                )
            }
        </SafeAreaView>
    )
}
