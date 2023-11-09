/* File : edit-nominee.js
 * Description :  edit-nominee screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { useState, useRef, useEffect } from "react";
import { View, Text, SafeAreaView, ScrollView, KeyboardAvoidingView, TouchableOpacity, StatusBar, Keyboard } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomTextInput, DatePicker, Dropdown } from "../../Components/FormElement";
import { ExternalFundOtp, KYCStatusModal, NomineeOtp, RelationModal, VerifyRedeemOTPModal } from "../../Components/Modal";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { _getAge, _formatDate, _get2FAOtp, _getProfile } from "../../../Helper";
import { Store } from "../../../Store";
import NomineeCard from "../../Components/Cards/nominee";
import { ToastView } from "../../Components/Toast";
import { Service } from "../../../Service";

export default function EditNominee(props) {

    const navigation = useNavigation();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [successModal, setSuccessModal] = useState(false);
    const [failureModal, setFailureModal] = useState(false);
    const [nominee, setNominee] = useState(props.route.params.nomineeData);  //previous nominee data
    const [nomineeLength, setNomineeLength] = useState(props.route.params.nomineeData.length);  //updated nominee length 
    const [userGeneralData, setUserGeneralData] = useState(Store.getState().Reducer.USER_KYC_DATA);
    const [nomineeErrors, setNomineeErrors] = useState([]);
    const [optInNominee, setOptInNominee] = useState(1);
    const [nomineeOtpModal, setNomineeOtpModal] = useState(false);
    const [isNomineeAvaliable, setIsNomineeAvailbale] = useState(false);
    const [otp, setOtp] = useState('');

    useEffect(() => {
        console.log('nomineee', nominee);
        console.log('nominedata', props.route.params.nomineeData);
    })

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
            // console.log('Item :: ',local_nominees[i])
            const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
            nominee_errors = {};

            if (local_nominees[i]['name'] == null || local_nominees[i]['name'].length == 0) {
                nominee_errors = {
                    index: i,
                    name: 'Name is required'
                };
            } else if (local_nominees[i]['relation_id'] == null) {
                nominee_errors = {
                    index: i,
                    relation: 'Relation is required'
                };
            } else if (local_nominees[i]['allocation'] == null || local_nominees[i]['allocation'] == 0) {
                nominee_errors = {
                    index: i,
                    allocation: 'Allocation is required'
                };

            } else if (local_nominees[i]['dob'] != null) {
                if (local_nominees[i]['dob'].length == 0) {
                    nominee_errors = {
                        index: i,
                        dateOfBirth: 'Date of birth is required'
                    }
                } else {
                    let new_date = _formatDate(local_nominees[i]['dob']);
                    new_date = new Date(new_date);
                    let nominee_age = _getAge(new_date);
                    if (nominee_age <= 17) {
                        if ((local_nominees[i]['guardian_name'] == undefined) || (local_nominees[i]['guardian_name'] == null) || (local_nominees[i]['guardian_name'].length == 0)) {
                            nominee_errors = {
                                index: i,
                                guardianName: 'Guardian name is required'
                            }
                        } else if ((local_nominees[i]['guardian_relationship_id'] == null) || (local_nominees[i]['guardian_relationship_id'].length == 0)) {
                            nominee_errors = {
                                index: i,
                                guardianRelation: 'Choose relation with nominee'
                            }
                        } else if ((local_nominees[i]['guardian_pan'] == undefined) || (local_nominees[i]['guardian_pan'] == null) || (local_nominees[i]['guardian_pan'].length == 0)) {
                            nominee_errors = {
                                index: i,
                                guardianPan: 'Guardian PAN number is required'
                            }
                        } else if (local_nominees[i]['guardian_pan'].length != 10) {
                            nominee_errors = {
                                index: i,
                                guardianPan: 'Enter a valid PAN number'
                            }
                        } else if (!pan_regex.test(local_nominees[i]['guardian_pan'])) {
                            nominee_errors = {
                                index: i,
                                guardianPan: 'PAN number is invalid'
                            }
                        }
                    }
                }
            }
            if (Object.keys(nominee_errors).length != 0) {
                nominee_validation.push(nominee_errors);
            };
        }
        // console.log('nominee_validation:: ',nominee_validation)
        validation_status = (nominee_validation.length === 0);
        setNomineeErrors(nominee_validation);
        // console.log('nominee_validation ||', nominee_validation);
        return validation_status;
    }

    //handling update button
    const _handleUpdate = () => {
        // Call 2FA OTP always
        // Show redeem-otp modal
        // pass data 
        // call upsert API
        // reload profile
        // shpw success ot failiure 

        const is_valid = validateFields();
        console.log('nominee length', nomineeLength, nominee.length)
        if (is_valid == true) {
            console.log('dncdcndjc');
            if ( nominee != props.route.params.nomineeData) {
              
                _requestOtp();
                // setNomineeOtpModal(true);
                // _updateNominee();
            }
            // } else {
            //     _updateNominee();
            // }
        }
    }

    //handling modal
    const _closeNomineeOtpModal = (status) => {
        // console.log('status', status)
        setNomineeOtpModal(status);
    }


    //handle close button
    const _handleClose = () => {
        setFailureModal(true);
        // navigation.goBack();
    }

    //handling failure modal
    function _handleFailureModal() {
        setFailureModal(false);
    }

    // handel nominee success updation modal
    function _handleSuccessModal() {
        setSuccessModal(false);
        navigation.navigate('home');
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
            allocation: null,
            guardian_name: null,
            guardian_relationship_id: null,
            guardian_pan: null,
            is_valid: null
        }
    ];

    // handling nominee adding
    const _optInNominee = () => {
        let prev_data = [...nominee];
        prev_data.push(EMPTY_NOMINEE);
        setNominee(prev_data);
    }

    function _handleNomineeModal({ status, otp }) {
        console.log('otp', otp)
        if (status == true) {
            _updateNominee(otp);
        } else {
            _onClose();
        }
    }

    // API - get otp
    async function _requestOtp() {
        try {
            let response = await _get2FAOtp('Nominee');
            console.log("otp", response);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP send successfully on your device' });
                setNomineeOtpModal(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };


    //API - profile/update-nominee
    async function _updateNominee(otp) {
        setApiLoading(true);
        console.log('updateNominee')
        let get = false;
        let api = 'profile/upsert-nominee';
        let params = {
            is_nominee_available: (nominee.length > 0),
            otp: otp,
            nominee: []
        }

        let nominees = nominee.map((item) => {
            console.log('nominees item', item)
            return {
                name: item.name,
                relation_id: item.relation_id,
                dob: item.dob,
                allocation: Number(item.allocation),
                guardian_name: item.guardian_name ? item.guardian_name : null,
                guardian_relationship_id: item.guardian_relationship_id ? item.guardian_relationship_id : null,
                guardian_pan: item.guardian_pan
            }
        });
        params.nominee = nominees;
        console.log('nomineesss ???', nominees)

        try {
            let response = await Service(get, api, params);
            console.log('response????', response, params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                setSuccessModal(true);
                const profile = await _getProfile();
                console.log('profile', JSON.stringify(profile))
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setFailureModal(true);
            }
            setApiLoading(false);
        } catch (err) {
            // console.log('err', err);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne]}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}>

                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                    <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, { maxHeight: '80%' }]}>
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


                        <ScrollView
                            style={[Styles.flexGrowOne]}
                            keyboardShouldPersistTaps={'always'}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            // contentContainerStyle={[Styles.flexGrowOne]}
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
                                nominee.map((item, index) => {
                                    // console.log('nomineedata??????', item)
                                    return (
                                        <View key={index}>
                                            {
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
                                                style={'flexone'}
                                                nomineeRelation={userGeneralData.kyc_relationship}
                                                minorNomineeRelation={userGeneralData.nominee_minor_relation}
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
                                        onPress={() => _optInNominee()}>
                                        <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter, (nominee.length === 0) ? [Styles.marginTop32] : [Styles.marginTop16]]}>
                                            +Add nominee
                                        </Text>
                                    </TouchableOpacity>
                                    :
                                    null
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
                (failureModal) &&
                <KYCStatusModal show={failureModal}
                    type={2}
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


            {
                nomineeOtpModal == true &&
                <VerifyRedeemOTPModal show={nomineeOtpModal}
                    lable={'label'}
                    loadingStatus={apiLoading}
                    onClose={() => _closeNomineeOtpModal(false)}
                    onPress={_handleNomineeModal} />
            }

            {/* toast view */}
            <ToastView />

        </SafeAreaView>

    )
}