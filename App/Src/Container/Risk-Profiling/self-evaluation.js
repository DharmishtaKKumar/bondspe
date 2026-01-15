
/*
 * File : self-evaluation.js
 * Description : Rate the customer risk score by customer themselves
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
import { View, KeyboardAvoidingView, ScrollView, ActivityIndicator, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

// manual import
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { KYCStepProgressCard, RateCard } from "../../Components/Cards";
import { SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { compose } from "redux";
import { IFSHIndicator } from "../../Components/Activity-Indicator";

export default function SelfEvaluation(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(false);
    const [questionData, setQuestionData] = useState(props.route.params?.data);
    const [quizProgress, setQuizProgress] = useState(Store.getState().Reducer.QUIZ_DATA);
    const [selectedRate, setSelectedRate] = useState('');
    const [defaultRange, setDefaultRange] = useState('');


    useEffect(() => {
        setPageLoadingStatus(true);
        _setDefaultData();
    }, [props.route.params.data]);

    // Handle - outstanding loans status
    const _handleSelectScore = (item) => {
        let data = {
            question_id: questionData[0].question_id,
            answer_id: item.answer_id,
            answer: item.answer
        }
        setQuizProgress(data);
        setSelectedRate(data);
        console.log('Selkected datd :: ',data)
    };

    function _setDefaultData(params) {
        let data = props.route.params.data;
        let risk_score_questionnaire_index = data.findIndex((item, index) => item.order == 3);
        if (risk_score_questionnaire_index != -1) {
            let selected_category = data[risk_score_questionnaire_index];
            
            let default_answer = {};
            let quiz_id =  selected_category.questions[0].question_id;

            selected_category.questions[0].answers.map((item) => {
                if (item.is_answer == true) {
                    default_answer = {
                        question_id: quiz_id,
                        answer_id: item.answer_id,
                        answer: item.answer
                    };
                }
                if (default_answer === {}) {
                    default_answer = {
                        question_id: quiz_id,
                        answer_id: item.answers[0]?.answer_id,
                        answer: item.answers[0]?.answer
                    };
                }
            });

            setSelectedRate(default_answer);
            setQuizProgress(default_answer);
            
            setQuestionData(selected_category.questions);
            setDefaultRange(selected_category.questions[0]?.answers[0].answer_id);
            setPageLoadingStatus(false);
        }
    };

    // API  - Update: User Response for Quiz questions
    async function _handleContinue() {
        setApiLoading(true);
        let get = false;
        let api = 'quiz/save-answer';
        let params = {
            answers: [quizProgress]
        };
        console.log('params :: ',params)
        try {
            let response = await Service(get, api, params);

            if (response.status_code == 200) {
                let risk_data = response.data;
                Store.dispatch({ type: 'RISK_PROFILLING', payload: quizProgress }); // update redux

                setTimeout(() => {
                    navigation.navigate('riskScore', { data: risk_data }); // navigate to next screen after 300 MS
                    setApiLoading(false);
                }, 300);
            } else {
                // response fail with 400, 401, etc
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            };
        } catch (error) {
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Risk profiling"}
                containerStyle={[Styles.backgroundColorMilkWhite]} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {
                    (pageLoading) ?     // fullscreen loader
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            {/* <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} /> */}
                            <IFSHIndicator />
                        </View>
                        :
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
                            <SectionTitle style={[Styles.marginTop16, Styles.marginBottom8]}
                                title={'Personal risk view'} />

                            {/* rating card */}
                            <RateCard label={questionData[0]?.question}
                                data={questionData[0]?.answers}
                                enableHorizontalMargin={true}
                                defaultValue={defaultRange}
                                selected={selectedRate}
                                onSelectScore={_handleSelectScore} />

                        </ScrollView>
                }
            </KeyboardAvoidingView>

            {/* save button */}
            <View style={[Styles.marginBottom24, Styles.marginHorizontal16]}>
                <PrimaryButton label={"Evaluate now"}
                    loading={apiLoading}
                    isDisabled={false}
                    onPress={_handleContinue} />
            </View>

        </SafeAreaView>
    )
}