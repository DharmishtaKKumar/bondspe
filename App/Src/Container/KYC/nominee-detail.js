/*
    File: nominee-details.js
    Description:  nominee details screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Keyboard } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { RadioGroup, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import NomineeCard from '../../Components/Cards/nominee';
import { KYCStepProgressCard } from '../../Components/Cards';
import { KYCStatusModal } from '../../Components/Modal';
import { _getAge, _formatDate } from '../../../Helper';
import { _getSignupProgress } from '../../../Helper';
import { Store } from '../../../Store';
import { NomineeRadioGroup } from "../../Components/FormElement";
import EncryptedStorage from 'react-native-encrypted-storage';

// add nominee data
const ADD_NOMINEE = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    }
];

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




export default memo(NomineeDetail);
function NomineeDetail(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const nomineeRef = useRef([]);

    //useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const NOMINEE_DATA = SIGNUP_PROGRESS_DATA.kyc_data?.nominee != undefined ? SIGNUP_PROGRESS_DATA.kyc_data?.nominee : [];
    const KYC_RELATIONSHIP_DATA = useSelector((state) => state.Reducer.USER_KYC_DATA.kyc_relationship ? state.Reducer.USER_KYC_DATA.kyc_relationship : []);
    const NOMINEE_MINOR_RELATIONSHIP_DATA = useSelector((state) => state.Reducer.USER_KYC_DATA.nominee_minor_relation ? state.Reducer.USER_KYC_DATA.nominee_minor_relation : []);

    //useState variables
    const [isKycComplaint, setIsKycComplaint] = useState(props.route.params?.is_kyc_compliant);
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);
    const [apiLoading, setApiLoading] = useState(false);
    const [optInNominee, setOptInNominee] = useState(1);
    const [nomineeData, setNomineeData] = useState([]);
    const [nomineeErrors, setNomineeErrors] = useState([]);
    const [showKYCStatus, setShowKYCStatus] = useState(false);
    const [saveData, setSaveData] = useState(false);
    const [countryData, setCountryData] = useState([]);
    const [stateData, setStateData] = useState([]);
    const [accountCreationStatus, setAccountCreationStatus] = useState(null);

    useEffect(() => {
        if (optInNominee === 1) {
            if (NOMINEE_DATA != null && NOMINEE_DATA.length > 0) {
                setNomineeData([...NOMINEE_DATA]);
                nomineeRef.current = [...NOMINEE_DATA];
            } else {
                let empty_nominee = [...EMPTY_NOMINEE];
                empty_nominee[0].allocation = 100;
                setNomineeData([...empty_nominee]);
                // nomineeRef.current = [...EMPTY_NOMINEE]
            }

            // if (NOMINEE_DATA.length == 0) {
            //     setOptInNominee(2);
            // }
        };
    }, [])

    useEffect(() => {
        _getCountry();
        _getState();
        _getNomineeVisibilityId();
    }, []);

    // callback
    useEffect(() => {
        if (saveData == true) {
            setApiLoading(true);
            setSaveData(false);
            if (optInNominee === 2) {
                _updateNominee();
            } else {
                let valid = _validateNomineeData();

                if (valid) {
                    _handleNavigation();
                } else {
                    setApiLoading(false);
                };
            };
        };

    }, [nomineeData, saveData, optInNominee]);

    // Function - identifying the nominee visibility id
    const _getNomineeVisibilityId = () => {
        let nominations_info_visibility = Store.getState().Reducer.USER_KYC_DATA?.nominations_info_visibility;
        let index = nominations_info_visibility.findIndex((item, index) => item?.name == 'show_all_nominee_names');
        console.log('index |', index);
        
        if (index != -1) setAccountCreationStatus(nominations_info_visibility[index]?.id);
    }

    // handle on save data
    function _proceedToSave() {
        setSaveData(true);
    };

    // handle select nominee
    function _handleSelectItem(data) {
        setOptInNominee(data);
    }

    function _handleNominationInfoVisibility(data) {
        setAccountCreationStatus(data);
    }

    // handle nominee list on save data
    const _onHandleDataCallback = (data, index) => {
        let temp_data = [...nomineeData];
        temp_data[index] = data;

        setNomineeData([...temp_data]);
    };

    // const handle pan
    const _validateNomineeData = () => {
        let local_nominees = [...nomineeData];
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
                    const addressRegex = /^[a-zA-Z0-9\s,'\-./#()]{3,100}$/;
                    const numberRegex = /^[0-9]{4}$/;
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
                        } else if (local_nominees[i]['guardian_id_proof_name'] == 'aadhaar' && !numberRegex.test(local_nominees[i]['guardian_id_proof_number'])) {
                            nominee_errors = {
                                index: i,
                                guardianIdNumber: `Provide valid guardian's Aadhaar`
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
                            // } else if (email_regex.test(local_nominees[i].guardian_contact_detail.email)) {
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
                        } else if (!addressRegex.test(local_nominees[i].guardian_address.address_line1)) {
                            nominee_errors = {
                                index: i,
                                guardianAddress: `Provide valid address`
                            }
                        } else if (local_nominees[i].guardian_address.state_id == null && local_nominees[i].guardian_address.country_id == 251) {
                            nominee_errors = {
                                index: i,
                                guardianSelectedState: `Please select the state`
                            }
                        } else if (local_nominees[i].guardian_address?.state_name == null || local_nominees[i].guardian_address?.state_name?.length == 0 && local_nominees[i].guardian_address.country_id != 251) {
                            nominee_errors = {
                                index: i,
                                guardianSelectedState: `State can not be empty`
                            }
                        } else if (local_nominees[i].guardian_address.city_id == null && local_nominees[i].guardian_address.city_id?.length == 0 && local_nominees[i].guardian_address.country_id == 251) {
                            nominee_errors = {
                                index: i,
                                guardianSelectedCity: `Provide your city name`
                            }
                        } else if (local_nominees[i].guardian_address?.city == null || local_nominees[i].guardian_address?.city?.length == 0 && local_nominees[i].guardian_address.country_id != 251) {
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
                        } if (local_nominees[i]['identity_proof_number'] == null || local_nominees[i]['identity_proof_number'].length == 0) {
                            nominee_errors = {
                                index: i,
                                nomineeIdNumber: `Provide nominee's ID number`
                            }
                        } if (local_nominees[i]['identity_proof_name'] == 'aadhaar' && !numberRegex.test(local_nominees[i]['identity_proof_number'])) {
                            nominee_errors = {
                                index: i,
                                nomineeIdNumber: `Provide valid nominee's aadhaar`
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
                            // } else if (email_regex.test(local_nominees[i]['email'])) {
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
                        } else if (!addressRegex.test(local_nominees[i].nominee_address.address_line1)) {
                            nominee_errors = {
                                index: i,
                                guardianAddress: `Provide valid address`
                            }
                        } else if (local_nominees[i].nominee_address.state_id == null) {
                            nominee_errors = {
                                index: i,
                                nomineeSelectedState: `Please select the state`
                            }
                        } else if (local_nominees[i].nominee_address?.state_name == null || local_nominees[i].nominee_address?.state_name?.length == 0 && local_nominees[i].nominee_address.country_id != 251) {
                            nominee_errors = {
                                index: i,
                                nomineeSelectedState: `State can not be empty`
                            }
                        } else if (local_nominees[i].nominee_address.city_id == null || local_nominees[i].nominee_address.city_id.length == 0) {
                            nominee_errors = {
                                index: i,
                                nomineeSelectedCity: `Provide your city name`
                            }
                        } else if (local_nominees[i].nominee_address?.city == null || (local_nominees[i].nominee_address?.city?.length == 0 && local_nominees[i].nominee_address.country_id != 251)) {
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

            console.log("local_nominees[i].guardian_address.country_id", local_nominees[i].guardian_address.country_id)

            if (Object.keys(nominee_errors).length != 0) {
                nominee_validation.push(nominee_errors);
            };
        }
        validation_status = (nominee_validation.length === 0);
        setNomineeErrors(nominee_validation);
        return validation_status;
    }

    // handel navigation 
    function _handleNavigation() {
        let total_allocation = nomineeData.reduce((total, item) => total + Number(item.allocation), 0);  // total allocation using the reduce function
        let isValidAllocation = total_allocation == 100;   // Check if the total allocation is 100

        if (nomineeData.length === 0) {
            Toast.show({ type: 'failure', text1: 'Nominee details are required if you choose to opt-nominee' });
            setApiLoading(false);
        } else if (!isValidAllocation) {
            Toast.show({ type: 'failure', text1: 'Total allocation must be 100' });
            setApiLoading(false);
        } else if (accountCreationStatus == null) {
            Toast.show({ type: 'failure', text1: 'Please choose nominee visibility on account statement' });
            setApiLoading(false);
        } else {
            _updateNominee();
        }
        // navigation.navigate('ipvScreen');
    }

    // handling nominee adding
    const _optInNominee = () => {
        let prev_data = [...nomineeData];
        let empty_nominee = EMPTY_NOMINEE;
        if (nomineeData.length == 0) {
            empty_nominee[0].allocation = 100;
        }
        prev_data.push(empty_nominee);
        setNomineeData(prev_data);
    }

    // handel nominee modal
    function _handleKycModal() {
        setShowKYCStatus(false);
        navigation.navigate('home');
    }

    //deleting the nominee
    const _deleteNominee = (index_id) => {
        let prev_data = [...nomineeData];
        let delete_index = prev_data.findIndex((item, index) => index == index_id);
        if (delete_index != -1) {
            prev_data.splice(delete_index, 1);
            setNomineeData([...prev_data]);
            // nomineeRef.current = [...prev_data];
        };
    };

    const _handleGoBack = () => {
        // if (optInNominee == 1) {
            // setOptInNominee(2);
        // } else {
            navigation.replace('authBankDetails');
        // }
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

    // API  - GET: E-sign url
    async function _getEsignUrl() {
        let get = true;
        let api = 'kyc/create-esign';
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                navigation.navigate('webviewAuth', { url: response.data.redirect_url, title: 'E-Sign Documents', type: 3 });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });

        }
    }

    // API - update Nominee details
    async function _updateNominee() {
        let nominee_list = (optInNominee === 1) ? nomineeData : [];
        let get = false;
        let api = 'kyc/add-nominee';
        let params = {
            nominee: nominee_list,
            is_nominee_available: (optInNominee === 1),
            // nominations_info_visibility: (optInNominee === 1) ? nomineeData[0]?.account_creation_status : false
            nominations_info_visibility: (optInNominee === 1) ? accountCreationStatus : false
        };

        try {
            Keyboard.dismiss();
            let response = await Service(get, api, params, null, true);
            console.log(api, 'response', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                await _getSignupProgress();
                if (isKycComplaint) {
                    let refresh_token = Store.getState().Reducer.USER_TOKEN;
                    await EncryptedStorage.setItem('@INITIAL_INVESTMENT', refresh_token);
                    navigation.replace('configurePin', {
                        flow: 'SIGNUP'
                    });
                } else {
                    await _getEsignUrl();
                }
                // if (isKycComplaint) {
                //     setShowKYCStatus(true);
                //     setApiLoading(false);
                // } else {
                //     setShowKYCStatus(true);
                //     // navigation.navigate('ipvScreen', { otp: response.data.otp });
                // }

            } else {
                // 401
                Toast.show({ type: 'failure', text1: response.message });
                if (response.status_code == 401) {
                    _refreshToken(navigation);
                }
            }
            setApiLoading(false);
        } catch (err) {
            // console.log('err', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                isV2={true}
                onBack={_handleGoBack}
                label={"Nominee Details"} />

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
                        <KYCStepProgressCard totalStep={isKycComplaint ? 3 : 4}
                            currentStep={3} />
                    </View>

                    <View style={[Styles.row, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                        <Icon name={'info-circle'}
                            size={CONSTANTS.Width20}
                            color={COLORS.GOLDEN_ORANGE}
                            style={[Styles.marginRight8]} />
                        <Text style={[Styles.width258, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange]}>
                            Adding a nominee ensures your chosen person will receive your assets, simplifying the transfer process when needed
                        </Text>
                    </View>

                    {/* <View style={[Styles.marginTop20]}>
                        <RadioGroup data={ADD_NOMINEE}
                            type={1}
                            wrapperStyle={[Styles.marginBottom16]}
                            label={'Do you want to add a nominee to your investment account?*'}
                            addMargin={true}
                            selectedItem={optInNominee}
                            onSelectItem={(id, type) => setOptInNominee(id)} />
                    </View> */}

                    {
                        (optInNominee == 1) &&

                        nomineeData.map((item, index) => {
                            return (
                                <View key={index}>
                                    {
                                        (nomineeData?.length > 1) &&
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

                                    <NomineeCard data={item}
                                        nomineeRelation={KYC_RELATIONSHIP_DATA}
                                        minorNomineeRelation={NOMINEE_MINOR_RELATIONSHIP_DATA}
                                        index={index}
                                        general_data={userGeneralData}
                                        country_data={countryData}
                                        state_data={stateData}
                                        error={nomineeErrors}
                                        is_kyc={true}
                                        dataCallback={_onHandleDataCallback} />
                                </View>
                            )
                        })
                    }

                    {
                        (nomineeData.length < 3) ?
                            (optInNominee == 1) &&
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                // disabled={nomineeData.length == 3}
                                onPress={() => _optInNominee()}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter, (nomineeData.length === 0) ? [Styles.marginTop32] : [Styles.marginTop16]]}>
                                    +Add nominee
                                </Text>
                            </TouchableOpacity>
                            :
                            null
                    }

                    {
                        (optInNominee == 1) &&
                        <View style={[Styles.marginLeftMinlus16, Styles.marginRigkhtMinus16, Styles.marginTop16]}>
                            <NomineeRadioGroup
                                label={'Nominee visibility on account statement*'}
                                data={Store.getState().Reducer.USER_KYC_DATA?.nominations_info_visibility ?? []}
                                selectedItem={accountCreationStatus}
                                wrapperStyle={[Styles.marginTop4]}
                                numColumns={false}
                                itemStyle={[Styles.marginTop8, Styles.marginBottom8]}
                                textStyle={[Styles.interMedium]}
                                onSelectItem={_handleNominationInfoVisibility} />
                        </View>
                    }

                </ScrollView>

                {/* save and continue  */}
                <View style={[Styles.marginBottom24, Styles.paddingHorizontal16, Styles.marginTop8]}>
                    <PrimaryButton label={(isKycComplaint) ? 'Submit' : 'Save & continue'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_proceedToSave} />
                </View>
            </KeyboardAvoidingView>

            {/* kyc status modal */}
            <Fragment>
                {
                    (showKYCStatus) &&
                    <KYCStatusModal show={showKYCStatus}
                        status={1} // 1- Success, 2- Failure
                        kycStatus={(isKycComplaint == true) ? true : false} // kyc complaint or not
                        title={'Processing!'}
                        description={'Your KYC request under verification. Will take 1-2 mins to get it processed. Need to complete E-Sign to update KRA details.'}
                        onSelect={_handleKycModal}
                    />
                }

            </Fragment>
        </SafeAreaView>
    )
}