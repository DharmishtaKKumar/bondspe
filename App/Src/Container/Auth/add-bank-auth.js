/*
    File: add-bank-auth.js
    Description: auth flow adding bank screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image, Modal, Keyboard } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from '../../Components/Button';
import { CustomInputV2, FileSelector, RadioGroup } from '../../Components/FormElement';
import { Store } from '../../../Store';
import { InfoModal } from '../../Components/Modal';
import { _getSignupProgress } from '../../../Helper';
import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { KYCStepProgressCard } from '../../Components/Cards';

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
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [isKycComplaint, setIsKycComplaint] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA.kyc_data?.is_kyc_compliant);
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);
    const [focusId, setFocusId] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [accountNumberError, setAccountNumberError] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [accountType, setAccountType] = useState(Store.getState().Reducer.USER_KYC_DATA?.bank_account_types[0]?.id);
    const [ifscCode, setIfscCode] = useState('');
    const [ifscCodeError, setIfscCodeError] = useState('');
    const [isJointAccount, setIsJointAccount] = useState(2);
    const [bankDoc, setBankDoc] = useState('');
    const [bankDocError, setBankDocError] = useState('');
    const [showpennyDropSuccessModal, setShowpennyDropSuccessModal] = useState(false);

    useEffect(() => {
        _getDetails();
    }, []);

    useEffect(() => {
        setAccountNumberError('');
    }, [accountNumber]);

    useEffect(() => {
        setNameError('');
    }, [name]);

    useEffect(() => {
        setIfscCodeError('');
    }, [ifscCode]);

    useEffect(() => {
        setBankDocError('');
    }, [bankDoc]);

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    //handling document file input
    function _handleFileSelect(data, type) {
        if (type == 1) {
            setBankDoc(data);
        }
    }

    // Function - add nominee details page
    const _addNomineeDetails = () => {
        setShowpennyDropSuccessModal(false);
        navigation.navigate('nomineeDetailAuth', {
            is_kyc_compliant: isKycComplaint
        });
    }

    // Function - fields validation
    const _validateFields = () => {
        if (accountNumber.length == 0) {
            setAccountNumberError('Provide your bank account number');
            accountNumberRef.current?.focus();
            return false;
        }
        if (accountNumber.length <= 8) {
            setAccountNumberError('Please enter valid account number');
            accountNumberRef.current?.focus();
            return false;
        }
        if (name.length == 0) {
            setNameError('Provide your full name, as it is a required field');
            nameRef.current.focus();
            return false;
        } else if (name.length <= 1) {
            setNameError('Name must contain atleast 2 character');
            nameRef.current.focus();
            return false;
        }
        if (ifscCode.length == 0) {
            setIfscCodeError(`Please provide your bank's IFSC`);
            ifscCodeRef.current.focus();
            return false;
        }
        if (isKycComplaint === false) {
            if (bankDoc.length == 0) {
                setBankDocError('Please upload the required document');
                return false;
            }
        }
        return true;
    }

    // API - adding bank
    const _addBank = async () => {
        let is_valid = _validateFields();

        if (is_valid) {
            let is_get = false;
            let api = 'kyc/save-bank';
            let params = {
                account_number: accountNumber,
                account_holder_name: name,
                account_type: accountType,
                ifsc: ifscCode,
                is_joint_account: isJointAccount == 1 ? true : false,
                bank_proof_url: !isKycComplaint ? bankDoc : null
            }

            try {
                Keyboard.dismiss();
                setApiLoading(true);
                let response = await Service(is_get, api, params, undefined, true);
                console.log(api, 'response |', response, params);

                if (response.status_code == 200) {
                    setTimeout(() => {
                        setShowpennyDropSuccessModal(true);
                    }, Platform.OS == 'ios' ? 1000 : 200);
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
                setApiLoading(false);
            } catch (error) {
                console.log(api, 'catch error |', error);
            }
        }
    }

    // API - get details from signup progress
    const _getDetails = async () => {
        let signup_progress = await _getSignupProgress();
        let bank_details = signup_progress?.data?.kyc_data?.bank_details;
        if (signup_progress?.data?.kyc_data?.is_kyc_compliant == false) {
            if (bank_details?.length > 0) {
                setAccountNumber(bank_details[0]?.account_number);
                setName(bank_details[0]?.account_holder_name);
                setAccountType(bank_details[0]?.account_type_id);
                setIfscCode(bank_details[0]?.ifsc);
                // joint account param is needed here
                setBankDoc(bank_details[0]?.proof ?? '');
            }
        }
        setScreenLoading(false);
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

                {
                    (screenLoading) ? (
                        <ActivityIndicators />
                    ) : (
                        <View style={[Styles.flexOne]}>
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                showsVerticalScrollIndicator={false}>

                                <View style={[Styles.paddingHorizontal16, Styles.marginBottom16]}>
                                    <KYCStepProgressCard totalStep={isKycComplaint ? 3 : 4}
                                        currentStep={2} />
                                </View>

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

                                    <RadioGroup data={userGeneralData?.bank_account_types}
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
                                        returnKeyType={'done'}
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
                                            setIfscCode(value?.toUpperCase());
                                        }} />

                                    <RadioGroup data={YES_NO}
                                        type={1}
                                        wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                                        label={'Is the bank account a joint account?*'}
                                        addMargin={true}
                                        selectedItem={isJointAccount}
                                        onSelectItem={(id, type) => setIsJointAccount(id)} />

                                    {
                                        (isKycComplaint == false) && (
                                            <FileSelector label={"Cancelled cheque image*(max. 5mb) "}
                                                fileName={bankDoc}
                                                isV2={true}
                                                type={1}
                                                docType={'image'}
                                                error={bankDocError}
                                                wrapperStyle={[{ paddingHorizontal: 0 }]}
                                                onRemoveDoc={() => setBankDoc('')}
                                                onToastError={_handleToastError}
                                                onSelect={_handleFileSelect} />
                                        )
                                    }
                                </View>
                            </ScrollView>

                            <View style={[Styles.padding16]}>
                                <PrimaryButton label={"Add"}
                                    loading={apiLoading}
                                    btnStyle={[Styles.borderRadius10]}
                                    onPress={() => _addBank()} />
                            </View>
                        </View>
                    )
                }

                {
                    (showpennyDropSuccessModal) && (
                        <InfoModal show={showpennyDropSuccessModal}
                            image={require('../../../Assets/images/success.png')}
                            title={'Penny drop verification successful'}
                            description={'Now you can create the SIP mandate for smooth investments.'}
                            primaryBtnTxt={'Add Nominee Details'}
                            onPrimarySubmit={_addNomineeDetails} />
                    )
                }

                {
                    (apiLoading == true) && (
                        <Modal animationType={'fade'}
                            statusBarTranslucent
                            transparent
                            visible={apiLoading}>

                            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                                <View style={[{ height: '50%' }, Styles.fullWidth, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.backgroundColorWhite, Styles.center]}>
                                    <Image source={require('../../../Assets/images/spinning-loader.gif')}
                                        resizeMode={'contain'}
                                        style={[Styles.heightWidth88, Styles.alignSelfCenter, Styles.marginBottom12]} />

                                    <Text style={[Styles.paddingHorizontal20, Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight20, Styles.textAlignCenter, { color: '#000000' }]}>
                                        Your penny drop verification is in progressing...
                                    </Text>
                                </View>
                            </View>
                        </Modal>
                    )
                }

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}