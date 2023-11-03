
/* File : emergency.js
 * Description : emergency goal file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message,react-redux
 * Version : v1.1
*/

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, Image, SafeAreaView, KeyboardAvoidingView, ScrollView } from "react-native";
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
import { ToastView } from '../../Components/Toast';
import { ActivityIndicators } from "../../Components/Activity-Indicator";



// inflation selection data
const INFLATION_SELECTION = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'NO'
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
        label: 'NO'
    },
]

export default function EmergencyFund(props) {

     // useSelector variable
     const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // navigation variable
    const navigation = useNavigation();

    // useRef variables 
    const emergencyRef = useRef();
    const lumpsumAmountRef = useRef();


    // useState variables
    const [goalId, setGoalId] = useState(props.route.params.goal_id);
    const [goalData, setGoalData] = useState('');
    const [focusId, setFocusId] = useState('');
    const [emergency, setEmergency] = useState(100000);
    const [emergencyError, setEmergencyError] = useState('');
    const [lumpsumAmount, setLumpsumAmount] = useState(5000);
    const [lumpsumAmountError, setLumpsumAmountError] = useState('');
    const [tenure, setTenure] = useState(1);
    const [selectInflation, setSelectInflation] = useState(1);
    const [selectLumpsum, setSelectLumpsum] = useState(1);
    const [pageLoading, setPageLoading] = useState(false);
    const [apiLoading, setApiLoading] = useState(false);
    // const [sip, setSip] = useState('');


    // initial get data
    useEffect(() => {
        setPageLoading(true);
        _getGoalDetail(goalId);
    }, [goalId]);

    // clear emergency error
    useEffect(() => {
        setEmergencyError('');
    }, [emergency]);

    // clear lumpsum amount error
    useEffect(() => {
        setLumpsumAmountError('');
    }, [lumpsumAmount]);

    // handle tenure step
    function _handleSlider(step, type) {
        setTenure(step);
    }

    // handle selected item 
    function _handleSelectItem(data, type) {
        if (type == 1) {
            setSelectInflation(data);
        } else {
            if (data == 2) {
                setLumpsumAmount(0);
            }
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
            if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED') {
                setApiLoading(true);
                _setGoalInvestment();
            } else {
                if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'SUBMITTED') {
                    Toast.show({ type: 'failure', text1: "Your KYC under verification. Resume investment once it is completed."});
                } else {
                    Toast.show({ type: 'failure', text1: "You haven't completed KYC. Verify KYC to start with investment"}); 
                }
            }    
        }
    }

    // validate field
    const validateField = () => {
        if (Number(emergency) === 0) {
            setEmergencyError('Target amount is required');
            return false;
        }
        if (selectLumpsum == 1) {
            if (Number(lumpsumAmount) === 0) {
                setLumpsumAmountError('Lumpsum amount is required');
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
            console.log('get goal response ::=>', JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data;
                setGoalData(data);
                setSelectInflation((data.admin_configured.meta_data.inflation_rate == 6) ? 1 : 2);
                if (Object.keys(data.user_configured).length != 0) {
                    setEmergency(data.user_configured.target_amount);
                    setTenure(data.user_configured.tenure);
                    setLumpsumAmount(data.user_configured.lumpsum);
                    setSelectInflation((data.admin_configured.meta_data.inflation_rate == 6) ? 1 : 2);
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
            "target_value": emergency,
            "lumpsum": {
                "amount": lumpsumAmount

            },
            "sip": {
                "amount":null,
                "step_sip": 1
            },
        }
        try {
            let response = await _setGoal(params);
            console.log('set goal response ::=>', JSON.stringify(response), params);
            if (response.status_code == 200) {
                setApiLoading(false);
                navigation.navigate('goalSummary', { goal_id: goalId });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }

        } catch (error) {
            Toast.show({ type: 'failure', text1: error })
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {

                        (pageLoading == true) ?
                            <Fragment>
                                <ActivityIndicators />
                            </Fragment>
                            :
                            <Fragment>
                                <View style={[Styles.paddingHorizontal16, Styles.marginTop4]}>
                                    {/* goal card */}
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                        <Image source={{ uri: goalData.admin_configured?.icon }}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth44]} />

                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                            Life goal: {goalData.admin_configured?.short_name}
                                        </Text>
                                    </View>

                                    {/* goal calculation card */}
                                    <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop16, Styles.paddingVertical16]}>
                                        <View style={[Styles.paddingHorizontal16]}>
                                            {/* target amount input */}
                                            <AmountTextInput id={'emergency_goal'}
                                                type={1}
                                                label={'Emergency amount*'}
                                                placeHolder={'1,00,000'}
                                                value={emergency}
                                                focusId={focusId}
                                                error={emergencyError}
                                                inputRef={emergencyRef}
                                                keyboardType={'number-pad'}
                                                maxLength={7}
                                                returnKeyType={'done'}
                                                onFocus={() => _onFocusAnimation('emergency_goal')}
                                                onEndEditing={() => _onBlurAnimation()}
                                                onChangeText={(value) => {
                                                    console.log('value ::=>', value);
                                                    setEmergency(value);
                                                }} />

                                            <View style={[Styles.row, Styles.spaceBetween]}>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                    {'Tenure'}
                                                </Text>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                    {(tenure == 1) ? tenure + 'Y' : tenure + 'Yrs'}
                                                </Text>
                                            </View>
                                            <CustomerSlider
                                                min={1}
                                                max={25}
                                                values={[tenure]}
                                                type={1}
                                                sliderLength={CONSTANTS.Width295}
                                                step={1}
                                                showMinMaxLabel={true}
                                                onValuesChange={(value) => _handleSlider(value, 1)} />
                                        </View>

                                        {/* inflation selection radio button */}
                                        <RadioGroup
                                            data={INFLATION_SELECTION}
                                            type={1}
                                            label={"Inflation adjusted amount(in 6%)"}
                                            selectedItem={selectInflation}
                                            onSelectItem={_handleSelectItem} />

                                    </View>
                                </View>

                                {/* lumpsum selection radio button */}
                                <RadioGroup
                                    data={LUMPSUM_SELECTION}
                                    type={2}
                                    label={"Are you wish to put a lumpsum amount now?"}
                                    addMargin={true}
                                    selectedItem={selectLumpsum}
                                    onSelectItem={_handleSelectItem} />


                                {
                                    (selectLumpsum == 1) &&
                                    <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop24, Styles.marginHorizontal16]}>

                                        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                            {/* lumpsum amount input */}
                                            <AmountTextInput id={'lumpsum_amount'}
                                                type={1}
                                                label={'Lumpsum amount'}
                                                placeHolder={'0'}
                                                value={lumpsumAmount}
                                                focusId={focusId}
                                                error={lumpsumAmountError}
                                                inputRef={lumpsumAmountRef}
                                                keyboardType={'number-pad'}
                                                maxLength={7}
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


                                {/* handle calculation button */}
                                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.marginTop56]}>
                                    <PrimaryButton label={"Calculate"}
                                        loading={apiLoading}
                                        onPress={() => _handleCalculation()} />
                                </View>
                            </Fragment>
                    }


                </ScrollView>

            </KeyboardAvoidingView>
            {/* toast view */}
            <ToastView />
        </SafeAreaView>
    )
}