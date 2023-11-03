
/*
 * File : self-evaluation.js
 * Description : Rate the customer risk score by customer themselves
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useEffect, useRef } from "react";
import { View, Text, SafeAreaView, KeyboardAvoidingView, ScrollView, ActivityIndicator } from "react-native";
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
import { ToastView } from "../../Components/Toast";

export default function SelfEvaluation(props) {

    // navigation declaration
    const navigation = useNavigation();

    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(false);
    const [questionData, setQuestionData] = useState(props.route.params?.data);
    const [quizProgress, setQuizProgress] = useState(Store.getState().Reducer.QUIZ_DATA);

    const [selectedRate, setSelectedRate] = useState(4);

    useEffect(()=> {
        setPageLoadingStatus(true);
        _setDefaultData();
    },[]);

    // Handle - outstanding loans status
    const _handleSelectScrore = (item) => {
        let full_list= [...quizProgress];
        let data= {
            question_id: 9,
            answer_id: item.answer_id,
            answer: item.answer
        }
        
        let index = full_list.findIndex(item => item.question_id === data.question_id);
        if (index !== -1) {
            full_list[index] = data;
        } else {
            full_list.push(data);
        }

        setQuizProgress(full_list);
        setSelectedRate(item.answer_id);
    };

    function _setDefaultData(params) {
        let data= props.route.params?.data;
        setQuestionData(data); 

        const category_3 = data[2].questions.map((item, index) => {
            let defaultAnswer = null;

            // loop to get selected answer for the item
            for (const answer of item.answers) {
                if (answer.is_answer) {
                    defaultAnswer = {
                        question_id: item.question_id,
                        answer_id: answer.answer_id,
                        answer: answer.answer
                    };
                    break; // Stop iterating once the default answer is found
                }
            }

            // update default-selected values to state variable
            if (defaultAnswer != null) {
                if (item.question_id == 9) {    // set default value for 'annual_income_amount'
                    setSelectedRate(defaultAnswer.answer_id);
                }
            } else {
                if (item.question_id == 9) {    // set default value for 'annual_income_amount'
                    setSelectedRate(data[2].questions['0'].answers[3].answer_id);
                    defaultAnswer = {
                        question_id: item.question_id,
                        answer_id: data[2].questions['0'].answers[3].answer_id,
                        answer: data[2].questions['0'].answers[3].answer
                    };
                }
            }

            return defaultAnswer;
        });

        setQuizProgress(category_3);

        setTimeout(() => {
            setPageLoadingStatus(false);
        }, 300);
    };

    // API  - Update: User Response for Quiz questions
    async function _handleContinue() {
        setApiLoading(true);
        let get= false;
        let api= 'quiz/save-answer';
        let params= {
            answers: quizProgress
        };

        try {
            let response= await Service(get, api, params);
            // console.log(" res || ==>> ", JSON.stringify(response));

            if (response.status_code == 200) {
                let risk_data= response.data;

                Store.dispatch({type: 'RISK_PROFILLING', payload: quizProgress}); // update redux
                
                setTimeout(() => {
                    navigation.navigate('riskScore', {data: risk_data}); // navigate to next screen after 300 MS
                    setApiLoading(false);
                }, 300);
            } else {
                // response fail with 400, 401, etc
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
                // console.log('failed !!!', response.message);
            };
        } catch (error) {
            console.log('error_in_'+api, {error});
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
                                title={questionData[2].name} />

                            <RateCard label={questionData[2].questions[0].question}
                                data={questionData[2].questions[0].answers}
                                enableHorizontalMargin={true}
                                selected={selectedRate}
                                onSelectScore={_handleSelectScrore} />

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

            {/* toast view */}
            <ToastView />
        </SafeAreaView>
    )
}