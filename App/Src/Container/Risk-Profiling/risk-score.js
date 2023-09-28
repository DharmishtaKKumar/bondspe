
/*
 * File : self-evaluation.js
 * Description : Rate the customer risk score by customer themselves
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useRef } from "react";
import { View, Text, SafeAreaView, KeyboardAvoidingView, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../../Navigator/Tab";
import { Statusbar } from "../../Components/Banner";
import { KYCStepProgressCard, RateCard, ProgressBarCard } from "../../Components/Cards";
import { RiskometerChart } from "../../Components/Chart";
import { RadioGroup, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";

const DEMO_DATA = [
    {
        id: 1,
        label: 'Large cap',
        allocation: '45%',
        colour: '#1C359F'
    },
    {
        id: 2,
        label: 'Mid cap',
        allocation: '25%',
        colour: '#8B9EEB'
    },
    {
        id: 3,
        label: 'Small cap',
        allocation: '30%',
        colour: '#C5CEF5'
    }
];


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

export default function RiskScore() {

    // navigation declaration
    const navigation = useNavigation();

    const [riskScoreValue, setRiskScoreValue] = useState(73);

    // Handle - on click ExploreFund
    const _handleExploreFund = () => {
        console.log('ExploreFund ==BUTTON==');
    };

     // Handle - on click ExploreGoals
     const _handleExploreGoals = () => {
        console.log('ExploreGoals ==BUTTON==');
    };


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    showsVerticalScrollIndicator={false}>

                    {/* custom header */}
                    <CustomHeader type={1}
                        label={"Risk profiling"} />
                    

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop24, Styles.marginBottom4]}
                        title={'Recommended risk'} />
                    
                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</Text>

                        {/* guage chart */}
                        <View style={[Styles.width328, Styles.height164, Styles.marginTop16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.padding24, Styles.center]}>
                            <RiskometerChart data={GUAGE_CHART_DATA}
                                containerStyle={[Styles.width180, Styles.height90, Styles.marginBottom16, {overflow: 'visible'}]}
                                value={riskScoreValue} />

                            <View style={[Styles.paddingTop8]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight21, Styles.colorBlack]}>
                                    You are high-risk, high-return investor
                                </Text>
                            </View>
                        </View>
                    </View>


                    {/* title */}
                    <SectionTitle style={[Styles.marginTop24, Styles.marginBottom4]} 
                        title={'Allocations based on your risk score'} />

                    {/* Progress Bar */}
                    <View style={[Styles.paddingHorizontal16]}>
                        <View style={[Styles.width328, Styles.marginTop12, Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.center]}>
                            <ProgressBarCard data={DEMO_DATA} 
                                enableHorizontalMargin={true}/>
                        </View>
                    </View>

                    {/* explore buttons */}
                    <View style={[ Styles.fullWidth, Styles.position, Styles.bottom0]}>
                        <View style={[Styles.marginBottom24, Styles.row, Styles.marginHorizontal16, Styles.marginTop48,]}>
                            <View style={[Styles.flexOne, Styles.marginRight4]}>
                                <PrimaryButton label={'Explore funds'}
                                    type={2}
                                    isDisabled={false}
                                    onPress={() => _handleExploreFund()} />
                            </View>
                            <View style={[Styles.flexOne, Styles.marginLeft4]}>
                                <PrimaryButton label={'Explore goals'}
                                    type={1}
                                    isDisabled={false}
                                    onPress={() => _handleExploreGoals()} />
                            </View>
                        </View>
                    </View>
                    
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}