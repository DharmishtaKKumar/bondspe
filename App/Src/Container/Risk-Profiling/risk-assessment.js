
/*
 * File : risk-assessment.js
 * Description : Risk profiling of the individual
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useRef } from "react";
import { View, Text, SafeAreaView, KeyboardAvoidingView, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { KYCStepProgressCard } from "../../Components/Cards";
import { RadioGroup, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { ToastView } from "../../Components/Toast";

// radio button data
const RISK_RADIO_DATA = [
    {
        id: 1,
        label: 'Loss'
    },
    {
        id: 2,
        label: 'Opportunity'
    }
]

const STOCK_DROPPING_RADIO_DATA = [
    {
        id: 1,
        label: 'Buy more'
    },
    {
        id: 2,
        label: 'Sell everything'
    },
    {
        id: 3,
        label: 'Wait and watch'
    },
]


export default function RiskAssessment(props) {

    // navigation declaration
    const navigation = useNavigation();

    const [quizData, setQuizData] = useState(props.route.params?.data);

    const [selectedRiskStatus, setSelectedRiskStatus] = useState(quizData[1].questions[0].answers[1].answer_id);
    const [onDropOfStock, setOnDropOfStock] = useState(quizData[1].questions[1].answers[1].answer_id);
    // const [dropOfStock, setDropOfStock] = useState(STOCK_DROPPING_RADIO_DATA[1].id);


console.log("NEW !!!!!!!", JSON.stringify(quizData[1]));
    // Handle - Risk status
    const _handleSelectRiskStatus = (item, q_id) => {
        // console.log('Risk Status ||', item);
        setSelectedRiskStatus(item);
    };

    // Handle - outstanding loans status
    const _handleSelectOnDropOfStock = (item) => {
        // console.log('stocks dropping ||', item);
        setOnDropOfStock(item);
    };

    // Handle - outstanding loans status
    const _handleSelectDropOfStock = (item) => {
        // console.log('drop of stocks ||', item);
        setDropOfStock(item);
    };

    // Handle - on continue
    const _handleContinue = () => {
        // console.log('save and continue ==>', `{
        //     Risk Status : ${selectedRiskStatus},
        //     on Drop Of Stock : ${onDropOfStock},
        //     drop Of Stock : ${dropOfStock},
        // }`);
        navigation.navigate('selfEvaluation');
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
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* step progress card */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop12]}>
                        <KYCStepProgressCard totalStep={3}
                            currentStep={2} />
                    </View>

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop16, Styles.marginBottom8]}
                        title={quizData[1].name} />

                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorLightBlack]}>
                            3 questions that can help you know your risk appetite and demographic score
                        </Text>
                    </View>

                        {/* Risk status */}
                        <RadioGroup label={quizData[1].questions[0].question}
                            numColumns={2}
                            data={quizData[1].questions[0].answers}
                            type={quizData[1].questions[0].question_id}
                            itemLabel={'answer'}
                            itemid={'answer_id'}
                            hasPrefix={true}
                            prefixValue={'1. '}
                            selectedItem={selectedRiskStatus}
                            itemStyle={[Styles.marginTop8, Styles.marginBottom8]}
                            textStyle={[Styles.interMedium]}
                            onSelectItem={_handleSelectRiskStatus} />

                        {/* on stock going down consistently */}
                        <RadioGroup hasPrefix={true}
                            prefixValue={'2. '}
                            label={quizData[1].questions[1].question}
                            data={quizData[1].questions[1].answers}
                            type={quizData[1].questions[1].question_id}
                            itemLabel={'answer'}
                            itemid={'answer_id'}
                            numColumns={2}
                            selectedItem={onDropOfStock}
                            itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                            textStyle={[Styles.interMedium]}
                            onSelectItem={_handleSelectOnDropOfStock} />

                        {/* on stock going down consistently */}
                        {/* <RadioGroup hasPrefix={true}
                            prefixValue={'3. '}
                            label={'Consider your stock investment going down consistently for three weeks time? What will you do?'}
                            data={STOCK_DROPPING_RADIO_DATA}
                            numColumns={2}
                            selectedItem={dropOfStock}
                            itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                            textStyle={[Styles.interMedium]}
                            onSelectItem={_handleSelectDropOfStock} /> */}

                </ScrollView>
                    {/* save button */}
                    <View style={[Styles.marginBottom24, Styles.marginHorizontal16, Styles.marginTop32]}>
                        <PrimaryButton label={"Save & continue"}
                            loading={false}
                            isDisabled={false}
                            onPress={_handleContinue} />
                    </View>
            </KeyboardAvoidingView>

            {/* toast view */}
            <ToastView />
        </SafeAreaView>
    )
}