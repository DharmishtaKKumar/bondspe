
/*
 * File : personal-finance.js
 * Description :  Details about the financial stability of the customer
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, FlatList, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { KYCStepProgressCard } from "../../Components/Cards";
import { RadioGroup, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { CustomerSlider } from "../../Components/FormElement";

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

    const [selectedAnnualIncome, setSelectedAnnualIncome] = useState(INCOME_RADIO_DATA[0].id);
    const [outStandingLoanStatus, setOutStandingLoanStatus] = useState(OUTSTANDING_RADIO_DATA[1].id);
    const [emergencyFundStatus, setEmergencyFundStatus] = useState(OUTSTANDING_RADIO_DATA[0].id);
    const [emergencyTimePeriod, setEmergencyTimePeriod] = useState(6);
    const [monthlySavings, setMonthlySavings] = useState(INCOME_SAVINGS_RADIO_DATA[0].id);
    const [relativesDependented, setRelativesDependented] = useState(DEPENDENT_RELATIVES_RADIO_DATA[0].id);


    // Handle - annual income
    const _handleSelectAnnualIncome = (item) => {
        setSelectedAnnualIncome(item);
    };

    // Handle - outstanding loans status
    const _handleSelectOutStandingLoan = (item) => {
        setOutStandingLoanStatus(item);
    };

    // Handle - Emergency fund
    const _handleSelectEmergencyFund = (item) => {
        setEmergencyFundStatus(item);
    };

    // Handle - monthly saving
    const _handleSelectMonthlySavings = (item) => {
        setMonthlySavings(item);
    };

    // Handle - relatives are financially dependent status
    const _handleDependentedRelativesStatus = (item) => {
        setRelativesDependented(item);
    };

    const _handleSlider = (val, type) => {
        setEmergencyTimePeriod(val);
    }

    // Handle - on continue
    const _handleContinue = () => {
        // console.log('save and continue ==>', `{
        //     selected Annual Income : ${selectedAnnualIncome},
        //     outStanding Loan Status : ${outStandingLoanStatus},
        //     emergency Fund Status : ${emergencyFundStatus} ${emergencyFundStatus === 1 && emergencyTimePeriod}
        //     monthly Savings : ${monthlySavings},
        //     relatives Dependented : ${relativesDependented},
        // }`);
        navigation.navigate('riskAssessment');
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

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop16]}
                        title={'Personal and financial status'}
                        bottom={8} />

                    {/* annual income */}
                    <RadioGroup label={'What is your annual income*'} 
                        data={INCOME_RADIO_DATA}
                        marginTop={1}
                        numColumns={2}
                        hasPrefix={true}
                        prefixValue={'1. '}
                        selectedItem={selectedAnnualIncome}
                        wrapperStyle={[Styles.marginTop4]}
                        itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                        textStyle={[Styles.InterMedium]}
                        onSelectItem={_handleSelectAnnualIncome}/>
                    
                    {/* outstanding loans */}
                    <RadioGroup hasPrefix={true}
                        prefixValue={'2. '}
                        label={'Do you have any outstanding loans?*'} 
                        data={OUTSTANDING_RADIO_DATA}
                        numColumns={2}
                        selectedItem={outStandingLoanStatus}
                        itemStyle={[Styles.minWidth64, Styles.marginTop8, Styles.marginBottom8, Styles.alignItemsCenter]}
                        textStyle={[Styles.InterMedium]}
                        onSelectItem={_handleSelectOutStandingLoan}/>
                    
                    <RadioGroup hasPrefix={true}
                        prefixValue={'3. '}
                        label={'Do you have an emergency fund? If so how many months worth of expenses have you set aside? *'} 
                        data={OUTSTANDING_RADIO_DATA}
                        numColumns={2}
                        selectedItem={emergencyFundStatus}
                        itemStyle={[Styles.minWidth64, Styles.marginTop8, Styles.marginBottom8]}
                        textStyle={[Styles.InterMedium]}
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
                                    min={1}
                                    max={24}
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
                        label={'How much of your income do you save every month?'} 
                        data={INCOME_SAVINGS_RADIO_DATA}
                        numColumns={2}
                        selectedItem={monthlySavings}
                        wrapperStyle={[Styles.marginTop24]}
                        itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                        textStyle={[Styles.InterMedium]}
                        onSelectItem={_handleSelectMonthlySavings}/>
                    
                    {/* relatives are financially dependent */}
                    <RadioGroup hasPrefix={true}
                        prefixValue={'5. '}
                        label={'How many relatives are financially dependent on you?'} 
                        data={DEPENDENT_RELATIVES_RADIO_DATA}
                        numColumns={2}
                        selectedItem={relativesDependented}
                        itemStyle={[Styles.flex50, Styles.marginTop8, Styles.marginBottom8]}
                        textStyle={[Styles.InterMedium]}
                        onSelectItem={_handleDependentedRelativesStatus}/>
                    
                    {/* save button */}
                    <View style={[Styles.marginBottom24, Styles.marginHorizontal16, Styles.marginTop32]}>
                        <PrimaryButton label={"Save & continue"}
                            loading={false}
                            isDisabled={false}
                            onPress={_handleContinue} />
                    </View>
              
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}