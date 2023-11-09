/* File : edit-bank.js
 * Description :  edit-bank screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { useEffect, useState, useRef } from "react";
import { View, Text, SafeAreaView, ScrollView, KeyboardAvoidingView, StatusBar, Keyboard } from "react-native";
import Toast from "react-native-toast-message";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { CustomTextInput, RadioGroup } from "../../Components/FormElement";
import { KYCStatusModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";
import { Store } from "../../../Store";
import { Reports } from "../Other";
import { _getProfile } from "../../../Helper";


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

    const navigation = useNavigation();

    const accountNoRef = useRef();
    const nameRef = useRef();
    const ifscRef = useRef();
    const accountProofRef = useRef();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [accountNo, setAccountNo] = useState('');
    const [accountNoError, setAccountNoError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [ifsc, setIfsc] = useState('');
    const [ifscError, setIfscError] = useState('');
    const [accountType, setAccountType] = useState(2);
    const [data, setData] = useState(props.route.params.data);
    const [jointType, setJointType] = useState(1);
    const [successModal, setSuccessModal] = useState(false);
    const [failureModal, setFailureModal] = useState(false);
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);
    const [modalMessage, setModalMessage] = useState('');


    // callback for data 
    useEffect(() => {
        if (props.route.params.data != undefined) {
            setName(data.name);
            setAccountNo(data.accountNumber);
            setIfsc(data.ifscCode);
            setAccountType(data.accountType);
        }
    }, [props.route.params.data]);

    //clear account number error
    useEffect(() => {
        setAccountNoError('');
    }, [accountNo])

    //clear name error
    useEffect(() => {
        setNameError('');
    }, [name])

    //clear isfc error
    useEffect(() => {
        setIfscError('');
    }, [ifsc])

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


    //validating fields
    const validateFields = () => {
        let IFSC_Regex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/;
        if (accountNo.length == 0) {
            setAccountNoError('Account number is required');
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
        return true;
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
            is_joint_account: jointType == 1
        }
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                if (response.data.mandate_url != null) {
                    navigation.navigate("webview", {
                        type: 1,
                        url: response.data.mandate_url,
                        title: 'Create bank mandate',
                    });
                } else {
                    setSuccessModal(true);
                    const profile = await _getProfile();
                    setModalMessage(response.message);
                    Toast.show({ type: 'success', text1: response.message });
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




    //handling primary button
    const _handleUpdate = () => {
        const is_valid = validateFields();
        if (is_valid) {
            setApiLoading(true); 0
            _updateBank();
        }
    }

    // handling failure modal
    const _handleClose = () => {
        setFailureModal(true);
    }


    function _handleFailureModal() {
        setFailureModal(false);
        navigation.goBack();
    }

    // handel nominee modal
    function _handleSuccessModal() {
        setSuccessModal(false);
        navigation.navigate('home');
    }


    return (
        <SafeAreaView style={[Styles.flexGrowOne]}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.backgroundColorMilkWhite, Styles.flexGrowOne]}>


                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                    <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, { maxHeight: '80%' }]}>

                        <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                Edit bank details
                            </Text>
                            <Icon name={'close'}
                                onPress={() => _onClose()}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.padding2, Styles.borderRadius38]} />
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
                                    onFocus={() => _onFocusAnimation('accountNo')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => nameRef.current.focus()}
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

                            <View style={[Styles.marginTopMinus16]}>
                                <RadioGroup data={userGeneralData.bank_account_types}
                                    label={"Account type*"}
                                    type={1}
                                    numColumns={2}
                                    wrapperStyle={[Styles.marginTop4]}
                                    itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                                    selectedItem={accountType}
                                    onSelectItem={_handleSelectAccountType} />
                            </View>

                            <View style={[]}>
                                <RadioGroup data={JOINT_ACCOUNT_TYPE}
                                    type={2}
                                    label={"Is the bank account a joint account?"}
                                    selectedItem={jointType}
                                    onSelectItem={_handleSelectAccountType} />
                            </View>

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
                                    }}
                                />
                            </View>

                            <View style={[Styles.row, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16, Styles.height64]}>
                                <Icon name={'info-circle'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.GOLDEN_ORANGE}
                                    style={[Styles.marginRight8]} />
                                <Text style={[Styles.width258, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange]}>
                                    Penny drop info widget
                                </Text>
                            </View>

                        </ScrollView>

                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop24, Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                            <View style={[Styles.paddingRight8, Styles.flexOne]}>
                                <SecondaryButton
                                    label={'Cancel'}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleClose} />
                            </View>

                            <View style={[, Styles.flexOne]}>
                                <PrimaryButton
                                    label={"Update"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleUpdate} />
                            </View>
                        </View>

                    </View>
                </View>

                {/* toast modal */}
                <ToastView />
            </KeyboardAvoidingView>

            {/* failure modal */}
            {
                (failureModal) &&
                <KYCStatusModal show={failureModal}
                    status={2} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={'Failed'}
                    description={modalMessage}
                    onSelect={_handleFailureModal}
                />
            }

            {/* success modal */}
            {
                (successModal) &&
                <KYCStatusModal show={successModal}
                    status={1} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={'Congratulations!'}
                    description={modalMessage}
                    onSelect={_handleSuccessModal}
                />
            }

        </SafeAreaView >

    )
}