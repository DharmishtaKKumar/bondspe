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
import { CustomTextInput, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';


export default function Address() {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const countryRef = useRef();
    const addressOneRef = useRef();
    const addressTwoRef = useRef();
    const stateRef = useRef();
    const cityRef = useRef();
    const corresCountryRef = useRef();
    const corresAddressOneRef = useRef();
    const corresAddressTwoRef = useRef();
    const corresStateRef = useRef();
    const corresCityRef = useRef();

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
    const [focusId, setFocusId] = useState('');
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
        setCorresCityError('')
    }, [corresCity])

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    //validating 
    const validateFields = () => {
        if (country.length == 0) {
            setCountryError('country name is required');
            countryRef.current.focus();
            return false;
        }
        if (addressOne.length == 0) {
            setAddressOneError('address is required');
            addressOneRef.current.focus();
            return false;
        }
        if (addressTwo.length == 0) {
            setAddressTwoError('address is required');
            addressTwoRef.current.focus();
            return false;
        }
        if (state.length == 0) {
            setStateError('state is required');
            stateRef.current.focus();
            return false;
        }
        if (city.length == 0) {
            setCityError('city is required');
            cityRef.current.focus();
            return false;
        }
        if (corresCountry.length == 0) {
            setCorresCountryError('country is required');
            corresCountryRef.current.focus();
            return false;
        }
        if (corresAddressOne.length == 0) {
            setCorresAddressOneError('address is required');
            corresAddressOneRef.current.focus();
            return false;
        }
        if (corresAddressTwo.length == 0) {
            setCorresAddressTwoError('address is required');
            corresAddressTwoRef.current.focus();
            return false;
        }
        if (corresState.length == 0) {
            setCorresStateError('state is required');
            corresStateRef.current.focus();
            return false;
        }
        if (corresCity.length == 0) {
            setCorresCityError('city is required');
            corresCityRef.current.focus();
            return false;
        }
        return true;
    }

    //handling primary button
    const _handlePrimaryButton = () => {
        const is_valid = validateFields();
        if (is_valid == true) {
            navigation.navigate('')
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* custom header */}
                    <CustomHeader type={1}
                        label={"Account setup"} />

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Address details'} />
                    </View>

                    <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>
                        <CustomTextInput id={'country'}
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
                        />

                        <CustomTextInput id={'addressOne'}
                            label={'Address line 1*'}
                            placeholder={'Eg: 202, Madhav Apts, Jawahar Road.....'}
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
                            placeholder={'Eg: 202, Madhav Apts, Jawahar Road.....'}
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
                                <CustomTextInput id={'state'}
                                    label={'State*'}
                                    placeholder={'Kerala'}
                                    value={state}
                                    autoCapitalize=''
                                    focusId={focusId}
                                    // editable={true}
                                    inputRef={stateRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('state')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => cityRef.current.focus()}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    icon={'child-arrow'}
                                    iconColor={COLORS.BLACK}
                                    error={stateError}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setState(value);
                                    }}
                                />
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
                                    // onSubmitEditing={() => countryRef.current.focus()}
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

                        {
                            correspondanceAddress == true ?

                                <View>
                                    <View style={[Styles.marginTop24]}>
                                        <SectionTitle title={'Correspondance Address details'} />
                                    </View>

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
                                        placeholder={'Eg: 202, Madhav Apts, Jawahar Road.....'}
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
                                        placeholder={'Eg: 202, Madhav Apts, Jawahar Road.....'}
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

                                </View>
                                :

                                <View style={[Styles.marginBottom70]} />

                        }
                    </View>
                </ScrollView>

                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                    <PrimaryButton label={'Save & continue'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handlePrimaryButton} />
                </View>


            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}