
/*
 * File : self-evaluation.js
 * Description : Rate the customer risk score by customer themselves
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useEffect, useRef } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, ActivityIndicator, Platform } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

// manual import
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { KYCStepProgressCard, RateCard } from "../../Components/Cards";
import { RadioGroup, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";

export default function SelfEvaluation(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(false);
    const [questionData, setQuestionData] = useState(props.route.params?.data);
    const [quizProgress, setQuizProgress] = useState(Store.getState().Reducer.QUIZ_DATA);
    const [selectedRate, setSelectedRate] = useState('');


    useEffect(() => {
        setPageLoadingStatus(true);
        _setDefaultData();
    }, [props.route.params.data]);

    // Handle - outstanding loans status
    const _handleSelectScore = (item) => {
        let full_list = [...questionData];
        let data = {
            question_id: questionData[0].question_id,
            answer_id: item.answer_id,
            answer: item.answer
        }
        // console.log('question_id', typeof(questionData), JSON.stringify(questionData[0].));

        // let index = full_list.findIndex(item => item?.question_id === data.question_id);
        // if (index !== -1) {
        //     full_list[index] = data; 
        // } else {
        //     full_list.push(data);
        // }

        setQuizProgress(data);
        setSelectedRate(data);

    };

    function _setDefaultData(params) {
        let data = props.route.params.data;
        // console.log('data :: ', JSON.stringify(data))
        let selected_category = {};
        let risk_score_questionnaire_index = data.findIndex((item, index) => item.order == 3);

        if (risk_score_questionnaire_index != -1) {
            let selected_category = data[risk_score_questionnaire_index];
            setQuestionData(selected_category.questions);
            setSelectedRate(selected_category.questions[0]?.answers[0].answer_id);
            setQuizProgress({});
        }
        // const category_3 = selected_category.questions.map((item, index) => {
        let default_answer = null;

        // loop to get selected answer for the item
        // for (const answer of item.answers) {
        //     if (answer.is_answer) {
        //         console.log('answers>>>>', answer);
        //         defaultAnswer = {
        //             question_id: item.question_id,
        //             answer_id: answer.answer_id,
        //             answer: answer.answer
        //         };
        //         break; // Stop iterating once the default answer is found
        //     }
        // }

        // update default-selected values to state variable
        // if (defaultAnswer != null) {
        //     if (item.question_id == 9) {    // set default value for 'annual_income_amount'
        //         console.log('selected rate', selectedRate);
        //         setSelectedRate(defaultAnswer.answer_id);
        //     }
        // } else {
        //     if (item.question_id == 9) {    // set default value for 'annual_income_amount'
        //         console.log('selected rate', selectedRate);
        //         setSelectedRate(data[1].questions['0'].answers[3].answer_id);
        //         defaultAnswer = {
        //             question_id: item.question_id,
        //             answer_id: data[1].questions['0'].answers[3].answer_id,
        //             answer: data[1].questions['0'].answers[3].answer
        //         };
        //     }
        // }

        // return defaultAnswer;
        // });



        setTimeout(() => {
            setPageLoadingStatus(false);
        }, 300);
    };

    // API  - Update: User Response for Quiz questions
    async function _handleContinue() {
        setApiLoading(true);
        let get = false;
        let api = 'quiz/save-answer';
        let params = {
            answers: [quizProgress]
        };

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

                {
                    (pageLoading) ?     // fullscreen loader
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} />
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
                                // data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
                                enableHorizontalMargin={true}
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