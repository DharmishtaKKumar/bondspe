
/*
 * File : self-evaluation.js
 * Description : Rate the customer risk score by customer themselves
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useRef, useEffect } from "react";
import { View, Text, SafeAreaView, KeyboardAvoidingView, ScrollView, Platform, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";

//useState variables
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { FundAllocationCard } from "../../Components/Cards";
import { RiskometerChart } from "../../Components/Chart";
import { SectionTitle } from "../../Components/FormElement";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";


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

const DEMO_DATA = [

]

export default function RiskScore(props) {

    // navigation declaration
    const navigation = useNavigation();

    const [data, setData] = useState(props.route.params?.data);
    const [riskScoreValue, setRiskScoreValue] = useState(props.route.params?.data.risk_score != undefined ? _convertToPercentage(props.route.params?.data.risk_score?.score) : '0');
    const [allocation, setAllocation] = useState('');

    useEffect(() => {
        setData(props.route.params?.data);
        // console.log('props.route.params?.data====', JSON.stringify(data));
    }, [props.route.params?.data]);

    useEffect(() => {
        setRiskScoreValue();
    }, [props.route.params?.data.risk_score?.score]);

    useEffect(() => {
        setAllocation(data.graph_data);
        console.log('dbcdsjcndjcd', allocation);
    }, [data.graph_data]);


    // Handle - on click ExploreFund
    const _handleExploreFund = () => {
        navigation.navigate('explorefund');
    };

    // Handle - on click ExploreGoals
    const _handleExploreGoals = () => {
        navigation.navigate('lifegoals');
    };

    function _convertToPercentage(val) {
        let percent_value = (val);
        return percent_value;
    };


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Risk profiling"}
                containerStyle={[Styles.backgroundColorMilkWhite]} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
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
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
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
                                        {props.route.params?.data.risk_score.score_text}
                                        {/* {data?.risk_score.score} */}
                                        {/* You are high-risk, high-return investor */}
                                    </Text>
                                </View>
                            }

                        </View>
                    </View>


                    {/* title */}
                    <SectionTitle style={[Styles.marginTop24, Styles.marginBottom4]}
                        title={'Allocations based on your risk score'} />

                    {/* Progress Bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom32]}>
                        <View style={[Styles.width328, Styles.marginTop12, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.center]}>
                            {/* <FundAllocationCard data={allocation}
                                type={3}
                                enableHorizontalMargin={true} /> */}

                        </View>
                    </View>

                </ScrollView>

                {/* explore buttons */}
                <View style={[Styles.row, Styles.paddingBottom24, Styles.paddingHorizontal16]}>
                    <View style={[Styles.flexOne, Styles.paddingRight8]}>
                        <SecondaryButton label={'Explore funds'}
                            isDisabled={false}
                            onPress={() => _handleExploreFund()} />
                    </View>

                    <View style={[Styles.flexOne]}>
                        <PrimaryButton label={'Explore goals'}
                            isDisabled={false}
                            onPress={() => _handleExploreGoals()} />
                    </View>
                </View>
            </KeyboardAvoidingView>

        </SafeAreaView>
    )
}