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
import { AmountTextInput, CustomInputV2, DatePicker, Dropdown, RadioGroup } from '../../Components/FormElement';
import { _formatDate } from '../../../Helper';
import { Store } from '../../../Store';
import { Service } from '../../../Service';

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

    // Function handling primary button
    const _updateDetails = async () => {
        //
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
                            type={'country'}
                            data={countryData}
                            selectedId={countryId}
                            placeholder={'Select'}
                            error={countryError}
                            onSelect={(id, status) => _handleDropdown(id, status, 3)} />


                    </View>
                </ScrollView>

                {/* get started button */}
                <View style={[Styles.padding16]}>
                    <PrimaryButton label={"Update"}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _updateDetails()} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}