/*
    File: bank-details.js
    Description:  bank details screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native, react-native-toast-message, react-redux
    Version:V1.1
*/

import React, { useState, useRef, useEffect, Fragment } from 'react';
import { View, KeyboardAvoidingView, Text, ScrollView, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { CustomTextInput, FileSelector, RadioGroup, SectionTitle, Dropdown } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';
import { _getSignupProgress } from '../../../Helper';

// joint type data
const JOINT_ACCOUNT_TYPE = [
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
    const confirmAccountNoRef = useRef();
    const nameRef = useRef();
    const ifscRef = useRef();
    const accountProofRef = useRef();

    const signUpProgressData = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const bankProgressData = signUpProgressData.kyc_data?.bank_details != undefined ? signUpProgressData.kyc_data?.bank_details : null;

    // Drop-down list data
    const accountTypeList = useSelector((state) => state.Reducer.USER_KYC_DATA.bank_account_types ? state.Reducer.USER_KYC_DATA.bank_account_types : []);
    // const bankProofList= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.bank_account_types ? state.Reducer.USER_KYC_DATA.bank_account_types : [] );

    //useState variables
    const [isKycComplaint, setKycComplaint] = useState(signUpProgressData.kyc_data?.is_kyc_compliant);
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');

    const [bankDoc, setBankDoc] = useState((!isKycComplaint && signUpProgressData != null && signUpProgressData.kyc_data?.bank_proof_url) ? signUpProgressData.kyc_data?.bank_proof_url : '');
    const [accountNo, setAccountNo] = useState((bankProgressData != null && bankProgressData.account_number) ? bankProgressData.account_number : '');
    const [confirmAccountNo, setConfirmAccountNo] = useState((bankProgressData != null && bankProgressData.account_number) ? bankProgressData.account_number : '');
    const [name, setName] = useState((bankProgressData != null && bankProgressData.account_holder_name) ? bankProgressData.account_holder_name : '');
    const [accountType, setAccountType] = useState((bankProgressData != null && bankProgressData.account_type_id) ? bankProgressData.account_type_id : accountTypeList[0]?.id);
    const [ifsc, setIfsc] = useState((bankProgressData != null && bankProgressData.ifsc) ? bankProgressData.ifsc : '');
    const [accountNoError, setAccountNoError] = useState('');
    const [confirmAccountNoError, setConfirmAccountNoError] = useState('');
    const [nameError, setNameError] = useState('');
    const [ifscError, setIfscError] = useState('');
    const [jointType, setJointType] = useState(2);
    // const [accountProof, setAccountProof] = useState('');
    // const [accountProofError, setAccountProofError] = useState('');
    const [bankDocError, setBankDocError] = useState('');
    const [confirmVisible, setConfirmVisible] = useState(false);
    const [ifscTrue, setIfscTrue] = useState(false);
    const [bankList, setBankList] = useState([]);
    const [bankError, setBankError] = useState('');
    const [selectedBankId, setSelectedBankId] = useState(null);
    const [branchList, setBranchList] = useState([]);
    const [branchError, setBranchError] = useState('');
    const [selectedBranchId, setSelectedBranchId] = useState(null);
    const [loadBranch, setLoadBranch] = useState(false);

    useEffect(() => {
        _bankList();
    }, []);

    useEffect(() => {
        if (selectedBankId != null) {
            _branchList();
        } else {
            setBranchList([]);
        }
    }, [selectedBankId])

    // clear account number error
    useEffect(() => {
        setAccountNoError('');
    }, [accountNo]);

    useEffect(() => {
        setConfirmAccountNoError('');
    }, [confirmAccountNo]);

    // useEffect(()=> {  // for testing purpose
    //     _getProgressData();
    // },[])

    // clear name error
    useEffect(() => {
        setNameError('');
    }, [name]);

    // clear ifsc code error
    useEffect(() => {
        setIfscError('');
    }, [ifsc]);

    // clear account proof error
    // useEffect(() => {
    //     setAccountProofError('');
    // }, [accountProof]);

    // clear bank doc error
    useEffect(() => {
        setBankDocError('');
    }, [bankDoc]);

    useEffect(() => {
        setBankError('');
    }, [selectedBankId]);

    useEffect(() => {
        setBranchError('');
    }, [selectedBranchId]);


    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    //Function - masked account number
    const MaskedAccountNumber = ({ value }) => {
        console.log('value', value);
        const maskedValue = value.replace(/.(?=.{4})/g, '*'); // Masking all but the last four digits
        return <Text>{maskedValue}</Text>;
    };

    // handle account type selection 
    const _handleSelectAccountType = (data, type) => {
        if (type == 1) {
            setAccountType(data);
        } else if (type == 2) {
            setJointType(data);
        }
    }

    //validating 
    const _validateFields = () => {
        let IFSC_Regex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
        if (accountNo.length == 0) {
            setAccountNoError('Provide your bank account number');
            accountNoRef.current.focus();
            return false;
        } else if (accountNo.length <= 8) {
            setAccountNoError('Please enter valid account number');
            accountNoRef.current.focus();
            return false;
        }
        if (confirmAccountNo.length == 0) {
            setConfirmAccountNoError('Provide your bank account number to confirm');
            confirmAccountNoRef.current.focus();
            return false;
        } else if (accountNo != confirmAccountNo) {
            setConfirmAccountNoError('The account numbers is not matching');
            confirmAccountNoRef.current.focus();
            return false;
        }
        else if (name.length == 0) {
            setNameError('Provide your full name, as it is a required field');
            nameRef.current.focus();
            return false;
        } else if (name.length <= 1) {
            setNameError('Name must contain atleast 2 character');
            nameRef.current.focus();
            return false;
        }
        // else if (/([a-zA-Z]{2,}).*?\1/.test(name) == false) {
        //     setNameError('Name must contain atleast 2 character');
        //     nameRef.current.focus();
        //     return false;
        // }
        // else if (ifsc.length == 0) {
        //     setIfscError(`Please provide your bank's IFSC`);
        //     ifscRef.current.focus();
        //     return false;
        // }
        if (ifscTrue == true) {
            if (selectedBankId == null) {
                setBankError('Please select bank name');
                return false;
            } else if (selectedBranchId == null) {
                setBranchError('Please select branch name');
                return false;
            }
        } else if (ifsc.length == 0) {
            setIfscError(`Please provide your bank's IFSC`);
            ifscRef.current.focus();
            return false;
        }
        // else if (IFSC_Regex.test(ifsc) == false) {
        //     setIfscError('Enter a valid IFSC code');
        //     ifscRef.current.focus();
        //     return false;
        // }
        else if (isKycComplaint === false) {
            // if (accountProof.length === 0) {
            //     setAccountProofError('Account proof document is required');
            //     // accountProofRef.current.focus();      //? accountProof section is dropDown so "accountProofRef.current.focus()" is getting undefined error
            //     return false;
            // } else 
            if (bankDoc.length === 0) {
                setBankDocError('Please upload the required document');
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
    };

    //handling primary button
    const _handlePrimaryButton = () => {
        const is_valid = _validateFields();
        if (is_valid == true) {
            setApiLoading(true);
            _updateBankDetails();
        }
    }

    // handling occupation type dropdown data
    function _handleDropdown(data, status, type) {
        if (status == true && type == 1) {
            setSelectedBankId(data);
        } else if (type == 2) {
            setIfscTrue(false);
            setIfsc(status);
            setSelectedBankId(null);
        }
    };

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    //Function - to handle the IFSC
    const _handleIfsc = () => {
        setIfscTrue(true);
    }

    //Function to goback
    const _handleGoback = () => {
        setIfscTrue(false);
    }

    // API - get bank list
    async function _bankList() {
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
            // console.log('dndcdcm', response);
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

    // API - handle personal details
    async function _updateBankDetails() {
        let is_get = false;
        let api = 'kyc/save-bank';
        let params = {
            account_number: accountNo,
            account_holder_name: name,
            account_type: accountType,
            ifsc: ifsc,
            // is_joint_account: (jointType === 1),
        }

        if (isKycComplaint === false) {
            params.bank_proof_url = bankDoc;
        };

        try {
            let response = await Service(is_get, api, params, null, 'v3');
            // console.log('Response :: ', response)
            if (response.status_code == 200) {
                let update_signup_progress = await _getSignupProgress();
                navigation.navigate('nomineeDetail', { params }, { status: isKycComplaint });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            console.log('api error', error);
            // setApiLoading(false);
        }

    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges= {CONSTANTS.edges}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account setup"} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                        <KYCStepProgressCard totalStep={(isKycComplaint == true) ? 5 : 7}
                            currentStep={isKycComplaint == true ? 4 : 5} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Bank details'} />
                    </View>

                    <View style={[Styles.paddingBottom74]}>
                        <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>
                            <CustomTextInput id={'accountNo'}
                                label={'Account number*'}
                                placeholder={'5011997610'}
                                value={accountNo}
                                focusId={focusId}
                                editable={true}
                                inputRef={accountNoRef}
                                keyboardType={"number-pad"}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                returnKeyType={'next'}
                                autoCompleteType={'off'}
                                error={accountNoError}
                                selectionColor={COLORS.GREY}
                                maxLength={18}
                                secureTextEntry={!confirmVisible}
                                onFocus={() => _onFocusAnimation('accountNo')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => confirmAccountNoRef.current.focus()}
                                onChangeText={value => {
                                    setAccountNo(value);
                                }}
                            />

                            {confirmVisible ? (
                                <MaskedAccountNumber value={confirmAccountNumber} />
                            ) : (

                                <CustomTextInput id={'accountNo'}
                                    label={'Confirm account number*'}
                                    placeholder={'5011997610'}
                                    value={confirmAccountNo}
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={confirmAccountNoRef}
                                    keyboardType={"number-pad"}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    returnKeyType={'next'}
                                    autoCompleteType={'off'}
                                    error={confirmAccountNoError}
                                    selectionColor={COLORS.GREY}
                                    maxLength={18}
                                    secureTextEntry={!confirmVisible}
                                    onFocus={() => _onFocusAnimation('accountNo')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => nameRef.current.focus()}
                                    onChangeText={value => {
                                        setConfirmAccountNo(value);
                                    }}
                                />
                            )}

                            <CustomTextInput id={'name'}
                                label={'Account holder name*'}
                                placeholder={'James'}
                                value={name}
                                autoCapitalize='words'
                                focusId={focusId}
                                editable={true}
                                inputRef={nameRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                returnKeyType={'next'}
                                autoCompleteType={'off'}
                                error={nameError}
                                selectionColor={COLORS.GREY}
                                maxLength={null}
                                onFocus={() => _onFocusAnimation('name')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => nameRef.current.focus()}
                                onChangeText={value => {
                                    setName(value);
                                }}
                            />
                        </View>

                        <RadioGroup label={"Account type*"}
                            type={1}
                            data={accountTypeList}
                            numColumns={2}
                            wrapperStyle={[Styles.marginTop4]}
                            itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                            selectedItem={accountType}
                            onSelectItem={_handleSelectAccountType} />

                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                            {

                                (ifscTrue == false) ?
                                    <View>
                                        <CustomTextInput id={'ifsc'}
                                            label={'IFSC code*'}
                                            placeholder={'SBIN87878'}
                                            value={ifsc}
                                            autoCapitalize='characters'
                                            focusId={focusId}
                                            editable={true}
                                            inputRef={ifscRef}
                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                            returnKeyType={'done'}
                                            autoCompleteType={'off'}
                                            error={ifscError}
                                            selectionColor={COLORS.GREY}
                                            maxLength={11}
                                            onFocus={() => _onFocusAnimation('name')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onChangeText={value => {
                                                setIfsc(value);
                                            }}
                                        />


                                    </View>
                                    :
                                    <View>
                                        <Dropdown label={'Bank name*'}
                                            type={'bankName'}
                                            data={bankList}
                                            placeholder={'Select'}
                                            selectedId={selectedBankId}
                                            error={bankError}
                                            onSelect={(data, status) => _handleDropdown(data, status, 1)} />

                                        <Dropdown label={'Branch*'}
                                            type={'branchName'}
                                            data={branchList}
                                            placeholder={'Select'}
                                            disabled={branchList.length ==0}
                                            selectedId={selectedBranchId}
                                            error={branchError}
                                            loading= {loadBranch}
                                            onSelect={(data, status) => _handleDropdown(data, status, 2)} />
                                    </View>
                            }
                        </View>
                        {
                            (ifscTrue == false) ?
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.marginTopMinus24, Styles.justifyFlexEnd, Styles.marginRight16, Styles.marginBottom24]}
                                    hitSlop={CONSTANTS.normalHitSlop}
                                    onPress={() => _handleIfsc()}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.textAlignRight, Styles.textAlignFlexEnd, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                        Find IFSC code
                                    </Text>
                                    <View style={[Styles.borderBottomWidth1, Styles.width104, Styles.positionAbsoluteRight, Styles.borderColorBlue]} />
                                </TouchableOpacity>
                                :
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.marginTopMinus24, Styles.justifyFlexEnd, Styles.marginRight16, Styles.marginBottom24]}
                                    hitSlop={CONSTANTS.normalHitSlop}
                                    onPress={() => _handleGoback()}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.textAlignRight, Styles.textAlignFlexEnd, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                        Go back
                                    </Text>
                                    <View style={[Styles.borderBottomWidth1, Styles.Width59, Styles.positionAbsoluteRight, Styles.borderColorBlue]} />
                                </TouchableOpacity>
                        }

                        <Fragment>
                            {
                                (isKycComplaint == false) &&
                                <Fragment>
                                    {/* <View style={[Styles.paddingHorizontal16]}>     //? commented for this phase

                                        <Dropdown label={'Bank account proof*'}
                                            // data={}
                                            type={'bankAccountProof'}
                                            selectedId={accountProof}
                                            placeholder={'Select'}
                                            error={accountProofError}
                                            onSelect={(id, status) => _handleDropdown(id, status, 1)} />
                                    </View> */}

                                    <FileSelector label={"Cancelled cheque image*(max. 5mb) "}
                                        fileName={bankDoc}
                                        type={1}
                                        docType={'image'}
                                        error={bankDocError}
                                        onRemoveDoc={() => setBankDoc('')}
                                        onToastError={_handleToastError}
                                        onSelect={_handleFileSelect} />
                                </Fragment>
                            }

                            {/* <RadioGroup data={JOINT_ACCOUNT_TYPE}
                                type={2}
                                label={"Is the bank account a joint account?"}
                                selectedItem={jointType}
                                onSelectItem={_handleSelectAccountType} /> */}
                        </Fragment>
                    </View>
                </ScrollView>

                {/* save and continue button */}
                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.marginTop8]}>
                    <PrimaryButton label={'Save & continue'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handlePrimaryButton} />
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}