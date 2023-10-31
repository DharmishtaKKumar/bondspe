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


import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { CustomTextInput, RadioGroup } from "../../Components/FormElement";
import { KYCStatusModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";

const ACCOUNT_TYPE = [
    {
        id: 1,
        label: 'Savings'
    },
    {
        id: 2,
        label: 'Current'
    },
];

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

    // console.log('data>>>>>>>>>>>>>', data)


    // callback for data 
    useEffect(() => {
        if (props.route.params.data != undefined) {
            setName(data.name);
            setAccountNo(data.accountNumber);
            setIfsc(data.ifscCode);
            setAccountType(data.accountType);
        }
    }, [props.route.params.data]);

    useEffect(() => {
        setAccountNoError('');
    }, [accountNo])


    useEffect(() => {
        setNameError('');
    }, [name])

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

    const _handleSelectAccountType = (data, type) => {
        if (type == 1) {
            setAccountType(data);
        } else if (type == 2) {
            setJointType(data);
        }
    }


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

    async function _updateBank() {
        let get = false;
        let api = 'profile/bank/update';
        let params = {
            account_number: accountNo,
            account_holder_name: name,
            account_type: accountType,
            ifsc: ifsc,
            is_joint_account: jointType
        }
        try {
            let response = await Service(get, api, params);
            // console.log('responseeeee???', JSON.stringify(response))
            if (response.status_code == 200) {
                if (response.data.mandate_url != null) {
                    navigation.navigate("webview", {
                        type: 1,
                        url: response.data.mandate_url,
                        title: '',
                    });
                }
                setSuccessModal(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        }
        catch (err) {
            console.log('Something went wrong while fetching data. ', err);

        }
    };




    //handling primary button
    const _handleUpdate = () => {
        const is_valid = validateFields();
        if (is_valid) {
            _updateBank();
            // setSuccessModal(true);
            // navigation.goBack();
        }
    }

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
                                <RadioGroup
                                    data={ACCOUNT_TYPE}
                                    type={1}
                                    label={"Account type*"}
                                    selectedItem={accountType}
                                    onSelectItem={_handleSelectAccountType} />
                            </View>

                            <View style={[Styles.paddingTop16]}>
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

            {
                (failureModal) &&
                <KYCStatusModal show={failureModal}
                    status={2} // 1- Success, 2- Failure
                    kycStatus={true} // kyc complaint or not
                    onSelect={_handleFailureModal}
                />
            }

            {
                (successModal) &&
                <KYCStatusModal show={successModal}
                    status={1} // 1- Success, 2- Failure
                    kycStatus={true} // kyc complaint or not
                    onSelect={_handleSuccessModal}
                />
            }

        </SafeAreaView >

    )
}