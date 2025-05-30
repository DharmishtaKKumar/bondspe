/*
    File: kyc-summary.js
    Description:  kyc summary screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, FlatList } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useSelector } from 'react-redux';

//manual import 
import { CustomHeader } from "../../Components/Header";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { _getSignupProgress } from "../../../Helper";
import { ManageEmailModal } from "../../Components/Modal";

export default function KycSummary(props) {

    // navigation declaration
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // useState variable
    const [apiLoading, setApiLoading] = useState(false);
    const [errorMode, setErrorModeStatus] = useState(false);
    const [errorData, setErrorData] = useState([]);
    const [isKycComplaint, setKycComplaint] = useState(props.route.params.status);
    const [kycStepData, setKycStepData] = useState((SIGNUP_PROGRESS_DATA != null && SIGNUP_PROGRESS_DATA?.step_detail) ? SIGNUP_PROGRESS_DATA.step_detail : '');
    const [kycCheckList, setKycCheckList] = useState((SIGNUP_PROGRESS_DATA != null && SIGNUP_PROGRESS_DATA?.check_list) ? SIGNUP_PROGRESS_DATA.check_list : '');
    const [emailOtpModal, setEmailOtpModal] = useState(false);
    const [panNumber, setPanNumber] = useState('')

    // get initial data
    useEffect(() => {
        _getGeneralData();  // API call for common data for dropdown and radio-buttons
    }, []);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setApiLoading(true);
            _getSignUpProgressErrors();
        })
        return subscribe;
    }, [isFocused]);

    //handling modal
    const _onCloseModal = (status) => {
        setEmailOtpModal(status);
    }

    //Function to validate
    const _validate = () => {
        let pan_step_error_status = 1;
        if (errorMode === false) {
            setEmailOtpModal(false);
            navigation.navigate('personalDetails', { status: isKycComplaint });

        } else {
            let pan_step_index = kycStepData.findIndex(item => item.step === 1);

            if (pan_step_index != -1) {
                pan_step_error_status = kycStepData[pan_step_index].step;
            }

            if (pan_step_error_status === 1) { // navigate to verify pan if error in step-1 is true
                navigation.navigate('verifypan');
            } else {
                navigation.navigate('personalDetails', { status: isKycComplaint });
            }
        }
    }

    // handle continue button
    async function _handleContinue() {
        if (SIGNUP_PROGRESS_DATA.kyc_data.is_email_verified == false) {
            setEmailOtpModal(true);
        } else {
            if (errorMode === false) {
                console.log('scbdjcnksd');
                
                 navigation.navigate('nomineeDetail',  { status: isKycComplaint });
                // navigation.navigate('personalDetails', { status: isKycComplaint });

            } else {
                let pan_step_index = kycStepData.findIndex(item => item.step === 1);
                let pan_step_error_status = kycStepData[pan_step_index].error;
                let pan_step_error = kycStepData[pan_step_index].errors;
               
                if (pan_step_index != -1) {
                    pan_step_error_status = kycStepData[pan_step_index].error;
                }
                // if (pan_step_error != null && pan_step_error_status == false && panNumber == null) {
                if (pan_step_error != null && pan_step_error_status == true) {
                    navigation.navigate('verifypan', {
                        panNum: panNumber
                    });
                } else if (pan_step_error == null  || pan_step_error_status == false ) {
                    navigation.navigate('personalDetails', { status: isKycComplaint });
                }

            }
        }
    }

    // API - get general data list   [ Dropdown and Radio-button]
    async function _getGeneralData() {
        let is_get = true;
        let api = 'general/get';
        let params = null;

        try {
            let response = await Service(is_get, api, params);
           
            if (response.status_code == 200) {
                Store.dispatch({ type: 'GENERAL_KYC_INFO', data: response.data });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });
        }
    };

    async function _getSignUpProgressErrors() {
        let update_signup_progress = await _getSignupProgress();
        let signupPan = update_signup_progress.data.kyc_data.pan;
        setPanNumber(signupPan)
        // Handle - errors      // handling ERRORS
        let err_arr = update_signup_progress.data.step_detail.filter(item => item.error == true);
        let err_msg_arr = err_arr.length > 0 ? err_arr.map(item => item.message) : [];
        let mergedArray = [].concat(...err_msg_arr);    // to merge items inside message[] to single array
        setErrorData(mergedArray);

        // enable Error mode 
        if (mergedArray.length > 0) {
            setErrorModeStatus(true);
        } else {
            setErrorModeStatus(false);
        };

        setApiLoading(false);
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account setup"} />

            {
                (apiLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicators />
                    </View>
                :
                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        contentContainerStyle={Styles.flexGrowOne}
                        style={[Styles.flexOne]}
                        showsVerticalScrollIndicator={false}>

                        {/* step header card */}
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4, Styles.paddingLeft19, Styles.paddingRight16,
                        (errorMode) ? Styles.backgroundColorLightWarningRed : Styles.backgroundColorSmokeWhite]}>
                            <Text style={[Styles.width207, Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                {(errorMode) ? 'Reason for rejection' : 'Things to keep in mind when opening an account.'}
                            </Text>
                            <Image source={(errorMode) ? require("../../../Assets/images/kyc_summary_fail.png")
                                : require("../../../Assets/images/bulb.png")
                            }
                                resizeMode="contain"
                                style={[Styles.Width78, Styles.height74, Styles.marginLeft40]} />
                        </View>

                        {
                            (errorMode) ?
                                // error list card for kyc
                                <View style={[Styles.margin16, Styles.borderRadius16, Styles.backgroundColorLightWarningRed, Styles.paddingTop16]}>
                                    <FlatList data={errorData}
                                        horizontal={false}
                                        bounces={false}
                                        overScrollMode={'never'}
                                        showsVerticalScrollIndicator={false}
                                        keyExtractor={(item, i) => `key-${i}`}
                                        contentContainerStyle={[Styles.flexOne]}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                                                    <View style={[Styles.heightWidth24, Styles.center, Styles.backgroundColorPeach, Styles.borderRadius6, Styles.marginRight8]}>
                                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                                            {index + 1}
                                                        </Text>
                                                    </View>
                                                    <View style={[Styles.width263]}>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}
                                                            numberOfLines={2}>
                                                            {item}
                                                        </Text>
                                                    </View>
                                                </View>
                                            )
                                        }}
                                    />
                                </View>
                                :
                                <>
                                    {/* step card */}
                                    <View style={[Styles.margin16, Styles.borderRadius16, Styles.backgroundColorDarkViolet]}>
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16]}>
                                            <View style={[Styles.heightWidth44, Styles.center, Styles.marginRight8, Styles.borderRadius8, Styles.backgroundColorDarkishViolet]}>
                                                <Icon name={'user-edit'}
                                                    size={CONSTANTS.Width24}
                                                    color={COLORS.BLACK} />
                                            </View>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight20, Styles.colorBlack]}>
                                                Invest in {kycStepData.length} simple steps
                                            </Text>
                                        </View>

                                        {/* step list for kyc */}
                                        <FlatList data={kycStepData}
                                            horizontal={false}
                                            bounces={false}
                                            overScrollMode={'never'}
                                            showsVerticalScrollIndicator={false}
                                            keyExtractor={(item, i) => `key-${i}`}
                                            contentContainerStyle={[Styles.flexOne]}
                                            renderItem={({ item, index }) => {
                                                return (
                                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                                                        <View style={[Styles.heightWidth24, Styles.center, Styles.backgroundColorDarkishViolet, Styles.borderRadius6, Styles.marginRight8]}>
                                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                                                {index + 1}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}
                                                            numberOfLines={2}>
                                                            {item.step_name}
                                                        </Text>
                                                    </View>
                                                )
                                            }}
                                        />
                                    </View>

                                    {/* checklist card */}
                                    <View style={[Styles.marginHorizontal16, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSkyBlue]}>
                                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                                            <View style={[Styles.heightWidth44, Styles.center, Styles.marginRight8, Styles.borderRadius8, Styles.backgroundColorDarkishSkyblue]}>
                                                <Icon name={'task-square'}
                                                    size={CONSTANTS.Width22}
                                                    color={COLORS.BLACK} />
                                            </View>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight20, Styles.colorBlack]}>
                                                Checklist
                                            </Text>
                                        </View>

                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLightBlack,
                                        Styles.paddingVertical16]}>
                                            Details below are needed for a smooth account opening process.
                                        </Text>

                                        <FlatList data={kycCheckList}
                                            horizontal={false}
                                            bounces={false}
                                            overScrollMode={'never'}
                                            showsVerticalScrollIndicator={false}
                                            keyExtractor={(item, i) => `key-${i}`}
                                            contentContainerStyle={[Styles.flexOne]}
                                            renderItem={({ item, index }) => {
                                                return (
                                                    <View style={[Styles.row, (kycCheckList.length - 1 != index) && Styles.paddingBottom8]}>
                                                        <View style={[Styles.heightWidth24, Styles.center, Styles.marginRight4]}>
                                                            <Icon name={'bullet'}
                                                                size={CONSTANTS.Width24}
                                                                color={COLORS.BLACK} />
                                                        </View>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.width270]}>
                                                            {item}
                                                        </Text>
                                                    </View>
                                                )
                                            }}
                                        />
                                    </View>
                                </>
                        }


                        {/* continue button || Edit & update button */}
                        <View style={[Styles.flexOne, Styles.paddingHorizontal16, Styles.marginTop40, Styles.marginBottom14, Styles.justifyFlexEnd]}>
                            <PrimaryButton label={(errorMode) ? 'Edit & update' : 'Continue'}
                                loading={null}
                                isDisabled={false}
                                onPress={_handleContinue} />
                        </View>
                    </ScrollView>
            }

            {
                (emailOtpModal == true) &&
                    <ManageEmailModal show={emailOtpModal}
                        type={1}
                        label={1}
                        validate={_validate}
                        onClose={_onCloseModal} />
            }
        </SafeAreaView>
    )
}