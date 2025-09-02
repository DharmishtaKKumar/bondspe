/*
 * File : self-evaluation.js
 * Description : Rate the customer risk score by customer themselves
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native
 * Version : v1.1
*/

import React, { useState, useRef, useEffect } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, Platform, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from 'react-redux';
import { useNavigation, StackActions } from "@react-navigation/native";

//useState variables
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { FundAllocationCard } from "../../Components/Cards";
import { RiskometerChart } from "../../Components/Chart";
import { SectionTitle } from "../../Components/FormElement";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { FirstInvestmentModal } from "../../Components/Modal";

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

export default function RiskScore(props) {

    //useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // navigation declaration
    const navigation = useNavigation();

    //useState variable
    const [data, setData] = useState(props.route.params?.data);
    const [riskScoreValue, setRiskScoreValue] = useState(props.route.params?.data.risk_score != undefined ? _convertToPercentage(props.route.params?.data.risk_score?.score) : '0');
    const [investModal, setInvestModal] = useState(false);

    useEffect(() => {
        setData(props.route.params?.data);
    }, [props.route.params?.data]);

    useEffect(() => {
        setRiskScoreValue();
    }, [props.route.params?.data.risk_score?.score]);


    // Handle - on click ExploreFund
    const _handleExploreFund = () => {
        navigation.dispatch(StackActions.popToTop());
        navigation.navigate('explorefund');
    };

    // Handle - on click first invest
    const _handleFirstInvest = () => {
        setInvestModal(true);
    };

    //handle life goals
    const _handleExploreGoals = () => {
        navigation.navigate('lifegoals');
    }

    function _convertToPercentage(val) {
        let percent_value = (val);
        return percent_value;
    };

    function _handleOncloseFirstInvest() {
        setInvestModal(false);
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            edges= {['top', 'bottom']}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Risk profiling"}
                containerStyle={[Styles.backgroundColorMilkWhite]} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    showsVerticalScrollIndicator={false}>

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop4, Styles.marginBottom4]}
                        title={'Recommended risk'} />

                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                            Risk profilers assess your need, capability, and willingness to take risks based on your financial goals and the potential for higher returns
                        </Text>

                        {/* guage chart */}
                        <View style={[Styles.width328, Styles.height164, Styles.marginTop16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.padding24, Styles.center]}>
                            <RiskometerChart data={GUAGE_CHART_DATA}
                                containerStyle={[Styles.width180, Styles.height90, Styles.marginBottom16, { overflow: 'visible' }]}
                                value={props.route.params?.data.risk_score?.score} />
                            {
                                // (data?.risk_score?.score_text != undefined) &&
                                <View style={[Styles.paddingTop8]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight21, Styles.colorBlack]}>
                                        {(props.route.params?.data.risk_score.score_text != null) && props.route.params?.data.risk_score.score_text}
                                    </Text>
                                </View>
                            }

                        </View>
                    </View>

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop24, Styles.marginBottom4]}
                        title={'Allocations based on your risk score'} />

                    {/* Progress Bar */}
                    <View style={[Styles.width328, Styles.marginBottom32, Styles.marginHorizontal16]}>
                        <View style={[Styles.marginTop12, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                            <FundAllocationCard chart={data.graph_data?.allocation}
                                type={1}
                                enableHorizontalMargin={true} />

                        </View>
                    </View>
                </ScrollView>

                {/* explore buttons */}
                {
                    (SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED') ?
                        <View style={[Styles.paddingTop12, Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.row]}>

                            <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                <PrimaryButton label={'Explore goals'}
                                    isDisabled={false}
                                    onPress={() => _handleExploreGoals()} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <SecondaryButton label={'Explore funds'}
                                    isDisabled={false}
                                    onPress={() => _handleExploreFund()} />
                            </View>
                        </View>
                        :

                        < View style={[Styles.paddingTop12, Styles.paddingHorizontal16]}>
                            <View style={[Styles.paddingBottom16]}>
                                <PrimaryButton label={'Let’s start your first investment'}
                                    isDisabled={false}
                                    onPress={() => _handleFirstInvest()} />
                            </View>
                            <View style={[Styles.paddingBottom38]}>
                                <SecondaryButton label={'Skip and explore funds'}
                                    isDisabled={false}
                                    onPress={() => _handleExploreFund()} />
                            </View>
                        </View>
                }


                {
                    (investModal) &&
                    <FirstInvestmentModal show={investModal}
                        basketData={data}
                        onClose={_handleOncloseFirstInvest} />

                }
            </KeyboardAvoidingView>

        </SafeAreaView >
    )
}