
/*
    File: bank-details.js
    Description:  bank details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../../Navigator/Tab';
import { CustomTextInput, RadioGroup, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';

const ACCOUNT_TYPE = [
    {
        id: 1,
        label: 'Savings'
    },
    {
        id: 2,
        label: 'Current'
    }
];

const JOINT_TYPE = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    }
];

export default function BankDetails() {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const accountNoRef = useRef();
    const nameRef = useRef();
    const ifscRef = useRef();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [accountNo, setAccountNo] = useState('');
    const [accountNoError, setAccountNoError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [accountType, setAccountType] = useState(1);
    const [ifsc, setIfsc] = useState('');
    const [ifscError, setIfscError] = useState('');
    const [jointType, setJointType] = useState(1);

    useEffect(() => {
        setAccountNoError('');
    }, [accountNo])

    useEffect(() => {
        setNameError('');
    }, [name])

    useEffect(() => {
        setIfscError('');
    }, [ifsc])

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    const _handleSelectAccountType = (data) => {
        if (type == 1) {
            setAccountType(data);
        } else if (type == 2) {
            setJointType(data);
        }
    }


    //validating 
    const validateFields = () => {
        if (accountNo.length == 0) {
            setAccountNoError('account number is required');
            accountNoRef.current.focus();
            return false;
        }
        if (name.length == 0) {
            setNameError('Name is required');
            nameRef.current.focus();
            return false;
        }
        if (ifsc.length == 0) {
            setIfscError('ifsc is required');
            ifscRef.current.focus();
            return false;
        }
    }

    //handling primary button
    const _handlePrimaryButton = () => {
        const is_valid = validateFields();
        if (is_valid == true) {
            navigation.navigate('nomineeDetail')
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
                        <SectionTitle title={'Bank details'} />
                    </View>

                    <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>
                        <CustomTextInput id={'accountNo'}
                            label={'Account number*'}
                            placeholder={'Eg:9879873232'}
                            value={accountNo}
                            autoCapitalize=''
                            focusId={focusId}
                            editable={true}
                            inputRef={accountNoRef}
                            keyboardType={"number-pad"}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('accountNo')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => nameRef.current.focus()}
                            returnKeyType={'next'}
                            autoCompleteType={'off'}
                            error={accountNoError}
                            selectionColor={COLORS.GREY}
                            maxLength={null}
                            onChangeText={value => {
                                setAccountNo(value);
                            }}
                        />

                        <CustomTextInput id={'name'}
                            label={'Account holder name*'}
                            placeholder={'Eg:James'}
                            value={name}
                            autoCapitalize=''
                            focusId={focusId}
                            editable={true}
                            inputRef={nameRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => nameRef.current.focus()}
                            returnKeyType={'next'}
                            autoCompleteType={'off'}
                            error={nameError}
                            selectionColor={COLORS.GREY}
                            maxLength={null}
                            onChangeText={value => {
                                setName(value);
                            }}
                        />
                    </View>

                    <RadioGroup
                        data={ACCOUNT_TYPE}
                        type={1}
                        marginTop={1}
                        label={"Account type*"}
                        selectedItem={accountType}
                        onSelectItem={_handleSelectAccountType} />

                    <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                        <CustomTextInput id={'ifsc'}
                            label={'IFSC code*'}
                            placeholder={'Eg:SBIN87878'}
                            value={ifsc}
                            autoCapitalize=''
                            focusId={focusId}
                            editable={true}
                            inputRef={ifscRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => ifscRef.current.focus()}
                            returnKeyType={'next'}
                            autoCompleteType={'off'}
                            error={ifscError}
                            selectionColor={COLORS.GREY}
                            maxLength={null}
                            onChangeText={value => {
                                setIfsc(value);
                            }}
                        />
                    </View>

                    <RadioGroup
                        data={JOINT_TYPE}
                        type={2}
                        marginTop={1}
                        label={"Is the bank account a joint account?"}
                        selectedItem={jointType}
                        onSelectItem={_handleSelectAccountType} />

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