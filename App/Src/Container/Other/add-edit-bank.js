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
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from '../../Components/Button';
import { CustomInputV2, Dropdown, FileSelector, RadioGroup } from '../../Components/FormElement';
import { Store } from '../../../Store';
import { InfoModal } from '../../Components/Modal';
import { _getSignupProgress } from '../../../Helper';
import { ActivityIndicators } from '../../Components/Activity-Indicator';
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

    // reference variables
    const accountNumberRef = useRef();
    const nameRef = useRef();
    const ifscCodeRef = useRef();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [pennyDropLoading, setPennyDropLoading] = useState(false);
    const [routeParams, setRouteParams] = useState(props.route.params);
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
    const [showpennyDropSuccessModal, setShowpennyDropSuccessModal] = useState(false);
    const [ifscTrue, setIfscTrue] = useState(false);
    const [bankList, setBankList] = useState([]);
    const [bankError, setBankError] = useState('');
    const [selectedBankId, setSelectedBankId] = useState(null);
    const [branchList, setBranchList] = useState([]);
    const [branchError, setBranchError] = useState('');
    const [selectedBranchId, setSelectedBranchId] = useState(null);
    const [loadBranch, setLoadBranch] = useState(false);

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
        return true;
    }

    // API - adding or editing bank
    const _addEditBank = async () => {
        let is_valid = _validateFields();

        if (is_valid) {
            let is_get = false;
            let api = 'profile/bank/update';
            let params = {
                account_number: accountNumber,
                account_holder_name: name,
                account_type: accountType,
                ifsc: ifscCode,
                is_joint_account: isJointAccount == 1 ? true : false,
                is_default: false,
            }

            if (routeParams.type == 'EDIT') {
                params.bank_id = routeParams?.data?.id;
            }

            try {
                Keyboard.dismiss();
                setApiLoading(true);
                if (routeParams.type == 'ADD') setPennyDropLoading(true);
                let response = await Service(is_get, api, params, undefined, true);
                console.log(api, 'response |', response, params);

                if (response.status_code == 200) {
                    if (routeParams?.type == 'EDIT') {
                        navigation.pop(2);
                    } else {
                        setTimeout(() => {
                            setShowpennyDropSuccessModal(true);
                        }, Platform.OS == 'ios' ? 1000 : 200);
                    }
                } else {
                    Toast.show({ type: 'failure', text1: response.message });
                }
                setApiLoading(false);
                setPennyDropLoading(false);
            } catch (error) {
                console.log(api, 'catch error |', error);
            }
        }
    }

    // API - get details from signup progress
    const _getDetails = async () => {
        if (routeParams?.type == 'EDIT') {
            setAccountNumber(routeParams?.data?.account_number);
            setName(routeParams?.data?.account_holder_name);
            setAccountType(routeParams?.data?.account_type_id);
            setIfscCode(routeParams?.data?.ifsc);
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
                        <ActivityIndicators />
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
                                        (routeParams.type == 'ADD') && (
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
                    (showpennyDropSuccessModal) && (
                        <InfoModal show={showpennyDropSuccessModal}
                            image={require('../../../Assets/images/success.png')}
                            title={'Penny drop verification successful'}
                            description={'Now you can create the SIP mandate for smooth investments.'}
                            primaryBtnTxt={'Back to Home'}
                            onPrimarySubmit={_bankToHome} />
                    )
                }

                {
                    (pennyDropLoading == true) && (
                        <Modal animationType={'fade'}
                            statusBarTranslucent
                            transparent
                            onRequestClose={() => null}
                            visible={pennyDropLoading}>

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

            {/* Toast view */}
            <ToastView />
        </SafeAreaView>
    )
}