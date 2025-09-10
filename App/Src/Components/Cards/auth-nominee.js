/*
    File: auth-nominee.js
    Description: auth nominee card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, memo } from 'react';
import { View, Text, Keyboard, TouchableOpacity } from 'react-native';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomInputV2, CustomTextInput, DatePicker, Dropdown, NomineeRadioGroup, PhoneInput, SectionTitle } from '../FormElement';
import { _formatDate, _getAge } from '../../../Helper';
import { RelationModal } from "../Modal";
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import RadioGroup from '../FormElement/radio-group';

export default memo(AuthNomineeCard);
function AuthNomineeCard(props) {

    // reference variables
    const nameRef = useRef();
    const allocationRef = useRef();
    const identityDocNumberRef = useRef();
    const phoneRef = useRef();
    const emailRef = useRef();
    const address1Ref = useRef();
    const address2Ref = useRef();
    const pincodeRef = useRef();


    // useState variables
    const [userGeneralData, setUserGeneralData] = useState([]);
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('JOHN DOE');
    const [namerError, setNamerError] = useState('');
    const [relation, setRelation] = useState(props.data.relation_id ? props.data.relation_id : '');
    const [relationError, setRelationError] = useState('');
    const [maxDate, setMaxDate] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [minorStatus, setMinorStatus] = useState(false);
    const [countryData, setCountryData] = useState([]);
    const [countryId, setCountryId] = useState(251);
    const [countryError, setCountryError] = useState('');
    const [allocation, setAllocation] = useState(props.data.allocation != null ? String(props.data.allocation) : null);
    const [allocationError, setAllocationError] = useState('');
    const [identityDocs, setIdentityDocs] = useState([]);
    const [identityDoc, setIdentityDoc] = useState(null);
    const [identityDocError, setIdentityDocError] = useState('');
    const [identityDocNumber, setIdentityDocNumber] = useState('');
    const [identityDocNumberError, setIdentityDocNumberError] = useState('');
    const [countryCode, setCountryCode] = useState('+91');
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [sameAsMyAddress, setSameAsMyAddress] = useState(true);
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

    // dropdown component handlers
    const [showRelationModal, setRelationModalStatus] = useState(false);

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
        setRelationError('');
    }, [relation]);

    useEffect(() => {
        setAllocationError('');
    }, [allocation]);

    useEffect(() => {
        setIdentityDocError('');
    }, [identityDoc]);

    useEffect(() => {
        setPhoneError('');
    }, [phone]);

    useEffect(() => {
        setEmailError('');
    }, [email]);

    useEffect(() => {
        setAddressLine1Error('');
    }, [addressLine1]);

    useEffect(() => {
        setAddressLine2Error('');
    }, [addressLine2]);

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

    const _handleNomineeRelationModal = (relation_modal_status) => {
        setRelationModalStatus(relation_modal_status);
    }

    function _handleDropdown(data, status, type, name) {
        if (type === 1) {   // nominee relation
            setRelation(data.id);
            setRelationError('');
            setRelationModalStatus(status);
        };
        if (type == 2) {    // identity document
            setIdentityDoc(data.id);
            setIdentityDocError('');
        }
        if (type == 3) {
            setCountryId(data.id);
            setCountryError('');
        }
        if (type == 4) {
            if (id.id !== stateId) {
                _getCityList(id.id);
            }
            setStateId(id.id);
            setStateName(id.name);
            setStateError('');
        }
        if (type == 5) {
            setCityId(id.id);
            setCity(id.name);
            setCityError('');
        }
    }

    const _handleNomineeRelation = (selected_id, status, type) => {
        setRelation(selected_id);
        setRelationError('');
        setRelationModalStatus(status);
    }

    const _closeModal = (type) => {
        if (type == 1) {
            setRelationModalStatus(false);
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

    // Function - handling country selection
    const _handleCountryCode = (code) => {
        setCountryCode(code);
        setPhone('');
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
                setCityData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        <View style={[props.index < 2 [Styles.borderBottomWidth1, { borderBottomColor: COLORS.LIGHT_GREY }]]}>
            <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>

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

                <Dropdown label={'Relation*'}
                    isV2={true}
                    data={props.nomineeRelation}
                    type={'relation'}
                    selectedId={relation}
                    placeholder={'Select'}
                    error={relationError}
                    updateModalStatus={_handleNomineeRelationModal}
                    onSelect={(id, status) => _handleDropdown(id, status, 1)} />

                <DatePicker label={'Date of birth*'}
                    isV2={true}
                    maxDate={maxDate}
                    value={dateOfBirth}
                    error={dateOfBirthError}
                    onConfirm={_handleDate} />

                <CustomInputV2 id={'allocation'}
                    label={'Allocation%*'}
                    placeholder={'24'}
                    value={allocation}
                    autoCapitalize=''
                    focusId={focusId}
                    editable={true}
                    maxLength={3}
                    inputRef={allocationRef}
                    keyboardType={"number-pad"}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    onFocus={() => setFocusId('allocation')}
                    onEndEditing={() => setFocusId('')}
                    onSubmitEditing={() => allocationRef?.current?.blur()}
                    returnKeyType={'next'}
                    secureTextEntry={false}
                    autoCompleteType={'off'}
                    selectionColor={COLORS.GREY}
                    error={allocationError}
                    onChangeText={value => {
                        setAllocation(value);
                    }} />

                <Dropdown label={'Select Identity document*'}
                    isV2={true}
                    data={identityDocs}
                    type={'identityDocument'}
                    selectedId={identityDoc}
                    placeholder={'Select'}
                    error={identityDocError}
                    onSelect={(id, status) => _handleDropdown(id, status, 2)} />

                <CustomInputV2 id={'idenityDocNumber'}
                    label={`Identity document number*`}
                    placeholder={'Eg:BZTPN7362A'}
                    value={identityDocNumber}
                    autoCapitalize='words'
                    focusId={focusId}
                    editable={true}
                    inputRef={identityDocNumberRef}
                    placeholderTextColor={COLORS.LAVENDER_GREY}
                    returnKeyType={'next'}
                    keyboardType={'default'}
                    secureTextEntry={false}
                    autoCompleteType={'off'}
                    selectionColor={COLORS.GREY}
                    error={identityDocNumberError}
                    maxLength={null}
                    onFocus={() => setFocusId('idenityDocNumber')}
                    onEndEditing={() => setFocusId('')}
                    onSubmitEditing={() => { phoneRef.current?.focus() }}
                    onChangeText={value => {
                        setIdentityDocNumber(value);
                    }} />

                <PhoneInput id={'phone'}
                    isV2={true}
                    isCountriesDisabled={false}
                    countryCode={countryCode}
                    label={'Mobile Number*'}
                    placeholder={'Enter mobile number'}
                    value={phone}
                    focusId={focusId}
                    editable={true}
                    inputRef={phoneRef}
                    error={phoneError}
                    returnKeyType={'done'}
                    keyboardType={'number-pad'}
                    onFocus={() => setFocusId('phone')}
                    onBlur={() => setFocusId('')}
                    onSubmitEditing={() => emailRef.current?.focus()}
                    onChangeCountryCode={_handleCountryCode}
                    onChangeText={(value) => setPhone(value)} />

                <CustomInputV2 id={'email'}
                    label={'Email*'}
                    placeholder={'Enter your email'}
                    value={email}
                    autoCapitalize='none'
                    focusId={focusId}
                    editable={true}
                    inputRef={emailRef}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    returnKeyType={'done'}
                    keyboardType={'email-address'}
                    secureTextEntry={false}
                    autoCompleteType={'off'}
                    selectionColor={COLORS.GREY}
                    error={emailError}
                    onFocus={() => setFocusId('email')}
                    onBlur={() => setFocusId('')}
                    onSubmitEditing={() => emailRef.current?.blur()}
                    onChangeText={text => {
                        setEmail(text?.trim()?.toLowerCase());
                    }} />

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => setSameAsMyAddress(!sameAsMyAddress)}
                    style={[Styles.rowCenter, Styles.marginBottom24]}>
                    <Icon name={sameAsMyAddress == true ? 'box-check' : 'box-uncheck'}
                        size={CONSTANTS.Width24}
                        color={COLORS.BLUE}
                        style={[Styles.marginRight8]} />
                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, { color: '#212121CC' }]}>
                        Same as my address
                    </Text>
                </TouchableOpacity>

                {
                    (sameAsMyAddress == false) && (
                        <View>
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
                                }}
                            />
                        </View>
                    )
                }
            </View>

            {/* nominee relation */}
            {
                (showRelationModal == true) &&
                <RelationModal show={showRelationModal}
                    title={'Nominee relation'}
                    data={props.nomineeRelation}
                    selectedId={relation}
                    onClose={() => _closeModal(1)}
                    onSelect={_handleNomineeRelation} />
            }
        </View>
    )
}