/* File : edit-bank.js
 * Description :  edit-bank screen
 *  Author URI : https://evoqins.com
 * Integrations :react-native-toast-message,@react-navigation/native
 * Version : v1.1
*/


import React, { useEffect, useState, useRef } from "react";
import { View, Text, ScrollView, KeyboardAvoidingView, StatusBar, Platform, TouchableOpacity } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import Toast from "react-native-toast-message";
import { useNavigation } from "@react-navigation/native";
import { useIsFocused } from '@react-navigation/native';

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { CustomTextInput, Dropdown, RadioGroup } from "../../Components/FormElement";
import { KYCStatusModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { Store } from "../../../Store";
import { ToastView } from "../../Components/Toast";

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

export default function EditBank(props) {

    // useNavigation variable
    const navigation = useNavigation();

    // useRef variable
    const accountNoRef = useRef();
    const confirmAccountNoRef = useRef();
    const nameRef = useRef();
    const ifscRef = useRef();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [accountNo, setAccountNo] = useState('');
    const [confirmAccountNo, setConfirmAccountNo] = useState('');
    const [accountNoError, setAccountNoError] = useState('');
    const [confirmAccountNoError, setConfirmAccountNoError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [ifsc, setIfsc] = useState('');
    const [ifscError, setIfscError] = useState('');
    const [accountType, setAccountType] = useState(2);
    const [jointType, setJointType] = useState('');
    const [successModal, setSuccessModal] = useState(false);
    const [failureModal, setFailureModal] = useState(false);
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);
    const [modalMessage, setModalMessage] = useState('');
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

    // callback for data 
    useEffect(() => {
        if (props.route.params.data != undefined) {
            let data = props.route.params.data;
            setName(data.user_name);
            setAccountNo(data.account_number);
            setConfirmAccountNo(data.account_number);
            setIfsc(data.ifsc_code);
            setAccountType(data.account_type);
            setJointType(data.joint_account == true ? 1 : 2);
        }
    }, [props.route.params.data]);

    //clear account number error
    useEffect(() => {
        setAccountNoError('');
    }, [accountNo]);

    useEffect(() => {
        setConfirmAccountNoError('');
    }, [confirmAccountNo]);

    //clear name error
    useEffect(() => {
        setNameError('');
    }, [name]);

    //clear isfc error
    useEffect(() => {
        setIfscError('');
    }, [ifsc]);

    useEffect(() => {
        setBankError('');
    }, [selectedBankId]);

    useEffect(() => {
        setBranchError('');
    }, [selectedBranchId]);

    // handle modal close
    const _onClose = () => {
        navigation.goBack();
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    //handling types
    const _handleSelectAccountType = (data, type) => {
        if (type == 1) {
            setAccountType(data);
        } else if (type == 2) {
            setJointType(data);
        }
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    const _handleDropdown = (data, status, type) => {
        if (status == true && type == 1) {
            setSelectedBankId(data);
        } else if (type == 2) {
            setIfscTrue(false);
            setIfsc(status);
            setSelectedBankId(null);
        }
    }

    //validating fields
    const _validateFields = () => {
        let IFSC_Regex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
        if (accountNo.length == 0) {
            setAccountNoError('Provide your bank account number');
            accountNoRef.current.focus();
            return false;
        } else if (accountNo.length <= 8) {
            setAccountNoError('please enter a valid account number');
            accountNoRef.current.focus();
            return false;
            // }
            // else if (/[^0-9]/g.test(accountNo)) {
            //     setAccountNoError('Enter a valid account number');
            //     accountNoRef.current.focus();
            //     return false;
        } else if (confirmAccountNo.length == 0) {
            setConfirmAccountNoError('Provide your bank account number');
            confirmAccountNoRef.current.focus();
            return false;
        } else if (confirmAccountNo.length <= 8) {
            setConfirmAccountNoError('please enter a valid account number');
            confirmAccountNoRef.current.focus();
            return false;
        } else if (accountNo != confirmAccountNo) {
            setConfirmAccountNoError('Account numbers are not matching');
            confirmAccountNoRef.current.focus();
            return false;
        } else if (name.length == 0) {
            setNameError('Provide your full name, as it is a required field');
            nameRef.current.focus();
            return false;
        } else if (name.length <= 1) {
            setNameError('Name must contain atleast 2 character');
            nameRef.current.focus();
            return false;
        }
        //  else if (ifsc.length == 0) {
        //     setIfscError(`Please provide your bank's IFSC for transactions`);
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
        // if (ifscTrue == true) {
        //     if (selectedBankId == null) {
        //         setBankError('Please select bank name');
        //         return false;
        //     } else if (selectedBranchId == null) {
        //         setBranchError('Please select branch name');
        //         return false;
        //     }
        // }
        return true;
    }

    //handling primary button
    const _handleUpdate = () => {
        const is_valid = _validateFields();
        if (is_valid) {
            setApiLoading(true);
            _updateBank();
        }
    }

    // handle failure modal
    function _handleFailureModal() {
        setFailureModal(false);
        navigation.goBack();
    }

    // handel nominee modal
    function _handleSuccessModal() {
        setSuccessModal(false);
        navigation.navigate('home');
    }

    //handling ifsc 
    const _handleIfsc = () => {
        setIfscTrue(true);
    }

    //handling go back from ifsc 
    const _handleGoback = () => {
        setIfscTrue(false);
    }

    // API - update bank 
    async function _updateBank() {
        let get = false;
        let api = 'profile/bank/update';
        let params = {
            account_number: Number(accountNo),
            account_holder_name: name,
            account_type: accountType,
            ifsc: ifsc,
            // is_joint_account: jointType == 1
        }
        try {
            let response = await Service(get, api, params);
            // console.log('profile/bank/update responsee.....', JSON.stringify(response), params, response.data.mandate_url);
            if (response.status_code == 200) {
                if (response.data.mandate_url != null) {
                    Toast.show({ type: 'success', text1: 'Bank updated successfully. Creating mandate' });
                    console.log('response.data.mandate_url', response.data.mandate_url);
                    navigation.navigate("webview", {
                        type: 2,
                        url: response.data.mandate_url,
                        title: 'Create bank mandate',
                    });
                } else {
                    setModalMessage(response.message);
                    setSuccessModal(true);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setFailureModal(true);
                setModalMessage(response.message);
            }
            setApiLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);

        }
    };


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


    //handling to get the masked account number 
    const MaskedAccountNumber = ({ value }) => {
        console.log('value', value);
        const maskedValue = value.replace(/.(?=.{4})/g, '*'); // Masking all but the last four digits
        return <Text>{maskedValue}</Text>;
    };



    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexGrowOne]}>


                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                    <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, { maxHeight: '80%' }]}>

                        <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                Edit bank details
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                onPress={_onClose}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={[Styles.flexGrowOne]}
                            keyboardShouldPersistTaps={'always'}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={[Styles.flexGrowOne]}
                            overScrollMode={'never'}>
                            <View style={[Styles.paddingHorizontal16]}>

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
                                    }} />

                                {
                                    confirmVisible ? (
                                        <MaskedAccountNumber value={confirmAccountNumber} />
                                    ) : (

                                        <CustomTextInput id={'accountNo'}
                                            label={'Account number*'}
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
                                            }} />
                                    )
                                }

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
                                    }} />
                            </View>

                            <View style={[Styles.marginTopMinus8]}>
                                <RadioGroup data={userGeneralData.bank_account_types}
                                    label={"Account type*"}
                                    type={1}
                                    numColumns={2}
                                    wrapperStyle={[Styles.marginTop4]}
                                    itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                                    selectedItem={accountType}
                                    onSelectItem={_handleSelectAccountType} />
                            </View>

                            {/* <View style={[]}>
                                <RadioGroup data={JOINT_ACCOUNT_TYPE}
                                    type={2}
                                    label={"Is the bank account a joint account?"}
                                    selectedItem={jointType}
                                    onSelectItem={_handleSelectAccountType} />
                            </View> */}

                            {
                                (ifscTrue == false) ?
                                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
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
                                            }} />
                                    </View>
                                    :
                                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>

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
                                            disabled={branchList.length == 0}
                                            selectedId={selectedBranchId}
                                            error={branchError}
                                            loading= {loadBranch}
                                            onSelect={(data, status) => _handleDropdown(data, status, 2)} />
                                    </View>
                            }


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

                        </ScrollView>

                        {/* update and cancel */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8, Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                            <View style={[Styles.paddingRight8, Styles.flexOne]}>
                                <SecondaryButton label={'Cancel'}
                                    loading={false}
                                    isDisabled={false}
                                    onPress={_onClose} />
                            </View>

                            <View style={[Styles.flexOne]}>
                                <PrimaryButton label={"Update"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleUpdate} />
                            </View>
                        </View>

                    </View>
                </View>

            </KeyboardAvoidingView>

            {/* failure modal */}
            {
                (failureModal) &&
                <KYCStatusModal show={failureModal}
                    status={2} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={'Failed'}
                    description={'Your bank detail is not updated. Please try again later'}
                    onSelect={_handleFailureModal} />
            }

            {/* success modal */}
            {
                (successModal) &&
                <KYCStatusModal show={successModal}
                    status={1} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={'Congratulations!'}
                    description={'Your bank detail has successfully updated'}
                    onSelect={_handleSuccessModal} />
            }



            {/* ToastView */}
            <ToastView />
        </SafeAreaView >

    )
}