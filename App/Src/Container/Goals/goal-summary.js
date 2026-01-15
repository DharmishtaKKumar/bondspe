/* File : goal-summary.js
 * Description : goal-summary file
 * Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useRef, Fragment, useEffect } from "react";
import { View, Text, Image, KeyboardAvoidingView, TouchableOpacity, ScrollView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";
import { SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { _formatToRupees } from "../../../Helper";
import { FundAllocationCard } from "../../Components/Cards";
import { RiskometerChart } from "../../Components/Chart";
import { MFTable } from "../../Components/Table";
import { _getGoalDetail, _setGoal } from "../../../Helper/api";
import { EditGoalModal, KycStatusCheckModal, ManageEmailModal, UpdateNomineeModal } from "../../Components/Modal";

export default function GoalSummary(props) {

    // navigation variable
    const navigation = useNavigation();

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);
        // navigation declaration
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
    const [riskScoreValue, setRiskScoreValue] = useState('');
    const [riskScoreText, setRiskScoreText] = useState('');
    const [selectAllocationId, setSelectAllocationId] = useState(1);
    const [mfTableData, setMfTableData] = useState([]);
    const [editModal, setEditModal] = useState(false);
    const [minTenure, setMinTenure] = useState(props.route.params.min_tenure ? props.route.params.min_tenure : 1);
    const [maxTenure, setMaxTenure] = useState(props.route.params.max_tenure ? props.route.params.max_tenure : 25);
    const [accountModal, setAccountModal] = useState(false);
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);

    // console.log('selectAllocationId ===>', JSON.stringify(goalData));
    // initial get goal data
    useEffect(() => {
        setPageLoading(true);
        _getGoalInfo(props.route.params.goal_id);
    }, []);

    // handle mftable amount according to allocation percentage
    useEffect(() => {
        // let data = goalData.suggestion?.data[0].data;
        let total_amount = (sipAmount > 0) ? sipAmount : lumpsumAmount;

        let fundData = goalData.suggestion?.data.flatMap(group => group.data.map(item => ({
            ...item,
            title: group.title,
            total_allocation: group.total_allocation,
            amount: (group.total_allocation * (total_amount/100)).toFixed(2),

        })));
        setMfTableData(fundData);

        // if (data?.length > 0) {
        //     for (let i = 0; i < data.length; i++) {
        //         let total_amount = (selectAllocationId === 1 || selectAllocationId === 2 && lumpsumAmount == 0) ? sipAmount : lumpsumAmount;
        //         let amount = (total_amount / 100) * data[i].allocation;
        //         amount = amount.toFixed(2);
        //         let new_data = { ...data[i], amount: amount };
        //         setMfTableData([new_data]);
        //     }
        // }
    }, [goalData, sipAmount, lumpsumAmount]);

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
        if (!PROFILE?.nominee_updated) {
            setShowUpdateNomineeModal(true);
            return false;
        }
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
        return true;
    }

    const UpdateGoalModal = (sipAmt, lumpsumAmt, tenure) => {
        setSipAmount(sipAmt);
        setTenure(tenure);
        setLumpsumAmount(lumpsumAmt);
        setEditModal(false);
    }

    //handling account modal primary button
    const _handleAccountButton = (type) => {
        if (type == 1) {
            setAccountModal(false);
        } else if (type == 2) {
            setAccountModal(false);
            if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'LOGGED_IN' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'AUTH_CONFIGURED') {
                navigation.navigate('verifypan');

            } else if (SIGNUP_PROGRESS_DATA.kyc_data.is_email_verified == false) {
                navigation.navigate('kycSummary', { status: SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant });

            } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_REJECTED') {
                navigation.navigate('kycSummary', { status: SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant });
            } else {
                navigation.navigate('personalDetails', { status: SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant });
            }

        }
    }

    //handle account modal close
    const _handleCloseAccountModal = () => {
        setAccountModal(false);
    }

    const  _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }

    // API - get goal detail
    async function _getGoalInfo(goalId) {
        try {
            let response = await _getGoalDetail(goalId);
            if (response.status_code == 200) {
                let data = response.data;
                setGoalData(data);
                setRiskProfile(data.risk_score);
                setSipAmount(data.calculated_sip);
                setLumpsumAmount(data.lumpsum);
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
                if (riskProfile == null) {
                    Toast.show({ type: 'failure', text1: "Goal details saved. Please configure risk profile to invest." });
                } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED') {
                    navigation.navigate('investmentSummary', { goal_id: goalId, type: 'Goal' });

                } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_ESIGN_REQUIRED') {
                    Toast.show({ type: 'failure', text1: "Complete E-Sign to submit your KYC request" });
                    navigation.navigate('home');

                } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_SUBMITTED') {
                    Toast.show({ type: 'success', text1: "Your KYC request is under verification. You can invest once it is approved" });
                    navigation.navigate('home');

                } else {
                    setAccountModal(true);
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
            edges= {CONSTANTS.edges}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1} />

            {
                (pageLoading) ?
                    <Fragment>
                        {/* <ActivityIndicators /> */}
                        <IFSHIndicator />
                    </Fragment>
                    :
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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

                                        <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                            <Image source={{ uri: goalData.icon }}
                                                resizeMode="contain"
                                                style={[Styles.heightWidth32]} />
                                        </View>

                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                            Life goal: {goalData.name}
                                        </Text>
                                    </View>

                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginTop16]}>
                                        Recommended SIP amount
                                    </Text>

                                    <Text style={[Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.marginTop4, Styles.poppinsRegular]}>
                                        Based on the cost, tenure, inflation, and lumpsum amount, you must invest subsequent monthly SIP amounts to achieve your smart goal.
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
                                                style={[Styles.column, Styles.paddingTop12]}
                                                onPress={() => _handleEdit()}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                                                    Change
                                                </Text>
                                                <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                            </TouchableOpacity>
                                        </View>
                                    </View>

                                    <View style={[Styles.paddingTop16, Styles.row, Styles.spaceBetween]}>
                                        <View>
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
                                        <View style={[Styles.paddingTop2]}>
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
                                            *Based on what you have selected from step 1. Click on “change” to update it if you wish to change the goal amount.
                                        </Text>
                                    </View>
                                </View>

                                {/* check now profile rise */}

                                {(riskProfile == null) &&
                                    <View style={[Styles.backgroundColorLavenderBlush, Styles.borderRadius16, Styles.marginTop28]}>
                                        <View style={[Styles.row, Styles.spaceBetween,]}>
                                            <View style={[Styles.marginTop16, Styles.marginLeft16]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight19, Styles.colorBlack]}>
                                                    What's your risk profile?
                                                </Text>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLightBlack,
                                                Styles.marginTop4, Styles.width193]}>
                                                    Import and export your external portfolio in just 5 minutes.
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
                                        <View style={[Styles.width328, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                            <FundAllocationCard chart={goalData.graph_data?.allocation}
                                                type={1}
                                                enableHorizontalMargin={true} />

                                        </View>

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
                    tenure={tenure}
                    minTenure={minTenure}
                    maxTenure={maxTenure}
                    lumpsumAmt={lumpsumAmount}
                    onUpdate={UpdateGoalModal}
                    onClose={_onCloseModal} />
            }

            {
                (accountModal == true) &&
                <KycStatusCheckModal show={accountModal}
                    kycStatus={SIGNUP_PROGRESS_DATA.kyc_data.status}
                    onPressButton={_handleAccountButton}
                    onClose={() => _handleCloseAccountModal()} />
            }

            {
                (showUpdateNomineeModal) &&
                <UpdateNomineeModal show= {showUpdateNomineeModal}
                    handleClose= {_handleUpdateNominee}/>
            }

        </SafeAreaView>
    )
}