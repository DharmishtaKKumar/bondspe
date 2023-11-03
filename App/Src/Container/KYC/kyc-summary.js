
/*
    File: kyc-summary.js
    Description:  kyc summary screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { useState, useEffect } from "react";
import { View, Text, Image, SafeAreaView, ScrollView, FlatList, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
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

export default function KycSummary(props) {

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // useState variable
    const [apiLoading, setApiLoading] = useState(false);
    const [isKycComplaint, setKycComplaint] = useState(props.route.params.status);
    const [kycStepData, setKycStepData] = useState((SIGNUP_PROGRESS_DATA != null && SIGNUP_PROGRESS_DATA?.step_detail) ? SIGNUP_PROGRESS_DATA.step_detail : '');
    const [kycCheckList, setKycCheckList] = useState((SIGNUP_PROGRESS_DATA != null && SIGNUP_PROGRESS_DATA?.check_list) ? SIGNUP_PROGRESS_DATA.check_list : '');

    // get initial data
    useEffect(() => {
        setApiLoading(true);
        _getGeneralData();
        // _getSignUpProgress();
    }, []);

    // navigation declaration
    const navigation = useNavigation();

    // handle continue button
    async function _handleContinue() {
        navigation.navigate('personalDetails', { status: isKycComplaint });
    }

    // API - get general data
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
            setApiLoading(false);
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });
        }
    }

    // async function _getSignUpProgress() {
    //     let update_signup_progress = await _getSignupProgress();
    //     // console.log(" UPDATED ||", JSON.stringify(update_signup_progress.data));

    //     // Handle - errors      // handling ERRORS
    //     // let err_arr = update_signup_progress.data.step_detail.filter(item => item.error == true);
    //     // let err_msg_arr = err_arr.length > 0 ? err_arr.map(item => item.message) : [];
    //     // let mergedArray = [].concat(...err_msg_arr);    // to merge items inside message[] to single array


    // }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account setup"} />

            {(apiLoading) ?
                <View style={[Styles.flexGrowOne, Styles.center]}>
                    <ActivityIndicators/>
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
                    Styles.backgroundColorSmokeWhite]}>
                        <Text style={[Styles.width207, Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                            Things to keep in mind when opening an account.
                        </Text>
                        <Image source={require("../../../Assets/images/bulb.png")}
                            resizeMode="contain"
                            style={[Styles.Width78, Styles.height74, Styles.marginLeft40]} />
                    </View>

                    {/* step card */}
                    <View style={[Styles.margin16, Styles.borderRadius16, Styles.backgroundColorDarkViolet]}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16]}>
                            <View style={[Styles.heightWidth44, Styles.center, Styles.marginRight8, Styles.borderRadius8,
                            Styles.backgroundColorDarkishViolet,]}>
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
                            <View style={[Styles.heightWidth44, Styles.center, Styles.marginRight8, Styles.borderRadius8,
                            Styles.backgroundColorDarkishSkyblue,]}>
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

                    {/* continue button */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop40, Styles.marginBottom14]}>
                        <PrimaryButton label={'Continue'}
                            loading={null}
                            isDisabled={false}
                            onPress={_handleContinue} />
                    </View>
                </ScrollView>

            }



        </SafeAreaView>
    )
}