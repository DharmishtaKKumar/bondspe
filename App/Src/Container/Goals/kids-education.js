
/* File : kids-education.js
 * Description : kids education goal file
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, SafeAreaView, KeyboardAvoidingView, ScrollView } from "react-native";
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { AmountTextInput, CustomerSlider, RadioGroup } from "../../Components/FormElement";
import { AmountChip } from "../../Components/Chip";
import { PrimaryButton } from "../../Components/Button";
import SplashScreen from "react-native-splash-screen";


// gender data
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

export default function KidsEducationGoal(props) {
    // navigation variable
    const navigation = useNavigation();

    // useRef variables 
    const educationCostRef = useRef();
    const lumpsumAmountRef = useRef();

    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
    }, []);

    // useState variables
    const [goalId, setGoalId] = useState(props.route.params.goal_id);
    const [focusId, setFocusId] = useState('');
    const [educationCost, seteducationCost] = useState(100000);
    const [educationCostError, setEducationCostError] = useState('');
    const [lumpsumAmount, setLumpsumAmout] = useState(5000);
    const [lumpsumAmountError, setLumpsumAmoutError] = useState('');
    const [tenure, setTenure] = useState(1);
    const [selectInflation, setSelectInflation] = useState(1);
    const [selectLumpsum, setSelectLumpsum] = useState(1);


    // handle tenure step
    function _handleSlider(step, type) {
        setTenure(step);
    }

    // handle selected item 
    function _handleSelectItem(data, type) {
        if (type == 1) {
            setSelectInflation(data);
        } else {
            setSelectLumpsum(data);
        }
    }

    // handle amount selection
    function _handleAmount(amount) {
        setLumpsumAmout(amount);
    }

    // handle calculation
    function _handleCalculation() {
        navigation.navigate('goalSummary', {
            data: [{
                goalName: 'Kids education',
                sipAmount: educationCost,
                lumpsumAmount: lumpsumAmount,
                inflation: selectInflation,
                tenure: tenure,
                riskProfile: true,
                goalId: goalId
            }]
        });

    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };


    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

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


                    <View style={[Styles.paddingHorizontal16, Styles.marginTop4]}>
                        {/* home goal card */}
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                            <Image source={require('../../../Assets/images/home_goal.png')}
                                resizeMode="contain"
                                style={[Styles.heightWidth44]} />

                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                Life goal: Kids education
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
                                    maxLength={7}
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
                                {/* gender */}
                            </View>
                            <RadioGroup
                                data={INFLATION_SELECTION}
                                type={1}
                                label={"Inflation adjusted amount(in 6%)"}
                                selectedItem={selectInflation}
                                onSelectItem={_handleSelectItem} />

                        </View>
                    </View>

                    {/* put lumpsum amount now */}
                    <RadioGroup
                        data={LUMPSUM_SELECTION}
                        type={2}
                        label={"Are you wish to put a lumpsum amount now?"}
                        addMargin={true}
                        selectedItem={selectLumpsum}
                        onSelectItem={_handleSelectItem} />

                    {/* lumpsum amout card */}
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
                                    maxLength={7}
                                    returnKeyType={'done'}
                                    onFocus={() => _onFocusAnimation('lumpsum_amount')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onChangeText={(value) => {
                                        setLumpsumAmout(value);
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
                            loading={null}
                            onPress={() => _handleCalculation()} />
                    </View>
                </ScrollView>

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}