
/*
 * File : personal-finance.js
 * Description :  Details about the financial stability of the customer
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, SafeAreaView, KeyboardAvoidingView, ScrollView, ActivityIndicator } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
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
import { CustomerSlider } from "../../Components/FormElement";
import { ToastView } from "../../Components/Toast";

// radio button data
const INCOME_RADIO_DATA = [
    {
        id: 1,
        label: 'Less then ₹5L'
    },
    {
        id: 2,
        label: '₹10L -  ₹20L'
    },
    {
        id: 3,
        label: '₹20L -  ₹50L'
    },
    {
        id: 4,
        label: '₹50L -  ₹1Cr'
    }
]

const INCOME_SAVINGS_RADIO_DATA = [
    {
        id: 1,
        label: 'Less than 10%'
    },
    {
        id: 2,
        label: '10-20%'
    },
    {
        id: 3,
        label: '20-40%'
    },
    {
        id: 4,
        label: '40%+'
    }
]

const OUTSTANDING_RADIO_DATA = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
]

const DEPENDENT_RELATIVES_RADIO_DATA = [
    {
        id: 1,
        label: '1-2'
    },
    {
        id: 2,
        label: '2-4'
    },
    {
        id: 3,
        label: '4-6'
    },
    {
        id: 4,
        label: '6+'
    },
]

export default function PersonalFinance() {

    // navigation declaration
    const navigation = useNavigation();
    const isFocused= useIsFocused();

    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [questionData, setQuestionData] = useState([]);
    const [quizProgress, setQuizProgress] = useState(Store.getState().Reducer.QUIZ_DATA);

    const [selectedAnnualIncome, setSelectedAnnualIncome] = useState(questionData[0]?.questions[0]?.answers[0]?.answer_id ? questionData[0]?.questions[0]?.answers[0]?.answer_id : 0);
    const [outStandingLoanStatus, setOutStandingLoanStatus] = useState(questionData[0]?.questions[1]?.answers[0]?.answer_id ? questionData[0]?.questions[1]?.answers[0]?.answer_id : 0);
    const [emergencyFundStatus, setEmergencyFundStatus] = useState(OUTSTANDING_RADIO_DATA[0].answer_id);
    const [emergencyTimePeriod, setEmergencyTimePeriod] = useState(1);
    const [monthlySavings, setMonthlySavings] = useState(questionData[0]?.questions[3]?.answers[0]?.answer_id ? questionData[0]?.questions[3]?.answers[0]?.answer_id : 0);
    const [relativesDependented, setRelativesDependented] = useState(questionData[0]?.questions[4]?.answers[0]?.answer_id ? questionData[0]?.questions[4]?.answers[0]?.answer_id : 0);


    // Callback  - initial_callback on screen_focused
    useEffect(() => {
		const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            _getQuizData();
		})
		return subscribe;
	}, [isFocused]);

    // Handle - annual income
    const _handleSelectAnnualIncome = (item, q_id) => {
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
        setSelectedAnnualIncome(item.answer_id);
    };

    // Handle - outstanding loans status
    const _handleSelectOutStandingLoan = (item, q_id) => {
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
        setOutStandingLoanStatus(item.answer_id);
    };

    // Handle - Emergency fund
    const _handleSelectEmergencyFund = (item, q_id) => {
        let full_list= [...quizProgress];
        setEmergencyFundStatus(item);
        
        if (item == 2) {
            let data= {question_id: 4, answer: null}
            let index = full_list.findIndex(item => item.question_id === data.question_id);
            if (index !== -1) {
                full_list[index] = data;
            } else {
                full_list.push(data);
            }
        } else {
            let data= { question_id: 4, answer: emergencyTimePeriod }
            let index = full_list.findIndex(item => item.question_id === data.question_id);
            if (index !== -1) {
                full_list[index] = data;
            } else {
                full_list.push(data);
            }
        }

        setQuizProgress(full_list);
    };

    // Handle - monthly saving
    const _handleSelectMonthlySavings = (item, q_id) => {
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
        setMonthlySavings(item.answer_id);
    };

    // Handle - relatives are financially dependent status
    const _handleDependentedRelativesStatus = (item, q_id) => {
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
        setRelativesDependented(item.answer_id);
    };

    const _handleSlider = (val, type) => {
        let full_list= [...quizProgress];
        let data= {
            question_id: 4,
            answer: val
        }
        
        let index = full_list.findIndex(item => item.question_id === data.question_id);
        if (index !== -1) {
            full_list[index] = data;
        } else {
            full_list.push(data);
        }

        setQuizProgress(full_list);
        setEmergencyTimePeriod(Number(val));
    };

    // Handle - on continue
    const _handleContinue = () => {
        _updateQuizData();
        // let data_list = [...quizProgress];
        // let question_ids = questionData[0].questions.map(item => item.question_id);
        // let missing_items = question_ids.filter(id => !data_list.some(dataObj => dataObj.question_id === id));
    };

    // API  - GET: Quiz questions data
    async function _getQuizData() {
        let get= true;
        let api= 'quiz/list-questions';
        let params= null;

        try {
            let response= await Service(get, api, params);
            // console.log("Quizz #### =>", JSON.stringify(response));
            
            if (response.status_code == 200) {
                let data= response.data;
                setQuestionData(data);  // update variables

                const category_1 = data[0].questions.map((item, index) => {
                    let defaultAnswer = null;

                    if (item.question_type == 1) {  // [type-1] => MCQ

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
                            if (item.question_id == 1) {    // set default value for 'annual_income_amount'
                                setSelectedAnnualIncome(defaultAnswer.answer_id);
                            } else if (item.question_id == 2) {     // set default value for 'outstanding_loan_status'
                                setOutStandingLoanStatus(defaultAnswer.answer_id);
                            } else if (item.question_id == 5) {     // set default value for 'monthly_savings_%'
                                setMonthlySavings(defaultAnswer.answer_id);
                            } else if (item.question_id == 6) {     // set default value for 'no.of_relatives_dependent_on'
                                setRelativesDependented(defaultAnswer.answer_id);
                            }
                        } else {
                            if (item.question_id == 1) {    // set default value for 'annual_income_amount'
                                setSelectedAnnualIncome(data[0].questions[0].answers[0].answer_id);
                                defaultAnswer = {
                                    question_id: item.question_id,
                                    answer_id: data[0]?.questions[0]?.answers[0]?.answer_id,
                                    answer: data[0]?.questions[0]?.answers[0]?.answer,
                                };
                            } else if (item.question_id == 2) {     // set default value for 'outstanding_loan_status'
                                setOutStandingLoanStatus(data[0].questions[1].answers[0].answer_id);
                                defaultAnswer = {
                                    question_id: item.question_id,
                                    answer_id: data[0]?.questions[1]?.answers[0]?.answer_id,
                                    answer: data[0]?.questions[1]?.answers[0]?.answer,
                                };
                            } else if (item.question_id == 5) {     // set default value for 'monthly_savings_%'
                                setMonthlySavings(data[0].questions[3].answers[0].answer_id);
                                defaultAnswer = {
                                    question_id: item.question_id,
                                    answer_id: data[0]?.questions[3]?.answers[0]?.answer_id,
                                    answer: data[0]?.questions[3]?.answers[0]?.answer,
                                };
                            } else if (item.question_id == 6) {     // set default value for 'no.of_relatives_dependent_on'
                                setRelativesDependented(data[0].questions[4].answers[0].answer_id);
                                defaultAnswer = {
                                    question_id: item.question_id,
                                    answer_id: data[0]?.questions[4]?.answers[0]?.answer_id,
                                    answer: data[0]?.questions[4]?.answers[0]?.answer,
                                };
                            }
                        }
                        return defaultAnswer;
                    } else if (item.question_type == 2) {   // [type-2] => booleon with slider-value
                        if (item.answer == null) {
                            defaultAnswer = {
                                question_id: item.question_id,
                                answer: null
                            };
                            setEmergencyFundStatus(2);
                            return defaultAnswer;
                        } else {
                            defaultAnswer = {
                                question_id: item.question_id,
                                answer: item.answer
                            };
                            setEmergencyTimePeriod(Number(item.answer));
                            setEmergencyFundStatus(1);
                            return defaultAnswer;
                        };
                    }
                });

                setQuizProgress(category_1);
                setPageLoadingStatus(false);
            } else {
                // response fail with 400, 401, etc
                Toast.show({ type: 'failure', text1: response.message });
            };

            setPageLoadingStatus(false);
        } catch (error) {
            console.log('error_in_'+api, {error});
            setPageLoadingStatus(false);
        }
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
            // console.log("update || get || response ||", JSON.stringify(response));

            if (response.status_code == 200) {
                Store.dispatch({type: 'RISK_PROFILLING', payload: quizProgress}); // update redux
                
                setTimeout(() => {
                    navigation.navigate('riskAssessment', {data: questionData}); // navigate to next screen after 300 MS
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

            {/* Nav header */}
            <CustomHeader type={1}
                label={"Risk profiling"} 
                containerStyle={[Styles.backgroundColorMilkWhite]}/>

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
                            contentContainerStyle={Styles.flexGrowOne}
                            showsVerticalScrollIndicator={false}>
                            
                            {/* step progress card */}
                            <View style={[Styles.paddingHorizontal16, Styles.marginTop12]}>
                                <KYCStepProgressCard totalStep={3}
                                    currentStep={1} />
                            </View>

                            {/* title - quiz category_name */}
                            <SectionTitle style={[Styles.marginTop16,Styles.marginBottom8]}
                                title={questionData[0].name} />

                            {/* annual income */}
                            <RadioGroup hasPrefix={true}
                                prefixValue={'1. '}
                                label={questionData[0].questions[0].question}
                                data={questionData[0].questions[0].answers}
                                type={questionData[0].questions[0].question_id}
                                marginTop={1}
                                numColumns={2}
                                itemLabel={'answer'}
                                itemid={'answer_id'}
                                selectedItem={selectedAnnualIncome}
                                wrapperStyle={[Styles.marginTop4]}
                                itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                                textStyle={[Styles.interMedium]}
                                onSelectItem={_handleSelectAnnualIncome}/>
                            
                            {/* outstanding loans */}
                            <RadioGroup hasPrefix={true}
                                prefixValue={'2. '}
                                label={questionData[0].questions[1].question} 
                                data={questionData[0].questions[1].answers}
                                type={questionData[0].questions[1].question_id}
                                numColumns={2}
                                itemLabel={'answer'}
                                itemid={'answer_id'}
                                selectedItem={outStandingLoanStatus}
                                itemStyle={[Styles.minWidth64, Styles.marginTop8, Styles.marginBottom8, Styles.alignItemsCenter]}
                                textStyle={[Styles.interMedium]}
                                onSelectItem={_handleSelectOutStandingLoan}/>
                            
                            <RadioGroup hasPrefix={true}
                                prefixValue={'3. '}
                                label={questionData[0].questions[2].question}
                                // data={questionData[0].questions[2].answers}
                                data={OUTSTANDING_RADIO_DATA}
                                type={questionData[0].questions[2].question_id}
                                numColumns={2}
                                selectedItem={emergencyFundStatus}
                                itemStyle={[Styles.minWidth64, Styles.marginTop8, Styles.marginBottom8]}
                                textStyle={[Styles.interMedium]}
                                onSelectItem={_handleSelectEmergencyFund}/>
                            
                            {
                                (emergencyFundStatus === 1) &&
                                    <View style={[Styles.flexOne, Styles.marginHorizontal16, Styles.borderRadius16, Styles.padding16, Styles.marginTop16, Styles.center, Styles.backgroundColorSmokeWhite]}>
                                        
                                        <View style={[Styles.fullWidth, Styles.row, Styles.spaceBetween]}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                                Time period
                                            </Text>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                {emergencyTimePeriod} {emergencyTimePeriod === 1 ? 'Month' : 'Months'}
                                            </Text>
                                        </View>

                                        <CustomerSlider
                                            min={questionData[0].questions[2].config.min_max.min}
                                            max={questionData[0].questions[2].config.min_max.max}
                                            values={[emergencyTimePeriod]}
                                            // type={1}
                                            sliderLength={CONSTANTS.Width295}
                                            showMinMaxLabel={true}
                                            step={1}
                                            onValuesChange={(value) => _handleSlider(value, 1)} />
                                    </View>
                            }

                            {/* monthly Savings */}
                            <RadioGroup hasPrefix={true}
                                prefixValue={'4. '}
                                label={questionData[0].questions[3].question}
                                data={questionData[0].questions[3].answers}
                                type={questionData[0].questions[3].question_id}
                                itemLabel={'answer'}
                                itemid={'answer_id'}
                                numColumns={2}
                                selectedItem={monthlySavings}
                                wrapperStyle={[Styles.marginTop24]}
                                itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                                textStyle={[Styles.interMedium]}
                                onSelectItem={_handleSelectMonthlySavings}/>
                            
                            {/* relatives are financially dependent */}
                            <RadioGroup hasPrefix={true}
                                prefixValue={'5. '}
                                label={questionData[0].questions[4].question}
                                data={questionData[0].questions[4].answers}
                                type={questionData[0].questions[4].question_id}
                                itemLabel={'answer'}
                                itemid={'answer_id'}
                                numColumns={2}
                                selectedItem={relativesDependented}
                                itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                                textStyle={[Styles.interMedium]}
                                onSelectItem={_handleDependentedRelativesStatus}/>
                            
                            {/* save button */}
                            <View style={[Styles.marginBottom24, Styles.marginHorizontal16, Styles.marginTop32]}>
                                <PrimaryButton label={"Save & continue"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleContinue} />
                            </View>
                    
                        </ScrollView>
                }
            </KeyboardAvoidingView>

            {/* toast view */}
            <ToastView />
        </SafeAreaView>
    )
}