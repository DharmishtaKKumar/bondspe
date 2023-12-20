

/* File : goal-summary.js
 * Description : goal-summary file
 * Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useRef, Fragment, useEffect } from "react";
import { View, Text, Image, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, ScrollView, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { _formatToRupees } from "../../../Helper";
import { FundAllocationCard } from "../../Components/Cards";
import { RiskometerChart } from "../../Components/Chart";
import { MFTable } from "../../Components/Table";
import { _getGoalDetail, _setGoal } from "../../../Helper/api";
import { EditGoalModal } from "../../Components/Modal";
import goal from "../../Components/Cards/goal";

// lumpsum selection data
const ALLOCATION_OPTIONS = [{
    id: 1,
    label: 'SIP'
},
{
    id: 2,
    label: 'Lumpsum'
},]

// lumpsum selection data
const LUMPSUM_SELECTION = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
]


export default function GoalSummary(props) {

    // useRef variables 
    const sipAmountRef = useRef();
    const lumpsumAmountRef = useRef();

    // navigation variable
    const navigation = useNavigation();

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // useState variables
    const [pageLoading, setPageLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [goalId, setGoalId] = useState(props.route.params.goal_id);
    const [goalData, setGoalData] = useState('');
    const [riskProfile, setRiskProfile] = useState(null);
    const [lumpsumAmount, setLumpsumAmount] = useState('');
    const [tenure, setTenure] = useState(1);
    const [focusId, setFocusId] = useState('');
    const [sipAmount, setSipAmount] = useState('');
    const [sipAmountError, setSipAmountError] = useState('');
    const [lumpsumAmountError, setLumpsumAmountError] = useState('');
    const [riskScoreValue, setRiskScoreValue] = useState('');
    const [riskScoreText, setRiskScoreText] = useState('');
    const [selectAllocationId, setSelectAllocationId] = useState(1);
    const [mfTableData, setMfTableData] = useState([]);
    const [selectLumpsum, setSelectLumpsum] = useState(1);
    const [editModal, setEditModal] = useState(false);
    const [minTenure, setMinTenure] = useState(props.route.params.min_tenure ? props.route.params.min_tenure : 1);
    const [maxTenure, setMaxTenure] = useState(props.route.params.max_tenure ? props.route.params.max_tenure : 25);


    // initial get goal data
    useEffect(() => {
        setPageLoading(true);
        _getGoalInfo(props.route.params.goal_id)
    }, []);

    // handle mftable amount according to allocation percentage
    useEffect(() => {
        let data = goalData.suggestion?.data[0].data;
        if (data?.length > 0) {
            for (let i = 0; i < data.length; i++) {
                let total_amount = (selectAllocationId === 1 || selectAllocationId === 2 && lumpsumAmount == 0) ? sipAmount : lumpsumAmount;
                let amount = (total_amount / 100) * data[i].allocation;
                amount = amount.toFixed(2);
                let new_data = { ...data[i], amount: amount };
                setMfTableData([new_data]);
            }
        }
    }, [goalData, sipAmount, lumpsumAmount, selectAllocationId]);

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };


    // handle tenure step
    function _handleSlider(step, type) {
        setTenure(step);
    }

    // handle calculation
    function _handleInvestNow() {
        const is_valid = validateField();
        if (is_valid) {
            setApiLoading(true);
            _setGoalInvestment();
        }
    }


    // handle profile risk 
    function _handleProfileRisk() {
        navigation.navigate('personalFinance');
    }

    // handle fund detail
    function _handleFundDetail(data) {
        navigation.navigate('fundDetail', { data: data, status: true });
    }

    // handle toggle button
    function _handleChange(item) {
        setSelectAllocationId(item);
    }

    // handle toggle add lumpsum radio button
    function _handleSelectItem(data) {
        setSelectLumpsum(data);

        if (data == 2) {
            setSelectAllocationId(1);
            setLumpsumAmount('0');
        }
    }

    //handling edit button
    const _handleEdit = () => {
        setEditModal(true);
    }

    function _onCloseModal() {
        setEditModal(false);
    }

    // validate field
    const validateField = () => {
        if (Number(sipAmount) == 0 && Number(lumpsumAmount) == 0) {
            Toast.show({ type: 'failure', text1: "SIP or Lumpsum amount is required" });
            return false;
        }
        if (selectLumpsum == 1) {
            if (Number(lumpsumAmount) === 0) {
                setLumpsumAmountError('Lumpsum amount is required');
                return false;
            }
        }
        return true;
    }

    const UpdateGoalModal = (sipAmt, lumpsumAmt, tenure) => {
        console.log('sipAmt, lumpsumAmt, tenure', typeof (sipAmt), lumpsumAmt, tenure);
        setSipAmount(sipAmt);
        setTenure(tenure);
        setLumpsumAmount(lumpsumAmt);
        setEditModal(false);
    }


    // API - get goal detail
    async function _getGoalInfo(goalId) {
        try {
            let response = await _getGoalDetail(goalId);
            console.log('goal summary response ::=>', JSON.stringify(response.data));
            if (response.status_code == 200) {
                let data = response.data;
                setGoalData(data);
                setRiskProfile(data.risk_score);
                setSipAmount(data.calculated_sip);
                setLumpsumAmount(data.lumpsum);
                if (data.additional_data != undefined) {
                    let show_lumpsum = data.additional_data.add_lumpsum_now;
                    setSelectLumpsum(show_lumpsum === true ? 1 : 2)
                }
                setTenure(data.tenure);
                setRiskScoreValue(Number(data.risk_score.score));
                setRiskScoreText(data.risk_score.score_text);
                setPageLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setPageLoading(false);
        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
            setPageLoading(false);
        }
    }

    // API - set goal
    async function _setGoalInvestment() {
        params = {
            "general_data": {
                "image": goalData.icon,
                "is_inflation_enabled": goalData.inflation === 6,
                "name": goalData.name,
                "tenure": tenure
            },
            "goal_id": goalId,
            "target_value": goalData.target_value,
            "lumpsum": {
                "amount": (selectLumpsum == 1) ? lumpsumAmount : 0,
            },
            "sip": {
                "amount": sipAmount,
                "step_sip": 1
            },
            // "additional_data": {
            //     "add_lumpsum_now": (selectLumpsum == 1),
            //     // "lumpsum": lumpsumAmount
            // },
        }
        try {
            let response = await _setGoal(params);

            console.log

            if (response.status_code == 200) {
                if (riskProfile == null) {
                    Toast.show({ type: 'failure', text1: "Goal details saved. Please configure risk profile to invest." });
                } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED') {
                    navigation.navigate('investmentSummary', { goal_id: goalId, type: 'Goal' });
                } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_SUBMITTED') {
                    Toast.show({ type: 'failure', text1: "Goal details saved. Your KYC under verification. Resume investment once it is completed." });
                } else {
                    Toast.show({ type: 'failure', text1: "Goal details saved. You haven't completed KYC. Please complete your KYC." });
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1} />

            {
                (pageLoading) ?
                    <Fragment>
                        <ActivityIndicators />
                    </Fragment>
                    :
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                        enabled={true}
                        style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
                        keyboardShouldPersistTaps={'always'}>

                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            showsVerticalScrollIndicator={false}>

                            <View style={[Styles.paddingHorizontal16]}>
                                {/* home goal card */}
                                <View style={[Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop4]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                                        <Image source={{ uri: goalData.icon }}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth44]} />

                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                            Life goal: {goalData.name}
                                        </Text>
                                    </View>

                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginTop16]}>
                                        Recommended SIP amount
                                    </Text>

                                    <Text style={[Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.marginTop4, Styles.poppinsRegular]}>
                                        Based on the corpus, tenure, inflation, and lump sum amount, you must invest subsequent monthly SIP amounts to achieve your life goal.
                                    </Text>
                                    <View style={[Styles.row, Styles.spaceBetween]}>
                                        <View>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize24, Styles.colorBlue, Styles.marginTop8, Styles.lineHeight28]}>
                                                ₹{''}
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize24, Styles.lineHeight28]}>
                                                    {_formatToRupees(sipAmount)}
                                                </Text>

                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.colorLiteLightGrey]}>
                                                    /per month
                                                </Text>
                                            </Text>
                                        </View>
                                        <View>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.column, Styles.paddingTop8]}
                                                onPress={() => _handleEdit()}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                                                    Change
                                                </Text>
                                                <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                            </TouchableOpacity>
                                        </View>
                                    </View>

                                    <View style={[Styles.paddingTop16, Styles.row, Styles.spaceBetween]}>
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                                Tenure:
                                                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                    {/* 10 year */} {tenure} {''}
                                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                        year
                                                    </Text>
                                                </Text>
                                            </Text>
                                        </View>
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                                Lumpsum: {''}
                                                <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.colorBlue, Styles.lineHeight28]}>
                                                    ₹{''}
                                                    <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                        {/* 25,000 */}{_formatToRupees(lumpsumAmount)}
                                                    </Text>
                                                </Text>
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={[Styles.paddingTop12]}>
                                        <Text style={[Styles.fontSize10, Styles.lineHeight16, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                            *Based on what you selected from Step 1. Click on "Change" to update it if you wish to change.
                                        </Text>
                                    </View>
                                </View>

                                {/* check now profile rise */}

                                {(riskProfile == null) &&
                                    <View style={[Styles.backgroundColorLavenderBlush, Styles.borderRadius16, Styles.marginTop28]}>
                                        <View style={[Styles.row, Styles.spaceBetween,]}>
                                            <View style={[Styles.marginTop16, Styles.marginLeft16]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight19, Styles.colorBlack]}>
                                                    What's your risk profile
                                                </Text>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLightBlack,
                                                Styles.marginTop4, Styles.width193]}>
                                                    Import & manage your external portfolio in just 5 minutes.
                                                </Text>

                                                {/* handle profile risk button */}
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={_handleProfileRisk}
                                                    style={[Styles.height30, Styles.width99, Styles.borderRadius16, Styles.backgroundColorBlue, Styles.marginTop24, Styles.marginBottom16, Styles.center]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorWhite, Styles.textAlignCenter]}>
                                                        Check now
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                            <Image source={require('../../../Assets/images/profile_risk.png')}
                                                resizeMode="contain"
                                                style={[Styles.width118, Styles.height107, Styles.marginRight4, Styles.marginTopMinus14]} />
                                        </View>
                                    </View>

                                }

                                {/* sip and lumpsum amount input*/}
                                {/* <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop16, Styles.paddingVertical16, (riskProfile) ? Styles.marginBottom16 : Styles.marginBottom40]}>
                                    <View style={[Styles.paddingHorizontal16]}> */}
                                {/* sip amount input */}
                                {/* <AmountTextInput id={'sip_amount'}
                                            type={1}
                                            label={'Monthly SIP amount'}
                                            rightLabel={`Min: ₹ ${_formatToRupees(goalData.suggestion.min_sip_investment)}`}
                                            placeHolder={'5,000'}
                                            value={sipAmount}
                                            focusId={focusId}
                                            error={sipAmountError}
                                            inputRef={sipAmountRef}
                                            keyboardType={'number-pad'}
                                            maxLength={8}
                                            returnKeyType={'done'}
                                            onFocus={() => _onFocusAnimation('sip_amount')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onChangeText={(value) => {
                                                setSipAmount(value);
                                            }} /> */}
                                {/* </View> */}

                                {/* put lumpsum amount now */}
                                {/* <RadioGroup wrapperStyle={[Styles.marginTop2]}
                                        data={LUMPSUM_SELECTION}
                                        // type={2}
                                        label={"Are you wish to put a lumpsum amount now?"}
                                        addMargin={true}
                                        selectedItem={selectLumpsum}
                                        onSelectItem={_handleSelectItem} /> */}

                                {/* <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}> */}
                                {/* lumpsum amount input */}
                                {/* {
                                            (selectLumpsum == 1) &&
                                            <AmountTextInput id={'lumpsum_amount'}
                                                type={1}
                                                label={'Lumpsum amount'}
                                                rightLabel={`Min: ₹ ${_formatToRupees(goalData.suggestion.min_lumpsum_investment)}`}
                                                placeHolder={'5,000'}
                                                value={lumpsumAmount}
                                                focusId={focusId}
                                                error={lumpsumAmountError}
                                                inputRef={lumpsumAmountRef}
                                                keyboardType={'number-pad'}
                                                maxLength={8}
                                                returnKeyType={'done'}
                                                onFocus={() => _onFocusAnimation('lumpsum_amount')}
                                                onEndEditing={() => _onBlurAnimation()}
                                                onChangeText={(value) => {
                                                    setLumpsumAmount(value);
                                                }} />
                                        } */}

                                {/* tenure slider */}
                                {/* <View style={[Styles.row, Styles.spaceBetween]}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                {'Tenure'}
                                            </Text>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                {(tenure == 1) ? tenure + 'Yr' : tenure + 'Yrs'}
                                            </Text>
                                        </View> */}

                                {/* <CustomerSlider min={1}
                                            max={25}
                                            values={[tenure]}
                                            type={1}
                                            sliderLength={CONSTANTS.Width295}
                                            step={1}
                                            showMinMaxLabel={true}
                                            onValuesChange={(value) => _handleSlider(value, 1)} /> */}
                                {/* </View>
                                </View> */}

                                {/* fund allocation card */}
                                {(riskProfile != null) &&
                                    <View style={[Styles.paddingTop16]}>

                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18,
                                        Styles.colorBlack, Styles.marginBottom16, Styles.paddingTop4]}>
                                            Your risk score
                                        </Text>

                                        {/* guage chart */}
                                        <View style={[Styles.width328, Styles.height175, Styles.borderRadius16,
                                        Styles.backgroundColorSmokeWhite, Styles.padding24, Styles.center]}>
                                            <RiskometerChart value={riskScoreValue}
                                                containerStyle={[Styles.width180, Styles.height90, Styles.marginBottom16, { overflow: 'visible' }]} />

                                            <View style={[Styles.marginTop16]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                                                    {riskScoreText}
                                                </Text>
                                            </View>
                                        </View>

                                        {/* title */}
                                        <SectionTitle style={[Styles.marginTop16, Styles.marginHorizontal0]}
                                            title={'Allocations based on your risk score'} />

                                        {/* Progress Bar */}
                                        <View style={[Styles.width328, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.center]}>
                                            <FundAllocationCard data={goalData.graph_data?.allocation}
                                                type={1}
                                                enableHorizontalMargin={true} />
                                        </View>

                                        {/* Fund allocations */}
                                        {/* {
                                            (selectLumpsum == 1) &&
                                            <View style={[Styles.paddingTop16]}>
                                                <SectionTitle title={'Fund allocations'}
                                                    style={[Styles.marginHorizontal0]} />

                                                <RadioGroup data={ALLOCATION_OPTIONS}
                                                    wrapperStyle={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTopMinus2, Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite]}
                                                    selectedItem={selectAllocationId}
                                                    onSelectItem={_handleChange} />
                                            </View>
                                        } */}

                                        {/* fund allocation card */}
                                        <View style={[Styles.marginTop16, Styles.marginBottom32]}>
                                            <MFTable data={mfTableData}
                                                type={1} />
                                        </View>
                                    </View>
                                }
                            </View>
                        </ScrollView>

                        {/* handle calculation button */}
                        <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.paddingTop18]}>
                            <PrimaryButton label={(riskProfile == null) ? 'Save' : 'Continue'}
                                loading={apiLoading}
                                onPress={_handleInvestNow} />
                        </View>
                    </KeyboardAvoidingView>
            }
            {
                (editModal == true) &&
                <EditGoalModal show={editModal}
                    sipAmt={sipAmount}
                    tenture={tenure}
                    minTenure={minTenure}
                    maxTenure={maxTenure}
                    lumpsumAmt={lumpsumAmount}
                    onUpdate={UpdateGoalModal}
                    onClose={_onCloseModal} />
            }
        </SafeAreaView>
    )
}