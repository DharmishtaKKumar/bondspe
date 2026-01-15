/*
 * File : risk-assessment.js
 * Description : Risk profiling of the individual
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native, react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

// manual import
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { KYCStepProgressCard } from "../../Components/Cards";
import { RadioGroup, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { CustomerSlider } from "../../Components/FormElement";
import { IFSHIndicator } from "../../Components/Activity-Indicator";

// outstanding radio data
const OUTSTANDING_RADIO_DATA = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];

export default function RiskAssessment(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(false);
    const [questionData, setQuestionData] = useState(props.route.params?.data);
    const [selectedAnswers, setSelectedAnswers] = useState([]);
    const [questionnaire, setQuestionnaire] = useState([]);
    const [questionnaireCount, setQuestionnaireCount] = useState(0);
    const [emergencyFundStatus, setEmergencyFundStatus] = useState(false);
    const [emergencyTimePeriod, setEmergencyTimePeriod] = useState(1);

    useEffect(() => {
        setPageLoadingStatus(true);
        _setDefaultData();
    }, []);


    // handle slider
    const _handleSlider = (val, question_id) => {
        setEmergencyTimePeriod(Number(val));
        let selected_answers = [...selectedAnswers];
        let updated_answer = [];
        updated_answer = {
            question_id: question_id,
            answer: val,
            answer_id: 1
        };
        let selected_index = selectedAnswers.findIndex((selected_item) => selected_item?.question_id == question_id);
        if (selected_index != -1) {
            selected_answers[selected_index] = updated_answer;
        } else {
            selected_answers.push(updated_answer);
        }
        setSelectedAnswers([...selected_answers]);
    };

    function _handleChangeValue(varies, question_id) {
        setEmergencyTimePeriod(Number(varies));
    }

    // Handle - Risk status
    const _handleSelectRiskStatus = (item, question_id) => {
        let selected_answers = [...selectedAnswers];
        let updated_answer = [];

        if (item == 1) {
            setEmergencyFundStatus(true);
            updated_answer = {
                question_id: question_id,
                answer: null,
                answer_id: 1
            };
        } else if (item == 2) {
            setEmergencyFundStatus(false);
            updated_answer = {
                question_id: question_id,
                answer: null,
                answer_id: 2
            };
        }
        else {
            updated_answer = {
                question_id: question_id,
                answer_id: item.answer_id,
                answer: item.answer
            };

        }
        let selected_index = selectedAnswers.findIndex((selected_item) => selected_item?.question_id == question_id);

        if (selected_index == -1) {
            selected_answers.push(updated_answer);
        } else {
            selected_answers[selected_index] = updated_answer;
        }
        setSelectedAnswers([...selected_answers]);
    };

    function _setDefaultData(params) {
        let selected_answers = [];
        let data = props.route.params?.data;
        setQuestionData(data);
        let step_data = data[1]['questions'];
        setQuestionnaire([...step_data]);

        let sequence = data[1]['questions'].length;
        setQuestionnaireCount(sequence);

        step_data.map((item, index) => {

            let defaultAnswer = null;

            // loop to get selected answer for the item

            if (item.question_type == 1) {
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
                        answer_id: item.answers[0]?.answer_id,
                        answer: item.answers[0]?.answer
                    };
                }

            } else if (item.question_type == 2) {   // [type-2] => boolean with slider-value
                if (item.answer == null) {
                    defaultAnswer = {
                        question_id: item.question_id,
                        answer: null,
                        answer_id: 2
                    };
                } else {
                    defaultAnswer = {
                        question_id: item.question_id,
                        answer: item.answer,
                        answer_id: 1
                    };
                    setEmergencyFundStatus(true);
                    setEmergencyTimePeriod(item.answer);
                };
            }

            selected_answers.push(defaultAnswer);  // updating customer selected details
            setSelectedAnswers([...selected_answers]);
        });

        setPageLoadingStatus(false);
    };

    // API  - Update: User Response for Quiz questions
    async function _updateQuizData() {
        setApiLoading(true);
        let get = false;
        let api = 'quiz/save-answer';
        let params = {
            answers: selectedAnswers
        };

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setTimeout(() => {
                    navigation.navigate('selfEvaluation', { data: questionData }); // navigate to next screen after 300 MS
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
            {
                (pageLoading) ?     // fullscreen loader
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        {/* <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} /> */}
                        <IFSHIndicator type={2} />
                    </View>
                    :
                    <>
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            style={[Styles.flexOne]}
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
                                questionData[1].questions.map((item, index) => {
                                    let serial_no = index + 1;
                                    let selected_item = -1;
                                    let selected_index = selectedAnswers.findIndex((selected_item) => selected_item?.question_id == item.question_id);
                                    if (selected_index != -1) {
                                        selected_item = selectedAnswers[selected_index].answer_id;
                                    }

                                    return (
                                        <View>

                                            <RadioGroup
                                                label={item.question}
                                                data={(item.question_type == 2) ? OUTSTANDING_RADIO_DATA : item.answers}
                                                type={item.question_id}
                                                hasPrefix={true}
                                                prefixValue={serial_no + '. '}
                                                marginTop={1}
                                                numColumns={2}
                                                itemLabel={(item.question_type != 2) && 'answer'}
                                                itemid={(item.question_type != 2) && 'answer_id'}
                                                selectedItem={selected_item}
                                                wrapperStyle={[Styles.marginTop4]}
                                                itemStyle={[, Styles.Width134, Styles.marginTop8, Styles.marginBottom8]}
                                                textStyle={[Styles.interMedium]}
                                                onSelectItem={_handleSelectRiskStatus} />
                                            {
                                                (emergencyFundStatus && item.question_type == 2) &&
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
                                                        min={item.config.min_max.min}
                                                        max={item.config.min_max.max}
                                                        values={[Number(emergencyTimePeriod)]}
                                                        // type={1}
                                                        extraFrontLine={true}
                                                        sliderLength={CONSTANTS.Width298}
                                                        showMinMaxLabel={true}
                                                        minSuffices={` ${item.config.singular_postfix}`}
                                                        maxSuffices={` ${item.config.plural_postfix}`}
                                                        step={1}
                                                        onValuesChange={(value) => _handleSlider(value, item.question_id)}
                                                        onValueVaries={(varies) => _handleChangeValue(varies, item.question_id)} />
                                                </View>
                                            }
                                        </View>
                                    )
                                })
                            }
                        </ScrollView>

                        {/* save button */}
                        <View style={[Styles.marginBottom24, Styles.marginHorizontal16, Styles.marginTop24]}>
                            <PrimaryButton label={"Save & continue"}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={_updateQuizData} />
                        </View>
                    </>
            }

        </SafeAreaView>
    )
}