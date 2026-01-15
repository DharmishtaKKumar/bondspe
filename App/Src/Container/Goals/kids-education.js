/* File : kids-education.js
 * Description : kids education goal file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message,react-redux
 * Version : v1.1
*/

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, Image, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { AmountTextInput, CustomerSlider, RadioGroup } from "../../Components/FormElement";
import { AmountChip } from "../../Components/Chip";
import { PrimaryButton } from "../../Components/Button";
import { _getGoal, _setGoal } from "../../../Helper";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";

// inflation selection data
const INFLATION_SELECTION = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];

// lumpsum selection data
const LUMPSUM_SELECTION = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
]

export default function KidsEducationGoal(props) {

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // navigation variable
    const navigation = useNavigation();

    // useRef variables 
    const educationCostRef = useRef();
    const lumpsumAmountRef = useRef();

    // useState variables
    const [goalId, setGoalId] = useState(props.route.params.goal_id);
    const [goalData, setGoalData] = useState('');
    const [focusId, setFocusId] = useState('');
    const [educationCost, setEducationCost] = useState(100000);
    const [educationCostError, setEducationCostError] = useState('');
    const [lumpsumAmount, setLumpsumAmount] = useState(5000);
    const [lumpsumAmountError, setLumpsumAmountError] = useState('');
    const [tenure, setTenure] = useState(1);
    const [selectInflation, setSelectInflation] = useState(1);
    const [inflationRate, setInflationRate] = useState('');
    const [selectLumpsum, setSelectLumpsum] = useState(1);
    const [apiLoading, setApiLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [minTenure, setMinTenure] = useState(1);
    const [maxTenure, setMaxTenure] = useState(25);

    // initial get data
    useEffect(() => {
        setPageLoading(true);
        _getGoalDetail(goalId);
    }, [goalId]);

    // handle tenure step
    function _handleSlider(step, type) {
        setTenure(step);
    }

    //handling changing event in slider
    function _handleChangeValue(value) {
        setTenure(value);
        console.log('change value', value);
    }

    // clear eduction cost error
    useEffect(() => {
        setEducationCostError('');
    }, [educationCost]);

    // clear lumpsum amount error
    useEffect(() => {
        setLumpsumAmountError('');
    }, [lumpsumAmount]);

    // handle selected item 
    function _handleSelectItem(data, type) {
        if (type == 1) {
            setSelectInflation(data);
        } else {
            // if (data == 2) {
            //     setLumpsumAmount(0);
            // }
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
            setApiLoading(true);
            _setGoalInvestment();
        }
    }

    // validate field
    const validateField = () => {
        if (Number(educationCost) === 0) {
            setEducationCostError('Target amount is required');
            return false;
        }
        if (selectLumpsum == 1) {
            if (Number(lumpsumAmount) === 0) {
                setLumpsumAmountError('Please provide the lumpsum amount to proceed');
                return false;
            }
        }
        return true;
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };


    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // API - get goal detail
    async function _getGoalDetail(goalId) {
        try {
            let response = await _getGoal(goalId);
            if (response.status_code == 200) {

                let data = response.data;
                setGoalData(data);
                if (Object.keys(data.user_configured).length != 0) {
                    setEducationCost(data.user_configured.target_amount);
                    setTenure(data.user_configured.tenure);
                    setLumpsumAmount(data.user_configured.lumpsum);
                }
                if (Object.keys(data.admin_configured).length != 0) {
                    setInflationRate(data.admin_configured.meta_data.inflation_rate)
                    setSelectInflation((data.admin_configured.meta_data.inflation_rate == 6) ? 1 : 2);
                    setMinTenure(data.admin_configured.meta_data.from.min);
                    setMaxTenure(data.admin_configured.meta_data.from.max);
                }
                setTimeout(() => {
                    setPageLoading(false);
                }, 1000);

            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setPageLoading(false);
            }

        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setPageLoading(false);
        }
    }

    // API - set goal
    async function _setGoalInvestment() {
        params = {
            "general_data": {
                "image": goalData.admin_configured.icon,
                "is_inflation_enabled": selectInflation === 1,
                "name": goalData.admin_configured.short_name,
                "tenure": tenure
            },
            "goal_id": goalId,
            "target_value": educationCost,
            "lumpsum": {
                "amount": (selectLumpsum == 1) ? lumpsumAmount : 0,
            },
            "sip": {
                "amount": null,
                "step_sip": 1
            },
            "additional_data": {
                "add_lumpsum_now": (selectLumpsum == 1),
                // "lumpsum": lumpsumAmount
            },
        }
        try {
            let response = await _setGoal(params);
            if (response.status_code == 200) {
                setApiLoading(false);
                navigation.navigate('goalSummary', { goal_id: goalId, min_tenure: minTenure, max_tenure: maxTenure });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }

        } catch (error) {
            // Toast.show({ type: 'failure', text1: error })
            // console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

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
                                {/* home goal card */}
                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>

                                    <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                        <Image source={{ uri: goalData.admin_configured?.icon }}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth32]} />
                                    </View>

                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                        Life goal: {goalData.admin_configured?.short_name}
                                    </Text>
                                </View>

                                {/* home goal calculation card */}
                                <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop16, Styles.paddingVertical16]}>
                                    <View style={[Styles.paddingHorizontal16]}>
                                        {/* cost of house */}
                                        <AmountTextInput id={'kids_education'}
                                            type={1}
                                            label={'Cost for kids education*'}
                                            placeHolder={'1,00,000'}
                                            value={educationCost}
                                            focusId={focusId}
                                            error={educationCostError}
                                            inputRef={educationCostRef}
                                            keyboardType={'number-pad'}
                                            maxLength={8}
                                            returnKeyType={'done'}
                                            onFocus={() => _onFocusAnimation('kids_education')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onChangeText={(value) => {
                                                setEducationCost(value);
                                            }} />

                                        <View style={[Styles.row, Styles.spaceBetween]}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                {'Tenure'}
                                            </Text>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                {(tenure == 1) ? tenure + ' Yr' : tenure + ' Yrs'}
                                            </Text>
                                        </View>
                                        <CustomerSlider
                                            min={minTenure}
                                            max={maxTenure}
                                            values={[tenure]}
                                            type={1}
                                            sliderLength={CONSTANTS.Width298}
                                            extraFrontLine={true}
                                            step={1}
                                            showMinMaxLabel={true}
                                            minSuffices={' Yr'}
                                            maxSuffices={' Yrs'}
                                            onValuesChange={(value) => _handleSlider(value, 1)}
                                            onValueVaries={(value) => _handleChangeValue(value, 1)} />
                                        {/* gender */}
                                    </View>
                                    <RadioGroup
                                        data={INFLATION_SELECTION}
                                        type={1}
                                        label={`Inflation adjusted amount (in ${inflationRate}%)`}
                                        selectedItem={selectInflation}
                                        onSelectItem={_handleSelectItem} />

                                </View>
                            </View>

                            {/* put lumpsum amount now */}
                            <RadioGroup
                                data={LUMPSUM_SELECTION}
                                type={2}
                                label={"Do you wish to invest a lumpsum amount now?"}
                                addMargin={true}
                                selectedItem={selectLumpsum}
                                onSelectItem={_handleSelectItem} />

                            {/* lumpsum amount card */}
                            {
                                (selectLumpsum == 1) &&
                                <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop24, Styles.marginHorizontal16]}>
                                    {/* cost of house */}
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

                            <View style={[Styles.marginBottom50]} />
                        </ScrollView>

                        {/* handle calculation button */}
                        <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                            <PrimaryButton label={"Calculate"}
                                loading={apiLoading}
                                onPress={() => _handleCalculation()} />
                        </View>
                    </KeyboardAvoidingView>
            }
        </SafeAreaView>
    )
}