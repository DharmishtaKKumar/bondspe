
/*
    File: bank-details.js
    Description:  bank details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, Fragment } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView, Alert } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { CustomTextInput, FileSelector, RadioGroup, SectionTitle, Dropdown } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';
import { _getSignupProgress } from '../../../Helper';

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

    const signUpProgessData= useSelector( (state) =>  state.Reducer.SINGUP_PROGRESS_DATA ? state.Reducer.SINGUP_PROGRESS_DATA : null );
    const bankProgressData= signUpProgessData.kyc_data?.bank_details != undefined ? signUpProgessData.kyc_data?.bank_details : null;
    
    // Drop-down list data
    const accountTypeList= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.bank_account_types ? state.Reducer.USER_KYC_DATA.bank_account_types : [] );
    // const bankProofList= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.bank_account_types ? state.Reducer.USER_KYC_DATA.bank_account_types : [] );

    //useState variables
    const [isKycComplaint, setKycComplaint] = useState(props.route.params.status);
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');

    const [bankDoc, setBankDoc] = useState(( !isKycComplaint && signUpProgessData != null && signUpProgessData.kyc_data?.bank_proof_url)? signUpProgessData.kyc_data?.bank_proof_url : '' );
    const [accountNo, setAccountNo] = useState( (bankProgressData != null && bankProgressData.account_number)? bankProgressData.account_number : '' );
    const [name, setName] = useState((bankProgressData != null && bankProgressData.account_holder_name)? bankProgressData.account_holder_name : '' );
    const [accountType, setAccountType] = useState((bankProgressData != null && bankProgressData.account_type_id)? bankProgressData.account_type_id : accountTypeList[0]?.id );
    const [ifsc, setIfsc] = useState((bankProgressData != null && bankProgressData.ifsc)? bankProgressData.ifsc : '' );
    const [accountNoError, setAccountNoError] = useState('');
    const [nameError, setNameError] = useState('');
    const [ifscError, setIfscError] = useState('');
    const [jointType, setJointType] = useState(1);
    const [accountProof, setAccountProof] = useState('');
    const [accountProofError, setAccountProofError] = useState('');
    const [bankDocError, setBankDocError] = useState('');

    // clear account number error
    useEffect(() => {
        setAccountNoError('');
    }, [accountNo])

    // useEffect(()=> {  // for testing purpose
    //     _getProgressData();
    // },[])
    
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
        // console.log('selected item data  ::=>', data, type);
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
        else if (isKycComplaint === false) {
            // if (accountProof.length === 0) {     //? Validation removed for Bank account proof dropDown
            //     setAccountProofError('Account proof document is required');
            //     // accountProofRef.current.focus();      //? accountProof section is dropDown so "accountProofRef.current.focus()" is getting undefined error
            //     return false;
            // } else 
            if (bankDoc.length === 0) {
                setBankDocError('Please upload the document');
                return false;
            }
        }
        return true;
    }


    //handling document file input
    function _handleFileSelect(data, type) {
        if (type == 1) {
            // console.log('dd ||',data)
            setBankDoc(data);
        }
    };

    //handling primary button
    const _handlePrimaryButton = () => {
        const is_valid = validateFields();
        if (is_valid) {
            setApiLoading(true);
            _updateBankDetails();
        }
    }

    // handling occupation type dropdown data
    function _handleDropdown(id, status, type) {
        setAccountProof(id);
        setAccountProofError('');
    };

    //TODO: INITIAL SETTING done for testing purpose
    // async function _getProgressData() {
    //     let updated_data= await _getSignupProgress();

    //     if (updated_data.status_code === 200) {     
    //         setBankDoc(updated_data.data.kyc_data?.bank_proof_url);
    //         setAccountNo(updated_data.data.kyc_data?.bank_details?.account_number);
    //         setName(updated_data.data.kyc_data?.bank_details?.account_holder_name);
    //         setAccountType(updated_data.data.kyc_data?.bank_details?.account_type_id);
    //         setIfsc(updated_data.data.kyc_data?.bank_details?.ifsc);
    //     };
    // };

    // API - handle personal details
    async function _updateBankDetails() {
        let is_get = false;
        let api = 'kyc/save-bank';
        let params = {
            account_number: accountNo,
            account_holder_name: name,
            account_type: accountType,
            ifsc: ifsc,
            is_joint_account: (jointType === 1),
        }

        // adding bank_proof_url to params for NON-KYC user
        if (isKycComplaint === false) {
            params.bank_proof_url = bankDoc;
        };

        try {
            let response = await Service(is_get, api, params);
            // console.log('submit bank response ::=>', {params}, JSON.stringify(response));
            if (response.status_code == 200) {
                let update_signup_progress= await _getSignupProgress();
                // console.log("_getSignupProgress ||", update_signup_progress);
                navigation.navigate('nomineeDetail', { status: isKycComplaint });
            } else {
                Alert.alert(`Failed ${response.status_code}`, response.message);
            }
            setApiLoading(false);
        } catch (error) {
            console.log('api error');
            // setApiLoading(false);
        }

    };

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
                        <KYCStepProgressCard totalStep={(isKycComplaint == true) ? 4 : 5}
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

                        <RadioGroup label={"Account type*"}
                            type={1}
                            data={accountTypeList}
                            numColumns={2}
                            wrapperStyle={[Styles.marginTop4]}
                                itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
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
                                // onSubmitEditing={() => { (isKycComplaint == false) && accountProofRef.current.focus() }}     //? accountProof section is dropDown so "accountProofRef.current.focus()" is getting undefined error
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
                                (isKycComplaint == false) &&
                                <Fragment>
                                    {/* <View style={[Styles.paddingHorizontal16]}>     //? Bank account proof removed for current phase

                                        <Dropdown label={'Bank account proof*'}
                                            // data={}
                                            type={'bankAccountProof'}
                                            selectedId={accountProof}
                                            placeholder={'Select'}
                                            error={accountProofError}
                                            onSelect={(id, status) => _handleDropdown(id, status, 1)} />
                                    </View> */}

                                    < FileSelector
                                        label={"Upload Bank account proof*(max. 5mb) "}
                                        fileName={bankDoc}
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