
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
import { KYCStepProgressCard, RateCard } from "../../Components/Cards";
import { RadioGroup, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";

export default function SelfEvaluation() {

    // navigation declaration
    const navigation = useNavigation();

    const [selectedRate, setSelectedRate] = useState(4);

    // Handle - outstanding loans status
    const _handleSelectScrore = (item) => {
        setSelectedRate(item);
    };

    // Handle - on continue
    const _handleContinue = () => {
        console.log('Evaluate ==>', `selectedRate : ${selectedRate}`);
        navigation.navigate('riskScore');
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
                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom64]}
                    showsVerticalScrollIndicator={false}>
                    
                    {/* step progress card */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop12]}>
                        <KYCStepProgressCard totalStep={3}
                            currentStep={3} />
                    </View>

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop4, Styles.marginBottom8]}
                        title={'Personal risk view.'} />

                    <RateCard label={'On a scale of 1-10, how would you describe your risk tolerance?'} 
                        enableHorizontalMargin={true}
                        selected={selectedRate}
                        onSelectScore={_handleSelectScrore}/>

                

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