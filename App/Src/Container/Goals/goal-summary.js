

/* File : goal-summary.js
 * Description : goal-summary file
 * Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useRef, Fragment, useEffect } from "react";
import { View, Text, Image, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { AmountTextInput, CustomerSlider, SectionTitle, Switch, RadioGroup } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { _formatToRupees } from "../../../Helper/converter";
import { FundAllocationCard } from "../../Components/Cards";
import { RiskometerChart } from "../../Components/Chart";
import { MFTable } from "../../Components/Table";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { _getGoalDetail, _setGoal } from "../../../Helper/api";
import { ToastView } from '../../Components/Toast';


// guage chart data
const GUAGE_CHART_DATA = [
    {
        scale: 0.40,
        filledColor: '#6EC885',
        emptyColor: '#6EC885',
        data: { label: `low` }
    },
    {
        scale: 0.30,
        filledColor: '#F4D064',
        emptyColor: '#F4D064',
        data: { label: `medium` }
    },
    {
        scale: 0.3,
        filledColor: '#D76A66',
        emptyColor: '#D76A66',
        data: { label: `high` }
    }
];

// lumpsum selection data
const ALLOCATION_OPTIONS = [
    {
        id: 1,
        label: 'SIP'
    },
    {
        id: 2,
        label: 'Lumpsum'
    },
]


export default function GoalSummary(props) {

    // useRef variables 
    const sipAmountRef = useRef();
    const lumpsumAmountRef = useRef();

    // navigation variable
    const navigation = useNavigation();


    // useState variables
    const [pageLoading, setPageLoading] = useState(false);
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
    const [selectAllocationId, setSelectAllocationId] = useState(1);
    const [mfTableData, setMfTableData] = useState([]);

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

    // validate field
    const validateField = () => {
        if (Number(sipAmount) == 0 && Number(lumpsumAmount) == 0) {
            Toast.show({ type: 'failure', text1: "Sip or Lumpsum amount is required" });
            return false;
        }
        return true;
    }

    // API - get goal detail
    async function _getGoalInfo(goalId) {
        try {
            let response = await _getGoalDetail(goalId);
            if (response.status_code == 200) {
                let data = response.data;
                console.log('goal info ::=>',JSON.stringify(data));
                setGoalData(data);
                setRiskProfile(data.risk_score);
                setSipAmount(data.sip);
                setLumpsumAmount(data.lumpsum);
                setTenure(data.tenure);
                setRiskScoreValue(Number(data.investment_style_text));
                setPageLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setPageLoading(false);
            }

        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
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
                "amount": lumpsumAmount

            },
            "sip": {
                "amount": sipAmount,
                "step_sip": 1
            },
        }
        try {
            let response = await _setGoal(params);
            if (response.status_code == 200) {
                setApiLoading(false);
                if (riskProfile == null) {
                    Toast.show({ type: 'failure', text1: "Please complete risk questionnaire" });
                } else {
                    navigation.navigate('investmentSummary', { goal_id: goalId, type: 'Goal' });
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }

        } catch (error) {
            Toast.show({ type: 'failure', text1: error })
            console.log('Something went wrong while fetching data. ', err);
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

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
                keyboardShouldPersistTaps={'always'}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>
                    <Fragment>

                        {
                            (pageLoading) ?
                                <Fragment>
                                    <ActivityIndicators />
                                </Fragment>
                                :
                                <Fragment>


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
                                                Lorem Ipsum is simply dummy text of the
                                                suggest a monthly SIP amount,
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize24, Styles.colorBlue, Styles.marginTop8, Styles.lineHeight28]}>
                                                ₹ {''}
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize24, Styles.lineHeight28,]}>{_formatToRupees(goalData.sip)}</Text>

                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.colorLiteLightGrey]}>
                                                    /per month
                                                </Text>

                                            </Text>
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
                                        <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop16, Styles.paddingVertical16, (riskProfile) ? Styles.marginBottom16 : Styles.marginBottom40]}>
                                            <View style={[Styles.paddingHorizontal16]}>

                                                {/* sip amount input */}
                                                <AmountTextInput id={'sip_amount'}
                                                    type={1}
                                                    label={'Monthly SIP amount'}
                                                    placeHolder={'5000'}
                                                    value={sipAmount}
                                                    focusId={focusId}
                                                    error={sipAmountError}
                                                    inputRef={sipAmountRef}
                                                    keyboardType={'number-pad'}
                                                    maxLength={7}
                                                    returnKeyType={'done'}
                                                    onFocus={() => _onFocusAnimation('sip_amount')}
                                                    onEndEditing={() => _onBlurAnimation()}
                                                    onChangeText={(value) => {
                                                        setSipAmount(value);
                                                    }} />

                                                {/* lumpsum amount input */}
                                                <AmountTextInput id={'lumpsum_amount'}
                                                    type={1}
                                                    label={'Lumpsum amount'}
                                                    placeHolder={'5000'}
                                                    value={lumpsumAmount}
                                                    focusId={focusId}
                                                    error={lumpsumAmountError}
                                                    inputRef={lumpsumAmountRef}
                                                    keyboardType={'number-pad'}
                                                    maxLength={7}
                                                    returnKeyType={'done'}
                                                    onFocus={() => _onFocusAnimation('lumpsum_amount')}
                                                    onEndEditing={() => _onBlurAnimation()}
                                                    onChangeText={(value) => {
                                                        setLumpsumAmount(value);
                                                    }} />

                                                {/* tenure slider */}
                                                <View style={[Styles.row, Styles.spaceBetween]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                        {'Tenure'}
                                                    </Text>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                        {(tenure == 1) ? tenure + 'Y' : tenure + 'Yrs'}
                                                    </Text>
                                                </View>
                                                <CustomerSlider
                                                    min={1}
                                                    max={25}
                                                    values={[tenure]}
                                                    type={1}
                                                    sliderLength={CONSTANTS.Width295}
                                                    step={1}
                                                    showMinMaxLabel={true}
                                                    onValuesChange={(value) => _handleSlider(value, 1)} />
                                            </View>
                                        </View>



                                        {/* fund allocation card */}
                                        {(riskProfile != null) &&

                                            <View>

                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18,
                                                Styles.colorBlack, Styles.marginBottom16, Styles.paddingTop4]}>
                                                    Your risk score
                                                </Text>

                                                {/* guage chart */}
                                                <View style={[Styles.width328, Styles.height175, Styles.borderRadius16,
                                                Styles.backgroundColorSmokeWhite, Styles.padding24, Styles.center]}>
                                                    <RiskometerChart data={GUAGE_CHART_DATA}
                                                        containerStyle={[Styles.width180, Styles.height90, Styles.marginBottom16, { overflow: 'visible' }]}
                                                        value={riskScoreValue} />

                                                    <View style={[Styles.marginTop16]}>
                                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                                                            You are high-risk, high-return investor
                                                        </Text>
                                                    </View>
                                                </View>



                                                {/* title */}
                                                <SectionTitle style={[Styles.marginTop16, Styles.marginHorizontal0]}
                                                    title={'Allocations based on your risk score'} />

                                                {/* Progress Bar */}
                                                <View style={[Styles.width328, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.center]}>
                                                    <FundAllocationCard data={goalData.graph_data?.allocation}
                                                        enableHorizontalMargin={true} />
                                                </View>

                                                {/* Fund allocations */}
                                                {
                                                    (Number(lumpsumAmount) != 0) &&
                                                    <View style={[Styles.paddingTop16]}>
                                                        <SectionTitle title={'Fund allocations'} 
                                                            style={[Styles.marginHorizontal0]}/>

                                                        {/* <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween,
                                                        Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite]}> */}
                                                            {/* <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack]}>
                                                                Fund allocations
                                                            </Text> */}
                                                            {/* <Switch active={selectAllocationId} // true or false
                                                                onChange={_handleChange} />
                                                             */}

                                                            <RadioGroup
                                                                data={ALLOCATION_OPTIONS}
                                                                // type={2}
                                                                // label={"Are you wish to put a lumpsum amount now?"}
                                                                // addMargin={true}
                                                                wrapperStyle={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginTopMinus2, Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite]}
                                                                selectedItem={selectAllocationId}
                                                                onSelectItem={_handleChange} 
                                                                />
                                                        {/* </View> */}
                                                    </View>
                                                }


                                                {/* fund allocation card */}

                                                <View style={[Styles.marginTop16]}>
                                                    <MFTable data={mfTableData}
                                                        type={1} />
                                                </View>


                                            </View>
                                        }
                                    </View>

                                    {/* handle calculation button */}
                                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.paddingTop36]}>
                                        <PrimaryButton label={(riskProfile == null) ? 'Save' : 'Continue'}
                                            loading={apiLoading}
                                            onPress={_handleInvestNow} />
                                    </View>
                                </Fragment>

                        }
                    </Fragment>
                </ScrollView>

                {/* toast view */}
                <ToastView />

            </KeyboardAvoidingView>


        </SafeAreaView>
    )
}