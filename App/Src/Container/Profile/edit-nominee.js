/* File : edit-nominee.js
 * Description :  edit-nominee screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { useEffect, useState, useRef } from "react";
import { View, Text, SafeAreaView, ScrollView, KeyboardAvoidingView, StatusBar, Keyboard } from "react-native";
import Toast from "react-native-toast-message";
import { useNavigation } from "@react-navigation/native";


import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomTextInput, DatePicker, Dropdown } from "../../Components/FormElement";
import { KYCStatusModal, RelationModal } from "../../Components/Modal";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { _getAge } from "../../../Helper";
import { Store } from "../../../Store";

export default function EditNominee(props) {

    const navigation = useNavigation();

    const nameRef = useRef();
    const relationRef = useRef();
    const allocationRef = useRef();
    const guardianNameRef = useRef();


    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [relation, setRelation] = useState(null);
    const [relationError, setRelationError] = useState('');
    const [allocation, setAllocation] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [showRelationModal, setRelationModalStatus] = useState(false);
    const [guardianName, setGuardianName] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelation, setGuardianRelation] = useState(null);
    const [guardianRelationError, setGuardianRelationError] = useState('');
    const [showGuardianRelationModal, setGuardianRelationModalStatus] = useState(false);
    const [data, setData] = useState('');
    const [showGuardianSection, setGuardianSectionStatus] = useState(false);
    const [successModal, setSuccessModal] = useState(false);
    const [failureModal, setFailureModal] = useState(false);
    const [nominee, setNominee] = useState(props.route.params.nomineeData);
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);

    console.log('userGeneralData', userGeneralData)


    // clear nominee name error
    useEffect(() => {
        setNameError('');
    }, [name])

    useEffect(() => {
        setRelationError('');
    }, [relation])

    useEffect(() => {
        setAllocationError('');
    }, [allocation]);

    useEffect(() => {
        setDateOfBirthError('');
    }, [dateOfBirth]);

    useEffect(() => {
        let general_info = Store.getState().Reducer.USER_KYC_DATA;
        setUserGeneralData(general_info);
    })

    // callback for data 
    useEffect(() => {
        console.log('edit nominee???', nominee)
        console.log('datasssss???<<<<', nominee[0].relation_name)
        // console.log('dropdown', userGeneralData.kyc_relationship)
        setName(nominee[0].name);
        setRelation(nominee[0].relation_name);
        setAllocation(String(nominee[0].allocation));
    }, [nominee]);

    
    function _handleDropdown(id, status, type) {
        if (status == true) {
            if (type == 1) {
                setRelation(id);
            }
            else if (type == 2) {
                setGuardianRelation(id);
            }
        }
    }

    const _onClose = () => {
        navigation.goBack();
    }


    const _handleNomineeRelationModal = (relation_modal_status) => {
        setRelationModalStatus(relation_modal_status);
    }

    const _handleGuardianRelationModal = (relation_modal_status) => {
        setGuardianRelationModalStatus(relation_modal_status);
    }


    const _handleNomineeRelation = (selected_id, status, type) => {
        console.log('status')
        setRelation(selected_id);
        setRelationError('');
        setRelationModalStatus(status);
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    const _closeModal = (type) => {
        if (type == 1) {
            setRelationModalStatus(false);
        } else {
            setGuardianRelationModalStatus(false);
        }
    }


    const _handleGuardianRelation = (selected_id, status, type) => {
        setGuardianRelation(selected_id)
        setGuardianRelationError('');
        setGuardianRelationModalStatus(status);
    }


    // handle dob
    function _handleDOBDate(date) {
        let age = _getAge(date.date);
        setDateOfBirth(date.string);

        if (age < 18) {   // handle guardian section for minor condinationally
            setGuardianSectionStatus(true);
        } else {
            setGuardianName(null);
            setGuardianSectionStatus(false);
        };
    };


    const validateFields = () => {
        if (name == null) {
            setNameError('Name is required');
            return false;
        }
        else if (relation == null) {
            setRelationError('Relation is required');
            return false;
        }
        else if (allocation == null) {
            setAllocationError('Allocation is required');
            return false;
        }
        else if (dateOfBirth == null) {
            setDateOfBirthError('Date of birth is required');
            return false;
        }
        else if (guardianName == null) {
            setGuardianNameError('Guardian name is required');
            return false;
        }
        else if (guardianRelation == null) {
            setGuardianRelationError('Relation is required');
            return false;
        }
    }

    //handling primary button
    const _handleUpdate = () => {
        const is_valid = validateFields();
        if (is_valid) {
            setSuccessModal(true);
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
                style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}>


                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                    <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                Edit nominee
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

                            <View style={[Styles.row, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                                <Icon name={'info-circle'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.GOLDEN_ORANGE}
                                    style={[Styles.marginRight8]} />
                                <Text style={[Styles.width258, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange]}>
                                    Adding a nominee ensures your chosen person will receive your assets, simplifying the transfer process when needed
                                </Text>
                            </View>

                            <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                                <CustomTextInput id={'name'}
                                    label={'Nominee name*'}
                                    placeholder={'Jane Doe'}
                                    value={name}
                                    autoCapitalize=''
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={nameRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('name')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => nameRef.current.blur()}
                                    returnKeyType={'next'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    selectionColor={COLORS.GREY}
                                    error={nameError}
                                    maxLength={null}
                                    onChangeText={value => {
                                        setName(value);
                                    }} />
                            </View>

                            <View style={[Styles.paddingHorizontal16]}>
                                <Dropdown label={'Relation*'}
                                    data={userGeneralData.kyc_relationship}
                                    type={'relation'}
                                    selectedId={relation}
                                    placeholder={'Select'}
                                    error={relationError}
                                    updateModalStatus={_handleNomineeRelationModal}
                                    onSelect={(id, status) => _handleDropdown(id, status, 1)} />
                            </View>

                            <View style={[Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween]}>
                                <View style={[Styles.flexOne, Styles.paddingRight16]}>
                                    <CustomTextInput id={'allocation'}
                                        label={'Allocation%*'}
                                        placeholder={'24'}
                                        value={allocation}
                                        autoCapitalize=''
                                        focusId={focusId}
                                        editable={true}
                                        maxLength={3}
                                        inputRef={allocationRef}
                                        keyboardType={"number-pad"}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('allocation')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => allocationRef.current.focus()}
                                        returnKeyType={'next'}
                                        secureTextEntry={false}
                                        autoCompleteType={'off'}
                                        selectionColor={COLORS.GREY}
                                        error={allocationError}
                                        onChangeText={value => {
                                            setAllocation(value);
                                        }} />
                                </View>
                                <View style={[Styles.flexOne]}>
                                    <DatePicker label={'Date of birth*'}
                                        value={dateOfBirth}
                                        error={dateOfBirthError}
                                        onConfirm={_handleDOBDate} />

                                </View>
                            </View>


                            {
                                (showGuardianSection) &&
                                <View style={[Styles.paddingHorizontal16]}>
                                    <CustomTextInput id={'guardian_name'}
                                        label={'Guardian name*'}
                                        placeholder={'John Doe '}
                                        value={guardianName}
                                        autoCapitalize=''
                                        focusId={focusId}
                                        editable={true}
                                        inputRef={guardianNameRef}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('guardian_name')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => guardianNameRef.current.blur()}
                                        returnKeyType={'done'}
                                        secureTextEntry={false}
                                        autoCompleteType={'off'}
                                        selectionColor={COLORS.GREY}
                                        error={guardianNameError}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setGuardianName(value);
                                        }} />

                                    <Dropdown label={'Relation*'}
                                        data={userGeneralData.nominee_minor_relation}
                                        type={'guardianRelation'}
                                        selectedId={guardianRelation}
                                        placeholder={'Select'}
                                        error={guardianRelationError}
                                        updateModalStatus={_handleGuardianRelationModal}
                                        onSelect={(id, status) => _handleDropdown(id, status, 2)} />
                                </View>
                            }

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
            </KeyboardAvoidingView>
            {
                showRelationModal == true &&
                <RelationModal show={showRelationModal}
                    title={'Nominee relation'}
                    data={userGeneralData.kyc_relationship}
                    selectedId={relation}
                    onClose={() => _closeModal(1)}
                    onSelect={_handleNomineeRelation} />
            }

            {/* guardian relation */}
            {
                showGuardianRelationModal == true &&
                <RelationModal show={showGuardianRelationModal}
                    title={'Relation to guardian'}
                    data={userGeneralData.nominee_minor_relation}
                    selectedId={guardianRelation}
                    onClose={() => _closeModal(2)}
                    onSelect={_handleGuardianRelation} />
            }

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

        </SafeAreaView>

    )
}