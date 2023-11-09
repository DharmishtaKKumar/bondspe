
/*
 * File : risk-assessment.js
 * Description : Risk profiling of the individual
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

    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(false);
    const [questionData, setQuestionData] = useState(props.route.params?.data);
    const [quizProgress, setQuizProgress] = useState(Store.getState().Reducer.QUIZ_DATA);

    const [selectedRiskStatus, setSelectedRiskStatus] = useState(questionData[1]?.questions[0]?.answers[0]?.answer_id ? questionData[1]?.questions[0]?.answers[0]?.answer_id : 0);
    const [onDropOfStock, setOnDropOfStock] = useState(questionData[1]?.questions[1]?.answers[0]?.answer_id ? questionData[1]?.questions[1]?.answers[0]?.answer_id : 0);
    // const [dropOfStock, setDropOfStock] = useState(STOCK_DROPPING_RADIO_DATA[1].id);

    useEffect(()=> {
        setPageLoadingStatus(true);
        _setDefaultData();
    },[]);

    // Handle - Risk status
    const _handleSelectRiskStatus = (item, q_id) => {
        let full_list= [...quizProgress];
        let data= {
            question_id: q_id,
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
        setSelectedRiskStatus(item.answer_id);
    };
console.log(" selectedRiskStatus", {selectedRiskStatus}, {onDropOfStock} );
    // Handle - outstanding loans status
    const _handleSelectOnDropOfStock = (item, q_id) => {
        let full_list= [...quizProgress];
        let data= {
            question_id: q_id,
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
        setOnDropOfStock(item.answer_id);
    };

    // Handle - outstanding loans status
    // const _handleSelectDropOfStock = (item) => {
    //     let full_list= [...quizProgress];
    //     let data= {
    //         question_id: q_id,
    //         answer_id: item.answer_id,
    //         answer: item.answer
    //     }
        
    //     let index = full_list.findIndex(item => item.question_id === data.question_id);
    //     if (index !== -1) {
    //         full_list[index] = data;
    //     } else {
    //         full_list.push(data);
    //     }

    //     setQuizProgress(full_list);
    //     setDropOfStock(item.answer_id);
    // };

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
        let data= props.route.params?.data;
        setQuestionData(data); 

        const category_2 = data[1].questions.map((item, index) => {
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
                if (item.question_id == 7) {    // set default value for 'annual_income_amount'
                    setSelectedRiskStatus(defaultAnswer.answer_id);
                } else if (item.question_id == 8) {     // set default value for 'outstanding_loan_status'
                    setOnDropOfStock(defaultAnswer.answer_id);
                } 
            } else {
                if (item.question_id == 7) {    // set default value for 'annual_income_amount'
                    setSelectedRiskStatus(data[1].questions[0].answers[0].answer_id);
                    defaultAnswer = {
                        question_id: item.question_id,
                        answer_id: data[1].questions[0].answers[0].answer_id,
                        answer: data[1].questions[0].answers[0].answer
                    };
                } else if (item.question_id == 8) {     // set default value for 'outstanding_loan_status'
                    setOnDropOfStock(data[1].questions[1].answers[0].answer_id);
                    defaultAnswer = {
                        question_id: item.question_id,
                        answer_id: data[1].questions[1].answers[0].answer_id,
                        answer: data[1].questions[1].answers[0].answer
                    };
                } 
            }

            return defaultAnswer;
        });

        setQuizProgress(category_2);

        setTimeout(() => {
            setPageLoadingStatus(false);
        }, 500);
    };

    // API  - Update: User Response for Quiz questions
    async function _updateQuizData() {
        setApiLoading(true);
        let get= false;
        let api= 'quiz/save-answer';
        let params= {
            answers: quizProgress
        };

        try {
            let response= await Service(get, api, params);
            // console.log(" res || ", JSON.stringify(response));
            
            if (response.status_code == 200) {
                Store.dispatch({type: 'RISK_PROFILLING', payload: quizProgress}); // update redux
                
                setTimeout(() => {
                    navigation.navigate('selfEvaluation', {data: questionData}); // navigate to next screen after 300 MS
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
            {
                (pageLoading) ?     // fullscreen loader
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                :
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
                                title={questionData[1].name} />

                            <View style={[Styles.paddingHorizontal16]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorLightBlack]}>
                                    3 questions that can help you know your risk appetite and demographic score
                                </Text>
                            </View>

                                {/* Risk status */}
                                <RadioGroup label={questionData[1].questions[0].question}
                                    numColumns={2}
                                    data={questionData[1].questions['0'].answers}
                                    type={questionData[1].questions['0'].question_id}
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
                                    label={questionData[1].questions['1'].question}
                                    data={questionData[1].questions['1'].answers}
                                    type={questionData[1].questions['1'].question_id}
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
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleContinue} />
                            </View>
                    </KeyboardAvoidingView>
            }

            {/* toast view */}
            <ToastView />
        </SafeAreaView>
    )
}