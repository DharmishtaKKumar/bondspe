
/*
    File: bank-details.js
    Description:  bank details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, Fragment } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { CustomTextInput, FileSelector, RadioGroup, SectionTitle, Dropdown } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';

// account type data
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

// joint type data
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

export default function BankDetails(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const accountNoRef = useRef();
    const nameRef = useRef();
    const ifscRef = useRef();
    const accountProofRef = useRef();

    //useState variables
    const [is_kyc_complaint, set_kyc_complaint] = useState(props.route.params.status);
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');

    const [accountNo, setAccountNo] = useState('');
    const [accountNoError, setAccountNoError] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [accountType, setAccountType] = useState(1);
    const [ifsc, setIfsc] = useState('');
    const [ifscError, setIfscError] = useState('');
    const [jointType, setJointType] = useState(1);
    const [accountProof, setAccountProof] = useState('');
    const [accountProofError, setAccountProofError] = useState('');
    const [bankDoc, setBankDoc] = useState([]);
    const [bankDocError, setBankDocError] = useState('');

    // clear account number error
    useEffect(() => {
        setAccountNoError('');
    }, [accountNo])

    // clear name error
    useEffect(() => {
        setNameError('');
    }, [name])

    // clear ifsc code error
    useEffect(() => {
        setIfscError('');
    }, [ifsc])

    // clear account proof error
    useEffect(() => {
        setAccountProofError('');
    }, [accountProof])

    // clear bank doc error
    useEffect(() => {
        setBankDocError('');
    }, [bankDoc])

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // handle account type selection 
    const _handleSelectAccountType = (data, type) => {
        console.log('selected item data  ::=>', data, type);
        if (type == 1) {
            setAccountType(data);
        } else if (type == 2) {
            setJointType(data);
        }
    }

    //validating 
    const validateFields = () => {
        let IFSC_Regex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
        if (accountNo.length == 0) {
            setAccountNoError('account number is required');
            accountNoRef.current.focus();
            return false;
        } else if (/[^0-9]/g.test(accountNo)) {
            setAccountNoError('Enter a valid account number');
            accountNoRef.current.focus();
            return false;
        }
        else if (name.length == 0) {
            setNameError('Name is required');
            nameRef.current.focus();
            return false;
        }
        else if (ifsc.length == 0) {
            setIfscError('ifsc is required');
            ifscRef.current.focus();
            return false;
        }
        else if (IFSC_Regex.test(ifsc) == false) {
            setIfscError('Enter a valid IFSC code');
            ifscRef.current.focus();
            return false;
        }
        else if (is_kyc_complaint == false) {
            if (accountProof.length == 0) {
                setAccountProofError('Account proof document is required');
                accountProofRef.current.focus();
                return false;
            } else if (bankDoc.length == 0) {
                setBankDocError('Please upload the document');
                return false;
            }
        }
        return true;
    }


    //handling document file input
    function _handleFileSelect(data, type) {
        if (type == 1) {
            setBankDoc(data);
        }
    }

    //handling primary button
    const _handlePrimaryButton = () => {
        const is_valid = validateFields();
        if (is_valid == true) {
            navigation.navigate('nomineeDetail', { status: is_kyc_complaint });
        }
    }

    // handling occupation type dropdown data
    function _handleDropdown(id, status, type) {
        setAccountProof(id);
        setAccountProofError('');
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
                        <KYCStepProgressCard totalStep={(is_kyc_complaint == true) ? 4 : 5}
                            currentStep={3} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Bank details'} />
                    </View>

                    <View style={[Styles.paddingBottom74]}>
                        <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>
                            <CustomTextInput id={'accountNo'}
                                label={'Account number*'}
                                placeholder={'9879873232'}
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
                                placeholder={'James'}
                                value={name}
                                autoCapitalize='words'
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
                                placeholder={'SBIN87878'}
                                value={ifsc}
                                autoCapitalize='characters'
                                focusId={focusId}
                                editable={true}
                                inputRef={ifscRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('name')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => { (is_kyc_complaint == false) && accountProofRef.current.focus() }}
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
                        <Fragment>
                            {
                                (is_kyc_complaint == false) &&
                                <Fragment>
                                    <View style={[Styles.paddingHorizontal16]}>

                                        <Dropdown label={'Bank account proof*'}
                                            type={'bankAccountProof'}
                                            selectedId={accountProof}
                                            placeholder={'Select'}
                                            error={accountProofError}
                                            onSelect={(id, status) => _handleDropdown(id, status, 1)} />
                                    </View>

                                    < FileSelector
                                        label={"Upload*(max. 5mb) "}
                                        data={bankDoc}
                                        type={1}
                                        docType={'image'}
                                        error={bankDocError}
                                        onRemoveDoc={() => setBankDoc('')}
                                        onSelect={_handleFileSelect} />

                                </Fragment>
                            }

                            <RadioGroup
                                data={JOINT_TYPE}
                                type={2}
                                label={"Is the bank account a joint account?"}
                                selectedItem={jointType}
                                onSelectItem={_handleSelectAccountType} />
                        </Fragment>

                    </View>
                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                        <PrimaryButton label={'Save & continue'}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={_handlePrimaryButton} />
                    </View>
                </ScrollView>



            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}