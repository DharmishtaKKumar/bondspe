
/*
 * File : risk-assessment.js
 * Description : Risk profiling of the individual
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, ScrollView, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

// manual import
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { KYCStepProgressCard } from "../../Components/Cards";
import { RadioGroup, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { ToastView } from "../../Components/Toast";

export default function RiskAssessment(props) {

    // navigation declaration
    const navigation = useNavigation();

    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(false);
    const [questionData, setQuestionData] = useState(props.route.params?.data);
    const [selectedAnswers, setSelectedAnswers] = useState([]);
    const [questionnaire, setQuestionnaire] = useState([]);
    const [questionnaireCount, setQuestionnaireCount] = useState(0);
    
    useEffect(()=> {
        setPageLoadingStatus(true);
        _setDefaultData();
    },[]);

    // Handle - Risk status
    const _handleSelectRiskStatus = (item, question_id) => {
        
        let selected_answers = [...selectedAnswers];
        let updated_answer = {
            question_id: question_id,
            answer_id: item.answer_id,
            answer: item.answer
        };
        let selected_index = selectedAnswers.findIndex((selected_item) => selected_item.question_id == question_id);
        
        if (selected_index == -1) {
            selected_answers.push(updated_answer);
        } else {
            selected_answers[selected_index] = updated_answer;
        }
        setSelectedAnswers([...selected_answers]);
    };

    // Handle - on continue
    const _handleContinue = () => {
        _updateQuizData();
        // console.log('save and continue ==>', `{
        //     Risk Status : ${selectedRiskStatus},
        //     on Drop Of Stock : ${onDropOfStock},
        //     drop Of Stock : ${dropOfStock},
        // }`);
    };

    function _setDefaultData(params) {
        let selected_answers = [];
        let data = props.route.params?.data;
        setQuestionData(data); 
        let step_data = data[1]['questions'];
        setQuestionnaire([...step_data]);

        let sequence = data[0]['questions'].length;
        setQuestionnaireCount(sequence);

        step_data.map((item, index) => {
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
            
            if (defaultAnswer == null) {
                // setting default answer by selecting the first item
                defaultAnswer = {
                    question_id: item.question_id,
                    answer_id: item.answers[0].answer_id,
                    answer: item.answers[0].answer
                };
            } 
               
            selected_answers.push(defaultAnswer);  // updating customer selected details
            setSelectedAnswers([...selected_answers]);
            console.log('selected_answers :: ',selected_answers)
        });

        setPageLoadingStatus(false);
    };

    // API  - Update: User Response for Quiz questions
    async function _updateQuizData() {
        setApiLoading(true);
        let get= false;
        let api= 'quiz/save-answer';
        let params= {
            answers: selectedAnswers
        };

        try {
            let response= await Service(get, api, params);
            
            if (response.status_code == 200) {
                setTimeout(() => {
                    navigation.navigate('selfEvaluation', {data: questionData}); // navigate to next screen after 300 MS
                    setApiLoading(false);
                }, 300);
            } else {
                // response fail with 400, 401, etc
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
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
            {
                (pageLoading) ?     // fullscreen loader
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                :
                    <>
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
                                title={questionData[1].name} />

                            <View style={[Styles.paddingHorizontal16]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorLightBlack]}>
                                    3 questions that can help you know your risk appetite and demographic score
                                </Text>
                            </View>

                            {
                                questionnaire.map((item, index) => {
                                    let serial_no = questionnaireCount + index+1;
                                    let selected_item = -1;
                                    let selected_index = selectedAnswers.findIndex((selected_item) => selected_item.question_id == item.question_id);
                                    if (selected_index != -1) {
                                        selected_item = selectedAnswers[selected_index].answer_id;
                                    }
                                    
                                    return (
                                        <RadioGroup label={item.question}
                                            numColumns={2}
                                            data={item.answers}
                                            type={item.question_id}
                                            itemLabel={'answer'}
                                            itemid={'answer_id'}
                                            hasPrefix={true}
                                            prefixValue={serial_no+'. '}
                                            selectedItem={selected_item}
                                            itemStyle={[Styles.marginTop8, Styles.marginBottom8]}
                                            textStyle={[Styles.interMedium]}
                                            onSelectItem={_handleSelectRiskStatus} />
                                    )
                                })
                            }
                        </ScrollView>

                        {/* save button */}
                        <View style={[Styles.marginBottom24, Styles.marginHorizontal16, Styles.marginTop32]}>
                            <PrimaryButton label={"Save & continue"}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={_handleContinue} />
                        </View>
                    </>
            }

            {/* toast view */}
            <ToastView />
        </SafeAreaView>
    )
}