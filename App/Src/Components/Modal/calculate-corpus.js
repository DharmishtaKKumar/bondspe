/* 
    File: calculate-corpus.js
    Description: calculate corpus modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message,@react-navigation/native
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AmountTextInput, CustomerSlider } from "../FormElement";
import { PrimaryButton } from "../Button";
import { Service } from "../../../Service";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CalculateCorpusModal(props) {

    const navigation = useNavigation();

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [ageTenure, setAgeTenure] = useState(props.cntAge ? props.cntAge : 20);
    const [retireTenure, setRetireTenure] = useState(props.retireAge ? props.retireAge : 45);
    const [expenses, setExpenses] = useState(props.expenses ? props.expenses : 0);
    const [expensesError, setExpensesError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [corpusValidation, setCorpusValidation] = useState(1);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
    const [calculatedData, setCalculatedData] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [currentMinTenure, setCurrentMinTenure] = useState(props.data.current_age.min_age ? props.data.current_age.min_age : 1);
    const [currentMaxTenure, setCurrentMaxTenure] = useState(props.data.current_age.max_age ? props.data.current_age.max_age : 70);
    const [retirementMinTenure, setRetirementMinTenure] = useState(props.data.retirement_age.min ? props.data.retirement_age.min : 45);
    const [retirementMaxTenure, setRetirementMaxTenure] = useState(props.data.retirement_age.max ? props.data.retirement_age.max : 70);

    useEffect(() => {
        console.log('expense', expenses);
    }, []);


    useEffect(() => {
        const keyboardWillShowListener = Keyboard.addListener("keyboardDidShow", (e) => {
            setKeyboardOffsetHeight(e.endCoordinates.height);
        });

        const keyboardWillHideListener = Keyboard.addListener("keyboardDidHide", () => {
            setKeyboardOffsetHeight(0);
        });

        return () => {
            keyboardWillHideListener.remove();
            keyboardWillShowListener.remove();
        };
    }, []);

    useEffect(() => {
        console.log('props data ::=>', props.data);
    }, [props.data]);

    // clear expenses error
    useEffect(() => {
        setExpensesError('');
    }, [expenses]);

    // show modal
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    //close modal
    const _onClose = (status) => {
        props.onClose(status);
    }
    // handle tenure step
    function _handleSlider(step, type) {
        if (type == 1) {
            setAgeTenure(step);
        } else if (type == 2) {
            setRetireTenure(step);
        }
    }

    function _handleChangeValue(value, type) {
        if (type == 1) {
            setAgeTenure(value);
        } else if (type == 2) {
            setRetireTenure(value);
        }
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle calculation
    const _handleCalculate = () => {
        const is_valid = validateField();
        if (is_valid == true) {
            _getCorpusValue();
        }
    }

    // validate field
    const validateField = () => {
        if (expenses == 0) {
            setExpensesError('Please specify the details of your retirement fund');
            return false;
        }
        return true;
    }

    // handling go back
    const _goBack = () => {
        props.onClose(false);
    }

    const _handleCorpus = () => {
        console.log('_handleCorpus');
        let corpusVal = calculatedData.corpus_amount;
        props.onClose(true, corpusVal, ageTenure, retireTenure, expenses);
    }

    // API - get corpus value
    async function _getCorpusValue() {
        let get = false;
        let api = 'goal/calculate-corpus';
        let params = {
            current_age: ageTenure,
            retirement_age: retireTenure,
            monthly_expenses: expenses
        };

        try {
            let response = await Service(get, api, params);
            console.log('get corpus value response ::=>', JSON.stringify(response.data), params);
            if (response.status_code == 200) {
                let data = response.data;
                setCalculatedData(data);
                setCorpusValidation(2)
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error', error)
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne]}
                keyboardShouldPersistTaps={'always'}>

                {/* close modal */}
                <TouchableWithoutFeedback>
                    <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
                </TouchableWithoutFeedback>

                <SafeAreaView style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.paddingVertical16, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>
                        {/* title and close button */}
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16, Styles.marginHorizontal16]}>
                            {
                                (corpusValidation == 1) ?
                                    <Text style={[Styles.fontSize18, Styles.poppinsSemiBold, Styles.lineHeight32, Styles.colorBlack]}>
                                        Calculate corpus
                                    </Text>
                                    :
                                    <Text style={[Styles.fontSize18, Styles.poppinsSemiBold, Styles.lineHeight32, Styles.colorBlack]}>
                                        My corpus amount
                                    </Text>
                            }

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                onPress={() => _onClose(false)}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>

                        </View>
                        <ScrollView showsVerticalScrollIndicator={false}
                            scrollEnabled={true}
                            bounces={false}
                            overScrollMode={'never'}>

                            {
                                (corpusValidation == 1) ?
                                    <View>
                                        <View style={[Styles.row, Styles.marginHorizontal16, Styles.alignItemsCenter, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginBottom16]}>
                                            <Image source={require("../../../Assets/images/retirements.png")}
                                                resizeMode="contain"
                                                style={[Styles.heightWidth44, Styles.borderRadius8]} />

                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                                Life goal: {props.name}
                                            </Text>
                                        </View>
                                        <View style={[Styles.marginHorizontal16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop16, Styles.paddingVertical16]}>
                                            <View style={[Styles.paddingHorizontal16]}>
                                                <View style={[Styles.row, Styles.spaceBetween]}>
                                                    <Text style={[Styles.fontSize12, Styles.poppinsMedium, Styles.lineHeight14, Styles.colorBlack]}>
                                                        {'What is your current age?  '}
                                                    </Text>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                        {(ageTenure == 1) ? ageTenure + ' Yr' : ageTenure + ' Yrs'}
                                                    </Text>
                                                </View>
                                                <CustomerSlider min={currentMinTenure}
                                                    max={currentMaxTenure}
                                                    values={[ageTenure]}
                                                    sliderLength={CONSTANTS.Width298}
                                                    extraFrontLine={true}
                                                    showMinMaxLabel={true}
                                                    minSuffices={' Yrs'}
                                                    maxSuffices={' Yrs'}
                                                    step={1}
                                                    type={1}
                                                    onValuesChange={(value) => _handleSlider(value, 1)}
                                                    onValueVaries={(value) => _handleChangeValue(value, 1)} />

                                                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop24]}>
                                                    <Text style={[Styles.fontSize12, Styles.poppinsMedium, Styles.lineHeight14, Styles.colorBlack]}>
                                                        {'At what age do you want to retire?'}
                                                    </Text>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                        {(retireTenure == 2) ? retireTenure + ' Yr' : retireTenure + ' Yrs'}
                                                    </Text>
                                                </View>

                                                <CustomerSlider min={retirementMinTenure}
                                                    max={retirementMaxTenure}
                                                    values={[retireTenure]}
                                                    sliderLength={CONSTANTS.Width298}
                                                    showMinMaxLabel={true}
                                                    extraFrontLine={true}
                                                    minSuffices={' Yrs'}
                                                    maxSuffices={' Yrs'}
                                                    step={1}
                                                    type={2}
                                                    onValuesChange={(value) => _handleSlider(value, 2)}
                                                    onValueVaries={(value) => _handleChangeValue(value, 2)} />

                                                <View style={[Styles.paddingTop24]}>
                                                    <AmountTextInput id={'expenses'}
                                                        type={1}
                                                        label={'Your current monthly expenses?*'}
                                                        placeHolder={'3,00,000'}
                                                        value={expenses}
                                                        focusId={focusId}
                                                        error={expensesError}
                                                        keyboardType={'number-pad'}
                                                        maxLength={8}
                                                        returnKeyType={'done'}
                                                        onFocus={() => _onFocusAnimation('expenses')}
                                                        onEndEditing={() => _onBlurAnimation()}
                                                        onChangeText={(value) => {
                                                            setExpenses(value);
                                                        }}
                                                    />
                                                </View>


                                            </View>
                                        </View>

                                    </View>
                                    :
                                    <View style={[Styles.marginHorizontal16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.paddingVertical16]}>
                                        <View style={[Styles.paddingHorizontal16]}>
                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius16]}>
                                                <Image source={require("../../../Assets/images/retirements.png")}
                                                    resizeMode="contain"
                                                    style={[Styles.heightWidth44, Styles.borderRadius8]} />

                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                                    Life goal: {props.name}
                                                </Text>
                                            </View>
                                            <View style={[Styles.paddingTop16]}>
                                                <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight21, Styles.colorBlack]}>
                                                    Recommended retirement corpus
                                                </Text>
                                                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight24, Styles.colorBlack]}>
                                                    Based on your current expenses and age, you will need the following amount to ensure a peaceful retirement life.
                                                </Text>
                                            </View>

                                            <View style={[Styles.paddingTop12]}>
                                                {/* <Text style={[Styles.fontSize24, Styles.interSemiBold, Styles.lineHeight28, Styles.colorBlue]}>
                                                    ₹ */}
                                                <Text style={[Styles.fontSize24, Styles.interSemiBold, Styles.lineHeight28, Styles.colorBlue]}>
                                                    {/* 3.64cr */}
                                                    {calculatedData.corpus_amount_text}
                                                </Text>
                                                {/* </Text> */}
                                            </View>
                                        </View>
                                    </View>
                            }

                        </ScrollView>

                        <View style={[Styles.paddingHorizontal16, Styles.marginTop8]}>
                            {
                                (corpusValidation == 1) ?
                                    <PrimaryButton label={"Calculate"}
                                        loading={apiLoading}
                                        onPress={() => _handleCalculate()} />
                                    :
                                    <PrimaryButton label={"Reflect retirement corpus"}
                                        loading={apiLoading}
                                        onPress={() => _handleCorpus()} />
                            }


                        </View>
                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView >

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal >
    )


}