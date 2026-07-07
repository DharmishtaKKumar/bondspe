/*
    File: add-edit-bank.js
    Description: add or edit bank page
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image, Modal, Keyboard } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from '../../Components/Button';
import { CustomInputV2, Dropdown, FileSelector, RadioGroup } from '../../Components/FormElement';
import { Store } from '../../../Store';
import { BankVerifyingModal, InfoModal } from '../../Components/Modal';
import { _getSignupProgress } from '../../../Helper';
import { ActivityIndicators, IFSHIndicator } from '../../Components/Activity-Indicator';
import { KYCStepProgressCard } from '../../Components/Cards';
import { ToastView } from '../../Components/Toast';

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

export default function AddEditBank(props) {

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // reference variables
    const accountNumberRef = useRef();
    const nameRef = useRef();
    const ifscCodeRef = useRef();
    const verifyTimeoutRef = useRef(null);

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [routeParams, setRouteParams] = useState(props.route.params);
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);
    const [isNRI, setIsNRI] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri == true);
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
    const [showVerifyingModal, setShowVerifyingModal] = useState(false);
    const [showConsecutiveFailureModal, setShowConsecutiveFailureModal] = useState(false);
    const [ifscTrue, setIfscTrue] = useState(false);
    const [bankList, setBankList] = useState([]);
    const [bankError, setBankError] = useState('');
    const [selectedBankId, setSelectedBankId] = useState(null);
    const [branchList, setBranchList] = useState([]);
    const [branchError, setBranchError] = useState('');
    const [selectedBranchId, setSelectedBranchId] = useState(null);
    const [loadBranch, setLoadBranch] = useState(false);

    // Cleanup verification poll timer on unmount
    useEffect(() => {
        return () => {
            if (verifyTimeoutRef.current) {
                clearTimeout(verifyTimeoutRef.current);
                verifyTimeoutRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        _getDetails();
        _getBankList();
    }, []);

    useEffect(() => {
        if (selectedBankId != null) {
            _branchList();
        } else {
            setBranchList([]);
        }
    }, [selectedBankId])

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

    useEffect(() => {
        setBankError('');
    }, [selectedBankId]);

    useEffect(() => {
        setBranchError('');
    }, [selectedBranchId]);

    // handling back to home
    const _bankToHome = () => {
        setShowpennyDropSuccessModal(false);
        navigation.popToTop();
    }

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    // handling document file input
    function _handleFileSelect(data, type) {
        if (type == 1) {
            setBankDoc(data);
        }
    }

    // handle consecutive failure get help
    const _handleGetHelp = () => {
        setShowConsecutiveFailureModal(false);
        navigation.popToTop();
        navigation.navigate('support');
    }


    // handling occupation type dropdown data
    function _handleDropdown(data, status, type) {
        if (status == true && type == 1) {
            setSelectedBankId(data);
        } else if (type == 2) {
            setIfscTrue(false);
            setIfscCode(status);
            setSelectedBankId(null);
        }
    };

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
        if (ifscTrue == true) {
            if (selectedBankId == null) {
                setBankError('Please select bank name');
                return false;
            } else if (selectedBranchId == null) {
                setBranchError('Please select branch name');
                return false;
            }
        } else if (ifscCode.length == 0) {
            setIfscCodeError(`Please provide your bank's IFSC`);
            ifscCodeRef.current.focus();
            return false;
        }
        if (routeParams.type == 'ADD' && isNRI == true && bankDoc.length == 0) {
            setBankDocError('Please upload the required document');
            return false;
        }
        return true;
    }

    // API - adding or editing bank
    const _addEditBank = () => {
        let is_valid = _validateFields();
        if (is_valid) {
            if (routeParams.type == 'EDIT') {
                _updateBank();
            } else {
                _addBank();
            }
        }
    }

    // API - editing an existing bank (profile endpoint; may require penny-drop re-verification)
    const _updateBank = async () => {
        let is_get = false;
        let api = 'profile/bank/update';
        let params = {
            account_number: accountNumber,
            account_holder_name: name,
            account_type: accountType,
            ifsc: ifscCode,
            is_default: false,
            bank_id: routeParams?.data?.id,
            bank_proof_url: isNRI ? bankDoc : null,
        }
        try {
            Keyboard.dismiss();
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                if (response?.data?.should_verify == true) {
                    // RI with changed acct/IFSC/type — re-verification required; poll penny-drop status
                    setApiLoading(false);
                    setShowVerifyingModal(true);
                    _verifyBank();
                } else if (response?.data?.mandate_url != null) {
                    // No re-verification (NRI always; RI with unchanged details) — proceed to mandate
                    setApiLoading(false);
                    navigation.navigate('webview', {
                        type: 2,
                        url: response.data.mandate_url,
                        title: 'Create bank mandate',
                    });
                } else {
                    setApiLoading(false);
                    navigation.pop(2);
                }
            } else {
                setApiLoading(false);
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
            setApiLoading(false);
        }
    }

    // API - adding a bank (v3 save-bank + penny-drop / NRI proof verification)
    const _addBank = async () => {
        let is_get = false;
        let api = 'kyc/save-bank';
        let params = {
            account_number: accountNumber,
            account_holder_name: name,
            account_type: accountType,
            ifsc: ifscCode,
            is_default: false,
            bank_proof_url: isNRI ? bankDoc : null,
        }
        try {
            Keyboard.dismiss();
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, 'v3');
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                // RI & NRI: penny-drop verification — poll status
                setApiLoading(false);
                setShowVerifyingModal(true);
                _verifyBank();
            } else {
                setApiLoading(false);
                if (response?.data?.consecutive_bank_failure == true) {
                    setShowConsecutiveFailureModal(true);
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
            setApiLoading(false);
        }
    }

    // API - check bank verification status (RI & NRI penny-drop)
    const _verifyBank = async () => {
        let is_get = true;
        let api = 'kyc/check-bank-verification';
        try {
            let response = await Service(is_get, api, null, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                let status = response.data?.status;
                if (status === 'SUCCESS') {
                    setShowVerifyingModal(false);
                    setTimeout(() => {
                        setShowpennyDropSuccessModal(true);
                    }, Platform.OS == 'ios' ? 600 : 200);
                } else if (status === 'PENDING') {
                    if (isFocused) {
                        verifyTimeoutRef.current = setTimeout(() => {
                            _verifyBank();
                        }, 10000);
                    }
                } else if (status === 'FAILED') {
                    setShowVerifyingModal(false);
                    if (response?.data?.proof_required == true) {
                        navigation.replace('verifyBank');
                    } else {
                        Toast.show({ type: 'failure', text1: response.data?.message ?? 'Bank verification failed' });
                    }
                }
            } else {
                setShowVerifyingModal(false);
                if (response?.data?.consecutive_bank_failure == true) {
                    setShowConsecutiveFailureModal(true);
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
            setShowVerifyingModal(false);
        }
    }

    // API - get details from signup progress
    const _getDetails = async () => {
        if (routeParams?.type == 'EDIT') {
            setAccountNumber(routeParams?.data?.account_number);
            setName(routeParams?.data?.account_holder_name);
            setAccountType(routeParams?.data?.account_type_id);
            setIfscCode(routeParams?.data?.ifsc);
            setBankDoc(routeParams?.data?.proof ?? '');
        }
        setScreenLoading(false);
    }

    // API - get bank list
    async function _getBankList() {
        let is_get = false;
        let api = 'general/banks';
        let params = {
            query: null
        }
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setBankList(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }
    }

    // API - get branch list
    async function _branchList() {
        setLoadBranch(true);
        let is_get = false;
        let api = 'general/branches';
        let params = {
            bank_id: selectedBankId,
            query: null
        }
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setBranchList(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }
        setLoadBranch(false);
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
                    label={routeParams?.type == 'EDIT' ? 'Edit Bank' : 'Add Bank'} />

                {
                    (screenLoading) ? (
                        <IFSHIndicator type={2} />
                    ) : (
                        <View style={[Styles.flexOne]}>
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
                                        returnKeyType={'next'}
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
                                        returnKeyType={'done'}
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

                                    {
                                        (!ifscTrue) ? (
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
                                        ) : (
                                            <View>
                                                <Dropdown label={'Bank name*'}
                                                    isV2={true}
                                                    type={'bankName'}
                                                    data={bankList}
                                                    placeholder={'Select'}
                                                    selectedId={selectedBankId}
                                                    error={bankError}
                                                    onSelect={(data, status) => _handleDropdown(data, status, 1)} />

                                                <Dropdown label={'Branch*'}
                                                    isV2={true}
                                                    type={'branchName'}
                                                    data={branchList}
                                                    placeholder={'Select'}
                                                    disabled={branchList.length == 0}
                                                    selectedId={selectedBranchId}
                                                    error={branchError}
                                                    loading={loadBranch}
                                                    onSelect={(data, status) => _handleDropdown(data, status, 2)} />
                                            </View>
                                        )
                                    }

                                    <View style={[Styles.marginTop6]}>
                                        {
                                            (ifscTrue == false) ?
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.marginTopMinus24, Styles.justifyFlexEnd, Styles.marginRight16, Styles.marginBottom24]}
                                                    hitSlop={CONSTANTS.normalHitSlop}
                                                    onPress={() => setIfscTrue(true)}>
                                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.textAlignRight, Styles.textAlignFlexEnd, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                        Find IFSC code
                                                    </Text>
                                                    <View style={[Styles.borderBottomWidth1, Styles.width104, Styles.positionAbsoluteRight, Styles.borderColorBlue]} />
                                                </TouchableOpacity>
                                                :
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.marginTopMinus24, Styles.justifyFlexEnd, Styles.marginRight16, Styles.marginBottom24]}
                                                    hitSlop={CONSTANTS.normalHitSlop}
                                                    onPress={() => setIfscTrue(false)}>
                                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.textAlignRight, Styles.textAlignFlexEnd, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                        Go back
                                                    </Text>
                                                    <View style={[Styles.borderBottomWidth1, Styles.Width59, Styles.positionAbsoluteRight, Styles.borderColorBlue]} />
                                                </TouchableOpacity>
                                        }
                                    </View>

                                    <RadioGroup data={YES_NO}
                                        type={1}
                                        wrapperStyle={[Styles.marginBottom16, { paddingHorizontal: 0 }]}
                                        label={'Is the bank account a joint account?*'}
                                        addMargin={true}
                                        selectedItem={isJointAccount}
                                        onSelectItem={(id, type) => setIsJointAccount(id)} />

                                    {
                                        (isNRI == true) && (
                                            <FileSelector label={routeParams.type == 'ADD' ? "Cancelled cheque image*(max. 5mb) " : "Cancelled cheque image (max. 5mb) "}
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

                                    {
                                        (routeParams.type == 'ADD' && isNRI == false) && (
                                            <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.padding8, Styles.borderRadius16, Styles.backgroundColorLightOrange]}>
                                                <Icon name={'info-circle'}
                                                    size={CONSTANTS.Width12}
                                                    color={COLORS.GOLDEN_ORANGE}
                                                    style={[Styles.marginRight4, Styles.marginTop2]} />

                                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorGoldenOrange]}>
                                                    We’ll debit ₹1 from your account to verify the details. We’ll refund this once the verification is complete.
                                                </Text>
                                            </View>
                                        )
                                    }
                                </View>
                            </ScrollView>

                            <View style={[Styles.padding16]}>
                                <PrimaryButton label={routeParams.type == 'EDIT' ? 'Update' : 'Add'}
                                    loading={apiLoading}
                                    btnStyle={[Styles.borderRadius10]}
                                    onPress={() => _addEditBank()} />
                            </View>
                        </View>
                    )
                }

                {
                    (showVerifyingModal) && (
                        <BankVerifyingModal visible={showVerifyingModal} />
                    )
                }

                {
                    (showpennyDropSuccessModal) && (
                        <InfoModal show={showpennyDropSuccessModal}
                            image={require('../../../Assets/images/success.png')}
                            title={'Verification successful'}
                            description={'Now you can create the SIP mandate for smooth investments.'}
                            primaryBtnTxt={'Back to Home'}
                            onPrimarySubmit={_bankToHome} />
                    )
                }

                {
                    (showConsecutiveFailureModal) && (
                        <InfoModal show={showConsecutiveFailureModal}
                            image={require('../../../Assets/images/bank-pending.png')}
                            title={'Verification unsuccessful'}
                            description={`We're unable to verify your bank account after multiple attempts. Please contact our support team for assistance.`}
                            primaryBtnTxt={'Get help'}
                            onPrimarySubmit={_handleGetHelp} />
                    )
                }

                {
                    (apiLoading == true && routeParams.type == 'ADD') && (
                        <Modal animationType={'fade'}
                            statusBarTranslucent
                            transparent
                            onRequestClose={() => null}
                            visible={apiLoading}>

                            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                                <View style={[{ height: '50%' }, Styles.fullWidth, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.backgroundColorWhite, Styles.center]}>
                                    <Image source={require('../../../Assets/images/spinning-loader.gif')}
                                        resizeMode={'contain'}
                                        style={[Styles.heightWidth88, Styles.alignSelfCenter, Styles.marginBottom12]} />

                                    <Text style={[Styles.paddingHorizontal20, Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight20, Styles.textAlignCenter, { color: '#000000' }]}>
                                        Your verification is in progressing...
                                    </Text>
                                </View>
                            </View>
                        </Modal>
                    )
                }
            </KeyboardAvoidingView>

            {/* Toast view */}
            <ToastView />
        </SafeAreaView>
    )
}