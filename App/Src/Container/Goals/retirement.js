/* File : retirement.js
 * Description : retirement goal file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message,react-redux
 * Version : v1.1
*/

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, Image, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { AmountTextInput, RadioGroup } from "../../Components/FormElement";
import { AmountChip } from "../../Components/Chip";
import { PrimaryButton } from "../../Components/Button";
import { _getGoal, _setGoal } from "../../../Helper";
import { TouchableOpacity } from "react-native-gesture-handler";
import { CalculateCorpusModal } from "../../Components/Modal";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";

// inflation selection data
const INFLATION = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];

// lumpsum amt data
const LUMPSUM_AMT = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];

export default function Retirement(props) {

    // useRef variables 
    const navigation = useNavigation();
    const lumpsumAmountRef = useRef();

    const [goalId, setGoalId] = useState(props.route.params.goal_id);
    const [pageLoading, setPageLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [goalData, setGoalData] = useState('');
    const [retirementAmt, setRetirementAmt] = useState('0');
    const [retirementAmtError, setRetirementAmtError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [selectInflation, setSelectInflation] = useState(1);
    const [inflationRate, setInflationRate] = useState('');
    const [selectLumpsum, setSelectLumpsum] = useState(1);
    const [lumpsumAmount, setLumpsumAmount] = useState(5000);
    const [lumpsumAmountError, setLumpsumAmountError] = useState('');
    const [corpusModal, setCorpusModal] = useState(false);
    const [currentAge, setCurrentAge] = useState('');
    const [retirementAge, setRetirementAge] = useState('');
    const [expense, setExpense] = useState('');
    const [adminConfigData, setAdminConfigData] = useState('');

    // initial get data
    useEffect(() => {
        setPageLoading(true);
        _getGoalDetail(goalId);
    }, [goalId]);

    // clear retirement amount error
    useEffect(() => {
        setRetirementAmtError('');
    }, [retirementAmt]);

    // clear lumpsum amount error
    useEffect(() => {
        setLumpsumAmountError('');
    }, [lumpsumAmount]);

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
        setCorpusModal(true);
    }

    // handle selected item 
    function _handleSelectItem(data, type) {
        if (type == 1) {
            setSelectInflation(data);
        } else if (type == 2) {
            setSelectLumpsum(data);
        }
    }

    // handle amount selection
    function _handleAmount(amount) {
        setLumpsumAmount(amount);
    }

    // handle calculation
    function _handleCalculation() {
        const is_valid = validateField();
        if (is_valid) {
            // navigation.navigate('');
            setApiLoading(true);
            _setGoalInvestment();
        }
    }

    //Function to handle the closing of corpus modal
    const _closeCorpusModal = (status, corpusVal, ageTenure, retireTenure, expenses) => {

        if (status) {
            let amount = Number(corpusVal).toFixed();
            setCurrentAge(ageTenure);
            setRetirementAge(retireTenure);
            setExpense(expenses);
            setRetirementAmt(amount);
        }
        setCorpusModal(false);
    }

    // validate field
    const validateField = () => {
        if (retirementAmt.length == 0) {
            setRetirementAmtError('Please specify the details of your retirement fund');
            return false;
        } else if (selectLumpsum == 1) {
            if (Number(lumpsumAmount) === 0) {
                setLumpsumAmountError('Please provide the lumpsum amount to proceed');
                return false;
            }
        }
        return true;
    }

    // API - get goal detail
    async function _getGoalDetail(goalId) {
        try {
            let response = await _getGoal(goalId);

            if (response.status_code == 200) {
                let data = response.data;
                setGoalData(data);
                if (Object.keys(data.user_configured).length != 0) {
                    setLumpsumAmount(data.user_configured.lumpsum);
                }

                if (Object.keys(data.admin_configured).length != 0) {
                    setInflationRate(data.admin_configured.meta_data.inflation_rate)
                    setSelectInflation((data.admin_configured.meta_data.inflation_rate == 6) ? 1 : 2);
                    setAdminConfigData(data.admin_configured.meta_data);
                }
                setTimeout(() => {
                    setPageLoading(false);
                }, 1000);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setPageLoading(false);
            }

        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
            setPageLoading(false);
        }
    };

    // API - set goal
    async function _setGoalInvestment() {
        params = {
            "general_data": {
                "image": goalData.admin_configured.icon,
                "is_inflation_enabled": selectInflation === 1,
                "name": goalData.admin_configured.short_name,
                "tenure": retirementAge - currentAge
            },
            "goal_id": goalId,
            "target_value": retirementAmt,
            "lumpsum": {
                "amount": (selectLumpsum == 1) ? lumpsumAmount : 0,
            },
            "sip": {
                "amount": null,
            },
            "additional_data": {
                "add_lumpsum_now": (selectLumpsum == 1),
                "current_age": currentAge,
                "retirement_age": retirementAge,
                "monthly_expenses": expense
                // "lumpsum": lumpsumAmount
            },

        };

        try {
            let response = await _setGoal(params);

            console.log('response _setGoal', { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                setApiLoading(false);
                navigation.navigate('goalSummary', { goal_id: goalId, min_tenure: 20, max_tenure: 70 });
            } else {
                if (retirementAmt == 0) {
                    Toast.show({ type: 'failure', text1: 'Corpus amount cannot be zero' })
                    setApiLoading(false);
                } else {
                    Toast.show({ type: 'failure', text1: response.message })
                    setApiLoading(false);
                }
            }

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
            <CustomHeader type={1} />

            {
                (pageLoading == true) ?
                    <Fragment>
                        {/* <ActivityIndicators /> */}
                        <IFSHIndicator />
                    </Fragment>
                    :

                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        enabled={true}
                        style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>


                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            showsVerticalScrollIndicator={false}>

                            <View style={[Styles.paddingHorizontal16, Styles.marginTop4]}>

                                {/* retirement goal card */}
                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginBottom16]}>

                                    <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                        <Image source={{ uri: goalData.admin_configured?.icon }}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth32]} />
                                    </View>

                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                        Life goal: {goalData.admin_configured?.short_name}
                                    </Text>
                                </View>


                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.backgroundColorLiteDarkGreen, Styles.borderRadius16, Styles.paddingVertical8, Styles.paddingHorizontal12]}
                                    onPress={_handleCalculate}>
                                    <View style={[Styles.row, Styles.spaceBetween]}>
                                        <View style={[Styles.row]}>
                                            <Icon name={'info-circle'}
                                                color={COLORS.DARKISH_GREEN}
                                                size={CONSTANTS.Width20}
                                                style={[Styles.paddingRight8]} />
                                            <Text style={[Styles.fontSize12, Styles.poppinsRegular, Styles.lineHeight18, Styles.colorDarkishGreen, Styles.width156]}>
                                                Calculate your retirement corpus
                                            </Text>
                                        </View>

                                        <View style={[Styles.backgroundColorDarkerGreen, Styles.marginLeft40, Styles.height28, Styles.borderRadius32, Styles.paddingVertical6, Styles.paddingHorizontal12, Styles.alignSelfCenter]}>
                                            <Text style={[Styles.fontSize10, Styles.poppinsMedium, Styles.colorWhite, Styles.textAlignCenter, Styles.alignSelfCenter]}>
                                                {
                                                    retirementAmt == 0 ?
                                                        'Calculate'
                                                        :
                                                        'Edit'
                                                }

                                            </Text>
                                        </View>
                                    </View>
                                </TouchableOpacity>



                                <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop16, Styles.paddingVertical16]}>
                                    <View style={[Styles.paddingHorizontal16]}>

                                        <AmountTextInput id={'retirement'}
                                            type={1}
                                            label={'Enter your retirement corpus*'}
                                            value={retirementAmt}
                                            error={retirementAmtError}
                                            editable={false}
                                        />
                                    </View>
                                    <RadioGroup
                                        label={'Inflation adjusted amount ' + "(" + ('in' + ` ${inflationRate}%`) + ")"}
                                        data={INFLATION}
                                        type={1}
                                        selectedItem={selectInflation}
                                        onSelectItem={_handleSelectItem} />
                                </View>

                                <RadioGroup
                                    label={'Do you wish to invest a lumpsum amount now?'}
                                    data={LUMPSUM_AMT}
                                    type={2}
                                    selectedItem={selectLumpsum}
                                    onSelectItem={_handleSelectItem} />

                                {
                                    (selectLumpsum == 1) &&
                                    <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop24]}>
                                        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                            <AmountTextInput id={'lumpsum_amount'}
                                                type={1}
                                                label={'Lumpsum amount'}
                                                placeHolder={'0'}
                                                value={lumpsumAmount}
                                                focusId={focusId}
                                                error={lumpsumAmountError}
                                                inputRef={lumpsumAmountRef}
                                                keyboardType={'number-pad'}
                                                maxLength={8}
                                                returnKeyType={'done'}
                                                onFocus={() => _onFocusAnimation('lumpsum_amount')}
                                                onEndEditing={() => _onBlurAnimation()}
                                                onChangeText={(value) => {
                                                    setLumpsumAmount(value);
                                                }} />
                                        </View>

                                        {/* amount chip */}
                                        <AmountChip
                                            onSelectAmount={_handleAmount} />
                                    </View>
                                }

                            </View>

                        </ScrollView>

                        {/* calculate button */}
                        <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.paddingTop16]}>
                            <PrimaryButton label={(retirementAmt == 0) ? "Calculate" : "Continue"}
                                loading={apiLoading}
                                onPress={() => _handleCalculation()} />
                        </View>

                    </KeyboardAvoidingView >
            }

            {/* calculate corpus modal */}
            {
                (corpusModal == true) &&
                <CalculateCorpusModal data={adminConfigData}
                    name= {goalData.admin_configured?.short_name}
                    show={corpusModal}
                    cntAge={currentAge}
                    retireAge={retirementAge}
                    expenses={expense}
                    onClose={_closeCorpusModal} />
            }
        </SafeAreaView >
    )
}