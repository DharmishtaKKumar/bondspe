/*
    File: add-bank-auth.js
    Description: auth flow adding bank screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from '../../Components/Button';
import { CustomInputV2, RadioGroup } from '../../Components/FormElement';

const ACCOUNT_TYPES = [
    {
        id: 1,
        label: 'Savings',
    },
    {
        id: 2,
        label: 'Current',
    },
];

const YES_NO = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    }
];

export default function AddBankAuth(props) {

    // navigation variables
    const navigation = useNavigation();

    // reference variables
    const accountNumberRef = useRef();
    const nameRef = useRef();
    const ifscCodeRef = useRef();

    // useState variables
    const [focusId, setFocusId] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [accountNumberError, setAccountNumberError] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [accountType, setAccountType] = useState(1);
    const [ifscCode, setIfscCode] = useState('');
    const [ifscCodeError, setIfscCodeError] = useState('');
    const [isJointAccount, setIsJointAccount] = useState(2);

    useEffect(() => {
        setAccountNumberError('');
    }, [accountNumber]);

    useEffect(() => {
        setNameError('');
    }, [name]);

    useEffect(() => {
        setIfscCodeError('');
    }, [ifscCode]);

    // Function - fields validation
    const _validateFields = async () => {
        // if (accountNumber)
        return true;
    }

    // API - adding bank
    const _addBank = () => {
        let is_valid = _validateFields();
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
                    label={"Add Bank"} />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    showsVerticalScrollIndicator={false}>

                    <View style={[Styles.paddingHorizontal16]}>
                        <CustomInputV2 id={'accNumber'}
                            label={'Accont number*'}
                            placeholder={'1234567890'}
                            value={accountNumber}
                            focusId={focusId}
                            inputRef={accountNumberRef}
                            keyboardType={'numeric'}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => setFocusId('accNumber')}
                            onEndEditing={() => setFocusId('')}
                            onSubmitEditing={() => nameRef.current?.focus()}
                            returnKeyType={'done'}
                            autoCompleteType={'off'}
                            error={accountNumberError}
                            maxLength={6}
                            onChangeText={value => {
                                setAccountNumber(value);
                            }} />

                        <CustomInputV2 id={'name'}
                            label={`Accont holder name*`}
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
                            error={nameError}
                            maxLength={null}
                            onFocus={() => setFocusId('name')}
                            onEndEditing={() => setFocusId('')}
                            onSubmitEditing={() => { nameRef.current?.blur() }}
                            onChangeText={value => {
                                setName(value);
                            }} />

                        <RadioGroup data={ACCOUNT_TYPES}
                            type={1}
                            wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                            label={'Account Type*'}
                            addMargin={true}
                            selectedItem={accountType}
                            onSelectItem={(id, type) => setAccountType(id)} />

                        <CustomInputV2 id={'ifsc'}
                            label={`IFSC Code*`}
                            placeholder={'FDRL00178235'}
                            value={ifscCode}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={ifscCodeRef}
                            placeholderTextColor={COLORS.LAVENDER_GREY}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={ifscCodeError}
                            maxLength={null}
                            onFocus={() => setFocusId('ifsc')}
                            onEndEditing={() => setFocusId('')}
                            onSubmitEditing={() => { ifscCodeRef.current?.blur() }}
                            onChangeText={value => {
                                setIfscCode(value);
                            }} />

                        <RadioGroup data={YES_NO}
                            type={1}
                            wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                            label={'Is the bank account a joint account?*'}
                            addMargin={true}
                            selectedItem={isJointAccount}
                            onSelectItem={(id, type) => setIsJointAccount(id)} />
                    </View>
                </ScrollView>

                <View style={[Styles.padding16]}>
                    <PrimaryButton label={"Add"}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _addBank()} />
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}