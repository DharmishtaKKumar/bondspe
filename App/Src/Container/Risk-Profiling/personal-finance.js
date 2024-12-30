
/*
 * File : personal-finance.js
 * Description :  Details about the financial stability of the customer
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, ActivityIndicator, Platform } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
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

export default function PersonalFinance() {

    // navigation declaration
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [questionData, setQuestionData] = useState([]);
    const [selectedAnswers, setSelectedAnswers] = useState([]);
    const [emergencyFundStatus, setEmergencyFundStatus] = useState(false);
    const [emergencyTimePeriod, setEmergencyTimePeriod] = useState('');


    // Callback  - initial_callback on screen_focused
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            _getQuizData();
        })
        return subscribe;
    }, [isFocused]);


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
        let selected_index = selectedAnswers.findIndex((selected_item) => selected_item.question_id == question_id);
        if (selected_index != -1) {
            selected_answers[selected_index] = updated_answer;
        } else {
            selected_answers.push(updated_answer);
        }
        setSelectedAnswers([...selected_answers]);
    };

    const _handleChangeValue = (value) => {
        setEmergencyTimePeriod(Number(value))
    }

    // Handle - on continue
    const _handleContinue = () => {
        _updateQuizData();
    };


    // handle select answers
    function _handleSelectAnswers(item, question_id) {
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
        if (selected_index != -1) {
            selected_answers[selected_index] = updated_answer;
        } else {
            selected_answers.push(updated_answer);
        }
        setSelectedAnswers([...selected_answers]);
    }

    // API  - GET: Quiz questions data
    async function _getQuizData() {
        let get = true;
        let api = 'quiz/list-questions';
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log('REsponse :: ', JSON.stringify(response))

            if (response.status_code == 200) {
                let data = response.data;
                let selected_answers = [];
                setQuestionData(data);  // update variables

                data[0].questions.map((item, index) => {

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
                            setEmergencyTimePeriod(item.config.min_max.default);

                        };
                    }

                    selected_answers.push(defaultAnswer);
                    setSelectedAnswers([...selected_answers]);
                });
                setPageLoadingStatus(false); ƒ
            } else {
                // response fail with 400, 401, etc
                Toast.show({ type: 'failure', text1: response.message });
            };
        } catch (error) {
            console.log('error_in_' + api, { error });
        }
    };


    // API  - Update: User Response for Quiz questions
    async function _updateQuizData() {
        setApiLoading(true);
        let get = false;
        let api = 'quiz/save-answer';
        let params = {
            answers: selectedAnswers
        };

        // console.log('params data ::=>', params);

        try {
            let response = await Service(get, api, params);
            console.log("update || get || response ||", JSON.stringify(response), params);

            if (response.status_code == 200) {
                Store.dispatch({ type: 'RISK_PROFILLING', payload: selectedAnswers }); // update redux

                setTimeout(() => {
                    navigation.navigate('riskAssessment', { data: questionData }); // navigate to next screen after 300 MS
                    setApiLoading(false);
                }, 300);
            } else {
                // response fail with 400, 401, etc
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            };
        } catch (error) {
            // console.log('error_in_'+api, {error});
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
                        <View style={[Styles.flexGrowOne]}>
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                contentContainerStyle={Styles.flexGrowOne}
                                style={[Styles.flexOne]}
                                showsVerticalScrollIndicator={false}>

                                {/* step progress card */}
                                <View style={[Styles.paddingHorizontal16, Styles.marginTop12]}>
                                    <KYCStepProgressCard totalStep={3}
                                        currentStep={1} />
                                </View>

                                {/* title - quiz category_name */}
                                <SectionTitle style={[Styles.marginTop16, Styles.marginBottom8]}
                                    title={questionData[0].name} />

                                {
                                    questionData[0].questions.map((item, index) => {
                                        console.log('item ===.', item);
                                        let serial_no = index + 1;
                                        let selected_item = -1;
                                        let selected_index = selectedAnswers.findIndex((selected_item) => selected_item?.question_id == item?.question_id);
                                        if (selected_index != -1) {
                                            selected_item = selectedAnswers[selected_index].answer_id;
                                        }
                                        return (
                                            <View>
                                                <RadioGroup hasPrefix={true}
                                                    prefixValue={serial_no + '. '}
                                                    label={item.question}
                                                    data={(item.question_type == 2) ? OUTSTANDING_RADIO_DATA : item.answers}
                                                    type={item.question_id}
                                                    marginTop={1}
                                                    numColumns={2}
                                                    itemLabel={(item.question_type != 2) && 'answer'}
                                                    itemid={(item.question_type != 2) && 'answer_id'}
                                                    selectedItem={selected_item}
                                                    wrapperStyle={[Styles.marginTop4]}
                                                    itemStyle={[Styles.marginTop8, Styles.marginBottom8, Styles.Width134]}
                                                    textStyle={[Styles.interMedium]}
                                                    onSelectItem={_handleSelectAnswers} />

                                                {
                                                    (emergencyFundStatus && item.question_type == 2) &&
                                                    <View style={[Styles.flexOne, Styles.marginHorizontal16, Styles.borderRadius16, Styles.padding16, Styles.marginTop16, Styles.center, Styles.backgroundColorSmokeWhite]}>

                                                        <View style={[Styles.fullWidth, Styles.row, Styles.spaceBetween]}>
                                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                                                Time period
                                                            </Text>
                                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                                {emergencyTimePeriod ? emergencyTimePeriod : item.config.min_max.default} {emergencyTimePeriod === 1 ? 'Month' : 'Months'}
                                                            </Text>
                                                        </View>

                                                        <CustomerSlider
                                                            min={item.config.min_max.min}
                                                            max={item.config.min_max.max}
                                                            values={[Number(item.config.min_max.default)]}
                                                            // type={1}
                                                            extraFrontLine={true}
                                                            sliderLength={CONSTANTS.Width298}
                                                            showMinMaxLabel={true}
                                                            minSuffices={` ${item.config.singular_postfix}`}
                                                            maxSuffices={` ${item.config.plural_postfix}`}
                                                            step={1}
                                                            onValuesChange={(value) => _handleSlider(value, item.question_id, item.config.min_max.config)}
                                                            onValueVaries={(value) => _handleChangeValue(value)} />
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
                                    onPress={_handleContinue} />
                            </View>
                        </View>
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}