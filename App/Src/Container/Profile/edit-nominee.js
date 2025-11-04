/* File : edit-nominee.js
 * Description :  edit-nominee screen
 *  Author URI : https://evoqins.com
 * Integrations : ,@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useRef, useEffect } from "react";
import { View, Text, ScrollView, KeyboardAvoidingView, TouchableOpacity, Platform, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { useIsFocused } from '@react-navigation/native';

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { KYCStatusModal, VerifyOTPModal } from "../../Components/Modal";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { _getAge, _formatDate, _getProfile } from "../../../Helper";
import { Store } from "../../../Store";
import NomineeCard from "../../Components/Cards/nominee";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";
import { Statusbar } from "../../Components/Banner";
import { useSelector } from "react-redux";
import { NomineeRadioGroup } from "../../Components/FormElement";

// lumpsum amt data
const ACCOUNT_STATEMENT = [
    {
        id: 1,
        label: 'Show all nominee names'
    },
    {
        id: 2,
        label: 'Show nomination status '
    },
];


export default function EditNominee(props) {

    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    const scrollRef = useRef(null);
    const navigation = useNavigation();

    //useState variable
    const [is_kyc_complaint, set_kyc_complaint] = useState(SIGNUP_PROGRESS_DATA.kyc_data?.is_kyc_compliant);
    const [apiLoading, setApiLoading] = useState(false);
    const [successModal, setSuccessModal] = useState(false);
    const [failureModal, setFailureModal] = useState(false);
    const [nominee, setNominee] = useState(props.route.params.nomineeData);  //previous nominee data
    const [nomineeLength, setNomineeLength] = useState(props.route.params.nomineeData.length);  //updated nominee length 
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);
    const [nomineeErrors, setNomineeErrors] = useState([]);
    const [optInNominee, setOptInNominee] = useState(1);
    const [nomineeOtpModal, setNomineeOtpModal] = useState(false);
    const [countryData, setCountryData] = useState([]);
    const [stateData, setStateData] = useState([]);
    const [accountCreationStatus, setAccountCreationStatus] = useState(Store.getState().Reducer.USER_KYC_DATA?.nominations_info_visibility[0]?.id);

    useEffect(() => {
        _getCountry();
        _getState();
    }, [props.route.params?.nomineeData]);

    useEffect(() => {
        if (props.route.params.nomineeData[0]?.nominations_info_visibility) {
            setAccountCreationStatus(props.route.params.nomineeData[0]?.nominations_info_visibility)
        }
    }, [])

    //handling close icon
    const _onClose = () => {
        navigation.goBack();
    }

    //handling validation
    const validateFields = () => {
        let local_nominees = [...nominee];
        setNomineeErrors([]);
        let nominee_validation = [];
        let nominee_errors = {};
        let validation_status = false;

        for (let i = 0; i < (local_nominees.length); i++) {
            const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
            const email_regex = !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
            nominee_errors = {};

            if (local_nominees[i]['name'] == null || local_nominees[i]['name'].length == 0) {
                nominee_errors = {
                    index: i,
                    selectedNomineeName: `Provide the nominee's name, as it is a required field`
                };
            } else if (local_nominees[i]['name'].length < 2) {
                nominee_errors = {
                    index: i,
                    selectedNomineeName: 'Please enter a name with at least 2 characters'
                };
            } else if (local_nominees[i]['relation_id'] == null) {
                nominee_errors = {
                    index: i,
                    relation: 'Please select the relationship with the nominee'
                };
            } else if (local_nominees[i]['allocation'] == null || local_nominees[i]['allocation'] == 0) {
                nominee_errors = {
                    index: i,
                    allocation: 'Please specify the allocation details'
                };
            } else if (local_nominees[i]['dob'] != null) {
                if (local_nominees[i]['dob'].length == 0) {
                    nominee_errors = {
                        index: i,
                        dateOfBirth: `Please select nominee's date of birth`
                    }
                } else {
                    console.log('guardian details -->');

                    let new_date = _formatDate(local_nominees[i]['dob']);
                    new_date = new Date(new_date);
                    let nominee_age = _getAge(new_date);
                    if (nominee_age <= 17) {
                        if ((local_nominees[i]['guardian_name'] == undefined) || (local_nominees[i]['guardian_name'] == null) || (local_nominees[i]['guardian_name'].length == 0)) {

                            nominee_errors = {
                                index: i,
                                guardianName: `Please provide guardian's name`
                            }
                        } else if (((local_nominees[i]['guardian_name'].length <= 2))) {
                            nominee_errors = {
                                index: i,
                                guardianName: 'Please enter a name with at least 2 characters'
                            }
                        } else if ((local_nominees[i]['guardian_relationship_id'] == null) || (local_nominees[i]['guardian_relationship_id'].length == 0)) {
                            nominee_errors = {
                                index: i,
                                guardianRelation: 'Please select the relationship with nominee'
                            }
                        } else if (local_nominees[i]['guardian_id_proof_type'] == null) {
                            nominee_errors = {
                                index: i,
                                guardianProofId: `Please select the ID proof`
                            }
                        } else if (local_nominees[i]['guardian_id_proof_number'] == null || local_nominees[i]['guardian_id_proof_number'].length == 0) {
                            nominee_errors = {
                                index: i,
                                guardianIdNumber: `Provide guardian's ID number`
                            }

                        } else if (local_nominees[i].guardian_contact_detail.phone_number == null || local_nominees[i].guardian_contact_detail.phone_number.length == 0) {
                            nominee_errors = {
                                index: i,
                                guardianPhoneNumber: `Provide your phone number`
                            }
                        } else if (local_nominees[i].guardian_contact_detail.email == null || local_nominees[i].guardian_contact_detail.email.length == 0) {
                            nominee_errors = {
                                index: i,
                                guardianEmailId: `Provide your EmailId`
                            }
                            // } else if (!email_regex.test(local_nominees[i]['guardian_email_id'])) {
                            //     nominee_errors = {
                            //         index: i,
                            //         guardianEmailId: 'Given Email ID is invalid'
                            //     }
                        } else if (local_nominees[i].guardian_address.country_id == null) {
                            nominee_errors = {
                                index: i,
                                guardianCountry: `Please select the country`
                            }
                        } else if (local_nominees[i].guardian_address.address_line1 == null || local_nominees[i].guardian_address.address_line1.length == 0) {
                            nominee_errors = {
                                index: i,
                                guardianAddress: `Provide your address`
                            }
                        } else if (local_nominees[i].guardian_address.state_id == null && local_nominees[i].guardian_address.country_id == 251) {
                            nominee_errors = {
                                index: i,
                                guardianSelectedState: `Please select the state`
                            }
                        } else if (local_nominees[i].guardian_address?.state_name == null || local_nominees[i].guardian_address?.state_name?.length == 0 && local_nominees[i].guardian_address.country_id != 251){
                            nominee_errors = {
                                index: i,
                                guardianSelectedState: `State can not be empty`
                            }
                        } else if (local_nominees[i].guardian_address.city_id == null && local_nominees[i].guardian_address.city_id?.length == 0 && local_nominees[i].guardian_address.country_id == 251) {
                            nominee_errors = {
                                index: i,
                                guardianSelectedCity: `Provide your city name`
                            }
                        }  else if (local_nominees[i].guardian_address?.city == null || local_nominees[i].guardian_address?.city?.length == 0 && local_nominees[i].guardian_address.country_id != 251){
                            nominee_errors = {
                                index: i,
                                guardianSelectedCity: `City can not be empty`
                            }
                        } else if (local_nominees[i].guardian_address.pincode == null || local_nominees[i].guardian_address.pincode.length == 0) {
                            nominee_errors = {
                                index: i,
                                guardianSelectedPincode: `Provide your place's pincode`
                            }
                        }
                    } else {
                        console.log('normal details');
                        if (local_nominees[i]['identity_proof_type'] == null) {
                            nominee_errors = {
                                index: i,
                                nomineeProofId: `Please select the ID proof`
                            }
                        }
                        else if (local_nominees[i]['identity_proof_number'] == null || local_nominees[i]['identity_proof_number'].length == 0) {
                            nominee_errors = {
                                index: i,
                                nomineeIdNumber: `Provide nominee's ID number`
                            }

                        } else if (local_nominees[i].contact_detail.phone_number == null || local_nominees[i].contact_detail.phone_number.length == 0) {
                            nominee_errors = {
                                index: i,
                                nomineePhoneNumber: `Provide your phone number`
                            }
                        } else if (local_nominees[i].contact_detail.email == null || local_nominees[i].contact_detail.email.length == 0) {
                            nominee_errors = {
                                index: i,
                                nomineeEmailId: `Provide your EmailId`
                            }
                            // } 
                            // else if (!email_regex.test(local_nominees[i]['email'])) {
                            //     nominee_errors = {
                            //         index: i,
                            //         nomineeEmailId: 'Given Email ID is invalid'
                            //     }
                        } else if (local_nominees[i].nominee_address.country_id == null) {
                            nominee_errors = {
                                index: i,
                                nomineeCountry: `Please select the country`
                            }
                        } else if (local_nominees[i].nominee_address.address_line1 == null || local_nominees[i].nominee_address.address_line1.length == 0) {
                            nominee_errors = {
                                index: i,
                                nomineeAddress: `Provide your address`
                            }
                        } else if (local_nominees[i].nominee_address.state_id == null && local_nominees[i].nominee_address.country_id == 251) {
                            nominee_errors = {
                                index: i,
                                nomineeSelectedState: `Please select the state`
                            }
                        } else if (local_nominees[i].nominee_address?.state_name == null || local_nominees[i].nominee_address?.state_name?.length == 0 && local_nominees[i].nominee_address.country_id != 251){
                            nominee_errors = {
                                index: i,
                                nomineeSelectedState: `State can not be empty`
                            }
                        } else if (local_nominees[i].nominee_address.city_id == null || local_nominees[i].nominee_address.city_id.length == 0) {
                            nominee_errors = {
                                index: i,
                                nomineeSelectedCity: `Provide your city name`
                            }
                        } else if (local_nominees[i].nominee_address?.city == null || (local_nominees[i].nominee_address?.city?.length == 0 && local_nominees[i].nominee_address.country_id != 251)){
                            nominee_errors = {
                                index: i,
                                nomineeSelectedCity: `City can not be empty`
                            }
                        } else if (local_nominees[i].nominee_address.pincode == null || local_nominees[i].nominee_address.pincode.length == 0) {
                            nominee_errors = {
                                index: i,
                                nomineeSelectedPincode: `Provide your place's pincode`
                            }
                        }
                    }
                }
            }
            if (Object.keys(nominee_errors).length != 0) {
                nominee_validation.push(nominee_errors);
            };
        }
        validation_status = (nominee_validation.length === 0);
        setNomineeErrors(nominee_validation);
        return validation_status;
    }

    //handling update button
    const _handleUpdate = () => {
        const is_valid = validateFields();
        console.log('is_valid::', is_valid);
        if (is_valid == true) {
            if (accountCreationStatus != null) {
                if (nominee != props.route.params.nomineeData) {
                    setNomineeOtpModal(true);
                }
            } else {
                Toast.show({ type: 'failure', text1: 'Please select Nominee visibility on account statement' });
            }
        }
    }

    //handling modal
    const _closeNomineeOtpModal = (status) => {
        setNomineeOtpModal(status);
    }

    //handle close button
    const _handleClose = () => {
        // setFailureModal(true);
        navigation.goBack();
    }

    //handling failure modal
    function _handleFailureModal() {
        setFailureModal(false);
    }

    // handel nominee success updation modal
    function _handleSuccessModal() {
        setSuccessModal(false);
        navigation.goBack()
    }

    // handle nominee list on save data
    const _onHandleDataCallback = (data, index) => {
        let temp_data = [...nominee];
        temp_data[index] = data;
        setNominee([...temp_data]);
    };

    // handling delete of the nominee
    const _deleteNominee = (index_id) => {
        let prev_data = [...nominee];
        let delete_index = prev_data.findIndex((item, index) => index == index_id);
        if (delete_index != -1) {
            prev_data.splice(delete_index, 1);
            setNominee([...prev_data]);
        };
    };

    // add empty nominee data
    const EMPTY_NOMINEE = [
        {
            nominee_id: null,
            name: null,
            relation_id: null,
            dob: null,
            dob_str: null,
            minor: null,
            allocation: null,
            guardian_name: null,
            guardian_relationship: null,
            guardian_relationship_id: null,
            // guardian_pan: null,
            nominee_id_number: null,
            guardian_id_proof_number: null,
            nominee_id_proof: null,
            guardian_id_proof_type: null,
            is_valid: null,
            guardian_address: {
                address_line1: null,
                state_id: null,
                state_name: null,
                city_id: null,
                city: null,
                pincode: null,
                country_id: null,
                country: null
            },

            guardian_contact_detail: {
                email: null,
                country_code: null,
                phone_number: null
            },
            identity_proof_type: null,
            identity_proof_number: null,
            nominee_address: {
                address_line1: null,
                state_id: null,
                state_name: null,
                city_id: null,
                city: null,
                pincode: null,
                country_id: null,
                country: null,
            },
            contact_detail: {
                email: null,
                country_code: null,
                phone_number: null,
            },
        }
    ];


    // handling nominee adding
    const OptNominee = () => {
        let prev_data = [...nominee];
        prev_data.push(EMPTY_NOMINEE);
        setNominee(prev_data);
    }

    function _handleNomineeModal(otp) {
        // setNomineeOtpModal(false);
        _updateNominee(otp);
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();
        return isFocused ? <StatusBar {...props} /> : null;
    }

    // handle selected item 
    function _handleSelectItem(data) {
        setAccountCreationStatus(data);
    }

    // API - get country data
    async function _getCountry() {
        let is_get = true;
        let api = 'general/countries';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setCountryData(response.data.countries_for_address);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }
    }

    // API - get state data
    async function _getState() {
        let is_get = true;
        let api = 'general/states';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setStateData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }

    };

    //API - profile/update-nominee
    async function _updateNominee(otp) {
        setApiLoading(true);
        let get = false;
        let api = 'profile/upsert-nominee';
        let params = {
            is_nominee_available: (nominee.length > 0),
            otp: otp,
            nominee: nominee,
            nominations_info_visibility: accountCreationStatus
        }

        // let nominees = nominee.map((item) => {
        //     console.log('------------------------', item);
        //     // return {
        //     //     name: item.name ? item.name : null,
        //     //     relation_id: item.relation_id ? item.relation_id : null,
        //     //     dob: item.dob ? item.dob : null,
        //     //     allocation: Number(item.allocation) ? Number(item.allocation) : null,
        //     //     guardian_name: item.item.guardian_name ? item.guardian_name : null,
        //     //     nominee_id_number: item.nominee_id_number ? item.nominee_id_number : null,
        //     //     guardian_id_proof_number: item.guardian_id_proof_number ? item.guardian_id_proof_number : null,
        //     //     nominee_id_proof: item.nominee_id_proof ? item.nominee_id_proof : null,
        //     //     guardian_id_proof_type: item.guardian_id_proof_type ? item.guardian_id_proof_type : null,
        //     //     guardian_relationship: item.guardian_relationship ? item.guardian_relationship : null,
        //     //     guardian_relationship_id: item.guardian_relationship_id ? item.guardian_relationship_id : null,
        //     //     phone_number: item?.data?.guardian_contact_detail?.phone_number ? item?.data?.guardian_contact_detail?.phone_number : null,
        //     //     phone_number: item?.data?.contact_detail?.phone_number ? item?.data?.contact_detail?.phone_number : null,
        //     //     email: item.data.guardian_contact_detail.email ? item.data.guardian_contact_detail.email : null,
        //     //     email: item.data.contact_detail.email ? item.data.contact_detail.email : null,
        //     //     country_id: item.data.nominee_address.country_id ? item.data.nominee_address.country_id : null,
        //     //     country_id: item.data.guardian_address.country_id ? item.data.guardian_address.country_id : null,
        //     //     address_line1: item.data.guardian_address.address_line1 ? item.data.guardian_address.address_line1 : null,
        //     //     address_line1: item.data.nominee_address.address_line1 ? item.data.nominee_address.address_line1 : null,
        //     //     state_id: item.data.guardian_address.state_id ? item.data.guardian_address.state_id : null,
        //     //     state_id: item.data.nominee_address.state_id ? item.data.nominee_address.state_id : null,
        //     //     state_name: item.data.guardian_address.state_name ? item.data.guardian_address.state_name : null,
        //     //     state_name: item.data.nominee_address.state_name ? item.data.nominee_address.state_name : null,
        //     //     city_id: item.data.guardian_address.city_id ? item.data.guardian_address.city_id : null,
        //     //     city_id: item.data.nominee_address.city_id ? item.data.nominee_address.city_id : null,
        //     //     city: item.data.guardian_address.city ? item.data.guardian_address.city : null,
        //     //     city: item.data.nominee_address.city ? item.data.nominee_address.city : null,
        //     //      pincode: item.data.guardian_address.pincode ? item.data.guardian_address.pincode : null,
        //     //     pincode: item.data.nominee_address.pincode ? item.data.nominee_address.pincode : null,
        //     //     guardian_pan: item.guardian_pan
        //     // }
        // });
        //params.nominee = nominees;

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response edit nominee', response, JSON.stringify(params));
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                // setNomineeOtpModal(false);
                setSuccessModal(true);
                const profile = await _getProfile();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (err) {
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            {/* <Statusbar type={1} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.LAVENDER_MIST} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexGrowOne]}>

                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    {/* <View style={[Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginTop16]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                            Edit nominee
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={_onClose}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View> */}

                    <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.maxHeightFull95]}>
                        {/* <View style={[Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginTop16]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                Edit nominee
                            </Text>
                            <Icon name={'close'}
                                onPress={() => _onClose()}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.padding2, Styles.borderRadius38]} />
                        </View> */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginTop16]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                Edit nominee
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                onPress={_onClose}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView
                            style={[Styles.flexGrowOne]}
                            keyboardShouldPersistTaps={'always'}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            // contentContainerStyle={[Styles.flexGrowOne]}
                            ref={scrollRef}
                            // onContentSizeChange={() => {
                            //     if (nomineeErrors.length == 0) {
                            //         scrollRef.current.scrollToEnd();
                            //     }
                            // }}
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
                            {
                                (nominee.length == 0) &&
                                <OptNominee />
                            }

                            {
                                nominee.map((item, index) => {
                                    return (
                                        <View key={index}>
                                            {
                                                // adding and deleting nominee
                                                <View style={[Styles.row, Styles.marginTop24, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.alignItemsCenter]}>
                                                    <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                        Nominee {index + 1}
                                                    </Text>
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => _deleteNominee(index)}
                                                        style={[Styles.backgroundColorPeach, Styles.borderRadius24, Styles.padding10]}>
                                                        <Icon name={'delete'}
                                                            size={CONSTANTS.Width18}
                                                            style={[Styles.colorTomatoRed]} />
                                                    </TouchableOpacity>
                                                </View>
                                            }

                                            {/* nominee card */}
                                            <NomineeCard data={item}
                                                style={'flexone'}
                                                nomineeRelation={userGeneralData.kyc_relationship}
                                                minorNomineeRelation={userGeneralData.nominee_minor_relation}
                                                general_data={userGeneralData}
                                                country_data={countryData}
                                                state_data={stateData}
                                                is_kyc={true}
                                                index={index}
                                                error={nomineeErrors}
                                                dataCallback={_onHandleDataCallback}
                                            />
                                        </View>
                                    )
                                })
                            }

                            {
                                (nominee.length < 3) ?
                                    (optInNominee == 1) &&
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        // disabled={nomineeData.length == 3}

                                        onPress={() => OptNominee()}>
                                        <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter, (nominee.length === 0) ? [Styles.marginTop32] : [Styles.marginTop16]]}>
                                            +Add nominee
                                        </Text>
                                    </TouchableOpacity>
                                    :
                                    null
                            }

                            {/* <View style={[Styles.marginLeftMinus16, Styles.marginTop16, Styles.marginRightMinus16, Styles.paddingHorizontal16]}>
                                <NomineeRadioGroup
                                    label={'Nominee visibility on account statement*'}
                                    data={Store.getState().Reducer.USER_KYC_DATA?.nominations_info_visibility ?? []}
                                    selectedItem={accountCreationStatus}
                                    wrapperStyle={[Styles.marginTop4]}
                                    numColumns={false}
                                    itemStyle={[Styles.marginTop8, Styles.marginBottom8]}
                                    textStyle={[Styles.interMedium]}
                                    onSelectItem={_handleSelectItem} />
                            </View> */}
                            {
                                (optInNominee == 1) &&
                                <View style={[Styles.marginLeftMinus16, Styles.marginTop16, Styles.marginRightMinus16, Styles.paddingHorizontal16]}>
                                    <NomineeRadioGroup
                                        label={'Nominee visibility on account statement*'}
                                        data={Store.getState().Reducer.USER_KYC_DATA?.nominations_info_visibility ?? []}
                                        selectedItem={accountCreationStatus}
                                        wrapperStyle={[Styles.marginTop4]}
                                        numColumns={false}
                                        itemStyle={[Styles.marginTop8, Styles.marginBottom8]}
                                        textStyle={[Styles.interMedium]}
                                        onSelectItem={_handleSelectItem} />
                                </View>

                            }

                        </ScrollView>

                        {/* cancel and update button */}
                        <View style={[Styles.row, Styles.marginTop24, Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                            <View style={[Styles.paddingRight8, Styles.flexOne]}>
                                <SecondaryButton label={'Cancel'}
                                    loading={false}
                                    isDisabled={false}
                                    onPress={_handleClose} />
                            </View>

                            <View style={[, Styles.flexOne]}>
                                <PrimaryButton label={"Update"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleUpdate} />
                            </View>
                        </View>

                    </View>
                </View>
            </KeyboardAvoidingView>

            {
                // failure modal
                (failureModal) &&
                <KYCStatusModal show={failureModal}
                    type={2}
                    kycStatus={false} // kyc complaint or not
                    title={'Failed!'}
                    description={'Your nominee details is not updated. Please try again'}
                    onSelect={_handleFailureModal} />
            }

            {
                // success modal
                (successModal) &&
                <KYCStatusModal show={successModal}
                    status={1} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={'Congratulations!'}
                    description={'Your nominee details has successfully updated.'}
                    onSelect={_handleSuccessModal} />
            }


            {
                // nominee otp modal
                (nomineeOtpModal == true) &&
                <VerifyOTPModal show={nomineeOtpModal}
                    type={'Nominee'}
                    loadingStatus={apiLoading}
                    onClose={() => _closeNomineeOtpModal(false)}
                    onPress={_handleNomineeModal} />
            }

            {/* ToastView */}
            <ToastView />
        </SafeAreaView>

    )
}