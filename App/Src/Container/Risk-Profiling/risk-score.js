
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
]

export default function RiskScore() {

    // navigation declaration
    const navigation = useNavigation();

    // Handle - outstanding loans status
    // const _handleSelectScrore = (item) => {
    //     setSelectedRate(item);
    // };

    // Handle - on continue
    const _handleContinue = () => {
        // console.log('Evaluate ==>', `selectedRate : ${selectedRate}`);
        // navigation.navigate('riskScore');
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
                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom64]}
                    showsVerticalScrollIndicator={false}>

                    {/* custom header */}
                    <CustomHeader type={1}
                        label={"Risk profiling"} />
                    

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop24, Styles.marginBottom4]}
                        title={'Recommended risk'} />
                    
                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        </Text>

                        <View style={[Styles.width328, Styles.height164, Styles.marginTop16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.center, Styles.borderWidth1]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey]}>
                                {'Gauge Chart'}
                            </Text>
                        </View>
                    </View>


                    {/* title */}
                    <SectionTitle style={[Styles.marginTop24, Styles.marginBottom4]}
                        title={'Allocations based on your risk score'} />
                    
                    <View style={[Styles.paddingHorizontal16]}>
                        <View style={[Styles.width328, Styles.height164, Styles.marginTop16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.center]}>
                            <ProgressBarCard data={DEMO_DATA} />
                        </View>
                    </View>

                    {/* save button */}
                    <View style={[ Styles.fullWidth, Styles.position, Styles.bottom0]}>
                        <View style={[Styles.marginBottom24, Styles.marginHorizontal16, Styles.marginTop48,]}>
                            <PrimaryButton label={"Evaluate now"}
                                loading={false}
                                isDisabled={false}
                                onPress={_handleContinue} />
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}