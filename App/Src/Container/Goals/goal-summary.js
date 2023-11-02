

/* File : goal-summary.js
 * Description : goal-summary file
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useState, useRef, Fragment } from "react";
import { View, Text, Image, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { AmountTextInput, CustomerSlider, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { _formatToRupees } from "../../../Helper/converter";
import { FundAllocationCard } from "../../Components/Cards";
import { RiskometerChart } from "../../Components/Chart";
import { MFTable } from "../../Components/Table";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";

// demo data
const DEMO_DATA = [
    {
        id: 1,
        label: 'Large cap',
        allocation: '45',
        colour: '#1C359F'
    },
    {
        id: 2,
        label: 'Mid cap',
        allocation: '25',
        colour: '#8B9EEB'
    },
    {
        id: 3,
        label: 'Small cap',
        allocation: '30',
        colour: '#C5CEF5'
    }
];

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


// fund allocation data
const FUND_ALLOCATION_DATA = [
    {
        id: 1,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40',
        amount: '40000'
    },
    {
        id: 2,
        fundName: 'Union Flex Cap Fund Direct Growth',
        allocation: '25',
        amount: '25000'
    },
    {
        id: 3,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '15',
        amount: '15000'
    },
    {
        id: 4,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40',
        amount: '40000'
    },
    {
        id: 5,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40',
        amount: '40000'
    },
]

export default function GoalSummary(props) {

    // useRef variables 
    const sipAmountRef = useRef();
    const lumpsumAmountRef = useRef();

    // navigation variable

    const navigation = useNavigation();


    // useState variables
    const [goalData, setGoalData] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [data, setData] = useState(props.route.params.data[0]);
    const [goalId, setGoalId] = useState(props.route.params.data[0].goalId);
    const [targetValue, setTargetValue] = useState(props.route.params.data[0].sipAmount);
    const [riskProfile, setRiskProfile] = useState(false);
    const [lumpsumAmount, setLumpsumAmount] = useState(props.route.params.data[0].lumpsumAmount);
    const [tenure, setTenure] = useState(props.route.params.data[0].tenure);
    const [inflation, setInflation] = useState(props.route.params.data[0].inflation);
    const [focusId, setFocusId] = useState('');
    const [sipAmount, setSipAmount] = useState();
    const [sipAmountError, setSipAmountError] = useState('');
    const [lumpsumAmountError, setLumpsumAmountError] = useState('');
    const [riskScoreValue, setRiskScoreValue] = useState(73);


    useState(() => {
        setApiLoading(true);
        _calculateSip();
    }, []);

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


    // handle amount selection
    function _handleAmount(amount) {
        setLumpsumAmount(amount);
    }

    // handle calculation
    function _handleInvestNow() {
        navigation.navigate('investmentSummary', {
            type: 'Goal',
            goal_id: goalId,
            lumpsum: parseInt(lumpsumAmount) || 0,
            sip: parseInt(sipAmount) || 0,
        });
    }

    // handle profile risk 
    function _handleProfileRisk() {
        console.log('handle profile risk');
    }

    // handle fund detail
    function _handleFundDetail(data) {
        navigation.navigate('fundDetail', { data: data, status: true });
    }

    // API - Get calculate sip
    async function _calculateSip() {
        let get = false;
        let api = 'goal/calculate-sip';
        let params = {
            goal_type_id: goalId,
            target_value: targetValue,
            tenure: tenure,
            is_inflation_enabled: inflation === 1,
            lumpsum: lumpsumAmount,
        };


        try {
            let response = await Service(get, api, params);

            console.log('goal calculate sip ::=>', response.data);
            if (response.status_code == 200) {
                setGoalData(response.data);
                setRiskProfile((response.data.risk_score == null) ? true : false);
                setSipAmount(response.data.sip);
                setTenure(response.data.tenure);
                setLumpsumAmount(response.data.lumpsum);
                setApiLoading(false);
            } else {
                setApiLoading(false);
                Toast.show({ type: 'failure', text1: response.message });
            }

        } catch (error) {
            console.log('err', error);
            Toast.show({ type: 'failure', text1: error });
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
                            (apiLoading) ?
                                <Fragment>
                                    <ActivityIndicators />
                                </Fragment>
                                :
                                <Fragment>


                                    <View style={[Styles.paddingHorizontal16]}>
                                        {/* home goal card */}
                                        <View style={[Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop4]}>
                                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                <Image source={require('../../../Assets/images/home_goal.png')}
                                                    resizeMode="contain"
                                                    style={[Styles.heightWidth44]} />

                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                                    Life goal: {data.goalName}
                                                </Text>
                                            </View>

                                            {(riskProfile) &&
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginTop16]}>
                                                    Recommended SIP amount
                                                </Text>
                                            }
                                            <Text style={[Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, (riskProfile) ? [Styles.marginTop4, Styles.poppinsRegular] : [Styles.poppinsMedium, Styles.marginTop8]]}>
                                                Lorem Ipsum is simply dummy text of the
                                                suggest a monthly SIP amount,
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize24, Styles.colorBlue, Styles.marginTop8, Styles.lineHeight28]}>
                                                ₹ {''}
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize24, Styles.lineHeight28,]}>{_formatToRupees(sipAmount)}</Text>
                                                {(riskProfile) &&
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.colorLiteLightGrey]}>
                                                        /per month
                                                    </Text>}

                                            </Text>
                                        </View>

                                        {/* check now profile rise */}

                                        {(!riskProfile) &&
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
                                                            style={[Styles.height30, Styles.width99, Styles.borderRadius16, Styles.backgroundColorBlue,
                                                            Styles.center, Styles.marginTop24, Styles.marginBottom16]}>
                                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorWhite]}>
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
                                        {(riskProfile) &&
                                            <View>

                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18,
                                                Styles.colorBlack, Styles.marginBottom16, {backgroundColor : 'red'}]}>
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
                                                <SectionTitle style={[Styles.marginTop16]}
                                                    title={'Allocations based on your risk score'} />

                                                {/* Progress Bar */}
                                                <View style={[Styles.width328, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.center]}>
                                                    <FundAllocationCard data={DEMO_DATA}
                                                        enableHorizontalMargin={true} />
                                                </View>


                                                {/* fund allocation card */}

                                                <View style={[Styles.marginTop16]}>
                                                    <MFTable data={FUND_ALLOCATION_DATA}
                                                        type={1} />
                                                </View>


                                            </View>
                                        }
                                    </View>

                                    {/* handle calculation button */}
                                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.paddingTop36]}>
                                        <PrimaryButton label={"Invest now"}
                                            loading={null}
                                            onPress={() => _handleInvestNow()} />
                                    </View>
                                </Fragment>

                        }
                    </Fragment>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}