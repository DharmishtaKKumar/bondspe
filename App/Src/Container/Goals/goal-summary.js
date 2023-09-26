

/* File : home.js
 * Description : home goal file
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, FlatList, ScrollView, Fragment } from "react-native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../../Navigator/Tab";
import { AmountTextInput, CustomerSlider } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { _formatToRupees } from "../../../Helper/converter";
import SplashScreen from "react-native-splash-screen";

// fund allocation data
const FUND_ALLOCATION_DATA = [
    {
        id: 1,
        fundname: 'Franklin India Flexi cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
    {
        id: 2,
        fundname: 'Union Flexi Cap Fund Direct Growth',
        allocation: '25%',
        amount: '25000'
    },
    {
        id: 3,
        fundname: 'Franklin India Flexi cap Fund Direct Growth',
        allocation: '15%',
        amount: '15000'
    },
    {
        id: 4,
        fundname: 'Franklin India Flexi cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
    {
        id: 5,
        fundname: 'Franklin India Flexi cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
]

export default function GoalSummary(props) {

    // useRef variables 
    const sipAmountRef = useRef();
    const lumpsumAmountRef = useRef();

    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
        console.log('props.route.params?.token ::=>', props.route.params.riskprofile)
    }, []);

    // useState variables
    const [riskProfile, setRiskProfile] = useState(props.route.params.riskprofile)
    const [sipAmount, setSipAmount] = useState('');
    const [sipAmountError, setSipAmountError] = useState('');
    const [lumpsumAmount, setLumpsumAmout] = useState('');
    const [lumpsumAmountError, setLumpsumAmoutError] = useState('');
    const [tenure, setTenure] = useState(1);
    const [type, setType] = useState(2);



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
        console.log('handle calculation');
    }

    // handle profile risk 
    function _handleProfileRisk() {
        console.log('handle profile risk');
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* custom header */}
                    <CustomHeader type={1} />
                    <View style={[Styles.paddingHorizontal16]}>

                        {/* home goal card */}
                        <View style={[Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop16]}>
                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                <Image source={require('../../../Assets/images/home_goal.png')}
                                    resizeMode="contain"
                                    style={[Styles.heightWidth44]} />

                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                    Life goal: Home
                                </Text>
                            </View>

                            {(riskProfile) &&
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.marginTop16]}>
                                    Recommended SIP amount
                                </Text>
                            }
                            <Text style={[Styles.fontSize14, Styles.colorBlack, (riskProfile) ? [Styles.marginTop4, Styles.poppinsRegular] : [Styles.poppinsMedium, Styles.marginTop8]]}>
                                Lorem Ipsum is simply dummy text of the
                                suggest a monthly SIP amount,
                            </Text>
                            <Text style={[Styles.interSemiBold, Styles.fontSize24, Styles.colorBlue, Styles.marginTop8, Styles.lineHeight28]}>
                                ₹
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize24, Styles.lineHeight28,]}>{_formatToRupees(5000)}</Text>
                                {(riskProfile) &&
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.colorLiteLightGrey]}>
                                        /per month
                                    </Text>}

                            </Text>
                        </View>

                        {/* check now profile rise */}

                        {(!riskProfile) &&
                            <View style={[Styles.backgroundColorLavenderBlush, Styles.borderRadius16, Styles.marginTop28]}>
                                <View style={[Styles.row, Styles.spaceBetween,]}>
                                    <View style={[Styles.marginTop16, Styles.marginLeft16]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight19, Styles.colorBlack]}>
                                            What's your risk profile
                                        </Text>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLightBlack,
                                        Styles.marginTop4, Styles.width193]}>
                                            Import & manage your external portfolio in just 5 minutes.
                                        </Text>

                                        {/* handle profile risk button */}
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={_handleProfileRisk}
                                            style={[Styles.height30, Styles.width99, Styles.borderRadius16, Styles.backgroundColorBlue, Styles.alignItemsCenter,
                                            Styles.justifyCenter, Styles.marginTop24, Styles.marginBottom16]}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorWhite, Styles.textAlignCenter]}>
                                                Check now
                                            </Text>
                                        </TouchableOpacity>


                                    </View>
                                    <Image source={require('../../../Assets/images/profile_risk.png')}
                                        resizeMode="contain"
                                        style={[Styles.width118, Styles.height107, Styles.marginRight4, Styles.marginTopMinus60]} />
                                </View>
                            </View>

                        }


                        {/* sip and lumpsum amount input*/}
                        <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginTop16, Styles.paddingVertical16, (riskProfile) ? Styles.marginBottom16 : Styles.marginBottom40]}>
                            <View style={[Styles.paddingHorizontal16]}>

                                {/* sip amout */}
                                <AmountTextInput id={'sipamount'}
                                    label={'Monthly SIP amount'}
                                    placeHolder={'5000'}
                                    value={sipAmount}
                                    error={sipAmountError}
                                    inputRef={sipAmountRef}
                                    selectionColor={COLORS.GREY}
                                    keyboardType={'number-pad'}
                                    maxLength={7}
                                    returnKeyType={'done'}
                                    onChangeText={(value) => {
                                        setSipAmount(value);
                                    }} />
                                <AmountTextInput id={'lumpsumamount'}
                                    label={'Lumpsum amount'}
                                    placeHolder={'5000'}
                                    value={lumpsumAmount}
                                    error={lumpsumAmountError}
                                    inputRef={lumpsumAmountRef}
                                    selectionColor={COLORS.GREY}
                                    keyboardType={'number-pad'}
                                    maxLength={7}
                                    returnKeyType={'done'}
                                    onChangeText={(value) => {
                                        setLumpsumAmout(value);
                                    }} />

                                <View style={[Styles.row, Styles.spaceBetween]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                        {'Tenure'}
                                    </Text>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                        {tenure}Y
                                    </Text>
                                </View>
                                <CustomerSlider
                                    min={1}
                                    max={25}
                                    values={[tenure]}
                                    type={1}
                                    sliderLength={CONSTANTS.Width295}
                                    step={0.5}
                                    showMinMaxLabel={true}
                                    onValuesChange={(value) => _handleSlider(value, 1)} />
                                {/* gender */}
                            </View>
                        </View>

                        {/* fund allocation card */}
                        {(riskProfile) &&
                            <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.marginBottom38]}>
                                <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, Styles.paddingVertical16]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, { flex: 6 }]}>
                                        Fund name
                                    </Text>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.textAlignCenter, { flex: 3 }]}>
                                        Allocation
                                    </Text>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.textAlignCenter, { flex: 3 }]}>
                                        Amount
                                    </Text>
                                </View>

                                <FlatList data={FUND_ALLOCATION_DATA}
                                    bounces={false}
                                    showsVerticalScrollIndicator={false}
                                    showsHorizontalScrollIndicator={false}
                                    horizontal={false}
                                    overScrollMode={'never'}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    renderItem={({ item }) => {

                                        return (
                                            <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, Styles.marginBottom16]}>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, { flex: 6 }]}>
                                                    {item.fundname}
                                                </Text>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter, { flex: 3 }]}>
                                                    {item.allocation}
                                                </Text>
                                                <Text style={[Styles.InterMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter, { flex: 3 }]}>
                                                    ₹
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack]}>
                                                        {_formatToRupees(item.amount)}
                                                    </Text>

                                                </Text>
                                            </View>
                                        )
                                    }} />

                            </View>
                        }
                    </View>

                    {/* handle calculation button */}
                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                        <PrimaryButton label={"Invest now"}
                            loading={null}
                            onPress={() => _handleCalculation()} />
                    </View>
                </ScrollView>



            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}