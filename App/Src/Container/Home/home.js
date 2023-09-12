

/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useEffect, useRef, useContext, Fragment } from 'react';
import { View, Text, Button, FlatList, ScrollView, SafeAreaView, KeyboardAvoidingView, Keyboard, TouchableOpacity, ImageBackground, Image } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import Config from "react-native-config";
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { useNavigation } from '@react-navigation/native';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle, CustomerSlider, AmountTextInput, CustomTextInput, RadioGroup } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { WelcomeModal } from '../../Components/Modal';
import { FundCard, GoalCard, FundCategoryCard, KYCStatusCard, InvestmentSummaryCard } from '../../Components/Cards';
import { AuthContext } from '../../../Navigator/route';
import { Statusbar } from '../../Components/Banner';
import { CustomTab, TabHeader, CustomHeader } from '../../../Navigator/Tab';
import { AmountChip } from '../../Components/Chip';



// tab bar data 
const TAB_DATA = [
    { id: 0, label: 'SIP' },
    { id: 1, label: 'Lumpsum' },
];


// fund data
const FUND_DATA = [
    {
        id: 1,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: ' ₹25,000',
        invested: ' ₹16,000',
        returns: ' 53.02 +0.9%',
        xirr: '  7.98%'
    },
    {
        id: 2,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: ' ₹25,000',
        invested: ' ₹16,000',
        returns: ' 53.02 +0.9%',
        xirr: '  7.98%'
    },
    {
        id: 3,
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        current: ' ₹25,000',
        invested: ' ₹16,000',
        returns: ' 53.02 +0.9%',
        xirr: '  7.98%'
    },
    {
        id: 4,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: ' ₹25,000',
        invested: ' ₹16,000',
        returns: ' 53.02 +0.9%',
        xirr: '  7.98%'
    },
];

// goal data
const GOAL_DATA = [
    {
        id: 0,
        imageUrl: require('../../../Assets/images/retirement.png'),
        goal: 'retirement'
    },
    {
        id: 1,
        imageUrl: require('../../../Assets/images/studies.png'),
        goal: 'studies'
    },
    {
        id: 2,
        imageUrl: require('../../../Assets/images/house.png'),
        goal: 'house'
    }
];


// fund category data
const FUND_CATEGORY_DATA = [
    {
        id: 0,
        imageUrl: require('../../../Assets/images/largcap.png'),
        category: "largcap"
    },
    {
        id: 1,
        imageUrl: require('../../../Assets/images/midcap.png'),
        category: "midcap"
    },
    {
        id: 2,
        imageUrl: require('../../../Assets/images/smallcap.png'),
        category: "smallcap"
    },
    {
        id: 3,
        imageUrl: require('../../../Assets/images/other.png'),
        category: "other"
    }
];


export default function Home() {


    // navigation variable
    const navigation = useNavigation();

    // useRef variables
    const sipRef = useRef();
    const selectTabRef = useRef(0);

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [sip, setSip] = useState(0);
    const [sipError, sipSetError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [tenure, setTenure] = useState(1);
    const [annualStep, setAnnualStep] = useState(1);
    const [amount, setAmount] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);
    const [totalReturn, setTotalReturn] = useState(0);
    const [selectedTab, setSelectedTab] = useState(0);
    const [selectedItem, setSelectedItem] = useState(1);


    // usecontext variable
    const { signOut } = useContext(AuthContext);

    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
    }, []);


    useEffect(() => {
        if (selectedTab == 0) {
            let monthly_investment = sip; // Monthly investment amount
            let annualInterestRatePercent = 10; // Annual interest rate
            let years = tenure; // Number of years
            let stepUpRatePercent = annualStep; // Annual step-up rate
            let inflationRatePercent = 0; // Annual inflation rate
            _calculateSip(monthly_investment, annualInterestRatePercent, years, stepUpRatePercent, inflationRatePercent);
        } else {
            // calculate lumsum
            _calculateLumsum();
        }
    }, [tenure, sip, annualStep]);


    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle sign out 
    function _handleSignout() {
        navigation.navigate('fundSummary');
        // signOut(true);
    }

    // add goal
    async function _addGoal(goalId) {
        app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        if (app_installation_status == null) {
            signOut(false);
        }
    }

    // calculate sip 
    function _calculateSip(monthly_investment, annual_interest_rate, years, stepup_rate, inflation_rate) {

        console.log("calculation sip ::=>", monthly_investment, annual_interest_rate, years, stepup_rate, inflation_rate);

        let future_value = 0;
        let monthly_rate = (annual_interest_rate / 12) / 100;
        let totalMonths = years * 12;

        for (let month = 1; month <= totalMonths; month++) {
            let adjusted_investment = monthly_investment * Math.pow(1 + stepup_rate / 100, Math.floor((month - 1) / 12));
            future_value += adjusted_investment;
            future_value *= (1 + monthly_rate);
            future_value /= (1 + inflation_rate / 100);
        }


        // calculate invested amount using annual step up
        let corpus = 0; // total invested amount
        let sip = monthly_investment; // SIP selected by customer
        let step_sip = stepup_rate; // step sip percentage
        let yearly_invested_sip = 0;
        for (let year = 1; year <= years; year++) {
            if (year != 1) {
                sip = sip + (sip * (step_sip / 100)); // updated sip value for selected year
            }
            yearly_invested_sip = sip * 12;
            corpus += yearly_invested_sip;
        }
        let total_investment = corpus;
        let total_return = future_value - total_investment;
        setAmount(future_value.toFixed(2));
        setTotalAmount(total_investment.toFixed(2));
        setTotalReturn(total_return.toFixed(2));

    }

    // calculate lumsum 
    function _calculateLumsum() {
        // let corpus = 0; // total invested amount
        // let sip = 1000; // SIP selected by customer
        // let step_sip = 10; // step sip percentage
        // let yearly_invested_sip = 0;
        // for (let year = 1; year <= target_year; year++) {
        //     if (year != 1) {
        //         sip = sip + (sip * (step_sip / 100)); // updated sip value for selected year
        //     }
        //     yearly_invested_sip = sip * 12;
        //     corpus += yearly_invested_sip;
        // }
    }

    // handle annual step
    function _handleSlider(step, type) {
        if (type == 1) {
            setAnnualStep(step);
        } else {
            setTenure(step);
        }

    }


    // handle goal navigation
    function _handleGoalNavigation() {
        navigation.navigate('lifegoals');
    }

    // handle selected tab
    function _handleSelectTab(id) {
        selectTabRef.current = id;
        setSelectedTab(id);
        setTotalAmount(0)
        setSip(0);
        setAmount(0);
        setTotalReturn(0);
        Keyboard.dismiss();
    }


    // handle radio selected item
    function _handleSelectItem(id) {
        setSelectedItem(id)
    }

    // tab component
    const Tab = () => {
        return (
            <View key={index}
                style={[Styles.marginRight24, Styles.justifyCenter]}>
                {/* tab item */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    disabled={selectedTab == item.id}
                    hitSlop={{ top: CONSTANTS.Width16, bottom: CONSTANTS.Width16 }}
                    onPress={() => _onPressTab(item.id)}>
                    <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight18, Styles.marginBottom14, (item.id != selectedTab) ? Styles.colorLiver : Styles.colorBlue]}>
                        {item.label}
                    </Text>
                </TouchableOpacity>
                {
                    (item.id == selectedTab) &&
                    <View style={[Styles.backgroundColorBlue, Styles.positionAbsoluteBottom, Styles.height2, Styles.fullWidth]} />
                }
            </View>
        )
    }

    // handle navigation
    function _handleKyc(){
        navigation.navigate('verifypan');
    }
    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'never'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* tab header */}
                    <TabHeader />

                    {/* your investment */}
                    <View style={[Styles.marginTop24]}>
                        <SectionTitle title={'Your investments'} />
                        <View style={[Styles.paddingHorizontal16]}>

                            {/* investment summary card */}
                            <InvestmentSummaryCard />
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginTop16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                    See details
                                </Text>
                                <Icon name={'back-arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </TouchableOpacity>
                        </View>

                    </View>

                    {/* invest life goals */}
                    <View style={[Styles.marginTop24]}>

                        <SectionTitle title={'Invest in life goals'} />

                        <View style={[Styles.paddingHorizontal16]}>

                            {/* goal card */}
                            <GoalCard data={GOAL_DATA}
                                onSelectGoal={_addGoal} />

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleGoalNavigation}
                                style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                    See all
                                </Text>
                                <Icon name={'back-arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* explore top funds */}
                    <View style={[Styles.marginTop24]}>
                        <SectionTitle title={'Explore top fund’s'} />
                        <View style={[Styles.paddingHorizontal16]}>
                            <FlatList data={FUND_DATA}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                showsHorizontalScrollIndicator={false}
                                horizontal={true}
                                overScrollMode={'never'}
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item }) => {
                                    return (
                                        <FundCard data={item}
                                        type={2} />
                                    )
                                }} />

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginTop16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                    See all
                                </Text>
                                <Icon name={'back-arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* learn card */}
                    <View style={[Styles.borderRadius16, Styles.width328, Styles.marginHorizontal16, Styles.marginTop24, Styles.backgroundColorOrangeYellowLight]}>
                        <ImageBackground source={require('../../../Assets/images/learnbg.png')}
                            style={[]}>
                            <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.padding16,]}>
                                <Image source={require('../../../Assets/images/learnlogo.png')}
                                    style={[Styles.heightWidth48]} />
                                <View>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                                        Learn how index fund works
                                    </Text>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginTop4]}>
                                        Start your investment journey here
                                    </Text>
                                </View>
                                <Icon name={'back-arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </View>
                        </ImageBackground>
                    </View>

                    {/* kyc status */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                        <KYCStatusCard 
                        onPress={_handleKyc}/>
                    </View>

                    {/* spi/ lumpsum calculator */}
                    <View style={[Styles.marginTop24]}>
                        <SectionTitle title={'SIP/Lumpsum calculator'} />

                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginHorizontal16]} >

                            {/* custom tab bar */}
                            <CustomTab data={TAB_DATA}
                                selectedTab={selectTabRef.current}
                                onPress={_handleSelectTab} />

                            <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>


                                {/* sip input */}
                                <AmountTextInput id={(selectedTab == 0) ? 'sip' : 'lumpsum'}
                                    label={(selectedTab == 0) ? 'Monthly investment amount' : 'One time investment amount'}
                                    placeHolder={'50,000'}
                                    value={sip}
                                    error={sipError}
                                    editable={true}
                                    focusId={focusId}
                                    inputRef={sipRef}
                                    selectionColor={COLORS.GREY}
                                    keyboardType={'number-pad'}
                                    maxLength={7}
                                    returnKeyType={'done'}
                                    onFocus={() => _onFocusAnimation((selectedTab == 0) ? 'sip' : 'lumpsum')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => sipRef.current.blur()}
                                    onChangeText={(value) => {
                                        setSip(value);
                                    }} />

                                {/* annual step up slider */}
                                <Fragment>
                                    <View style={[Styles.row, Styles.spaceBetween]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                            Annual step up(%)
                                        </Text>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                            {annualStep}%
                                        </Text>
                                    </View>
                                    <CustomerSlider
                                        min={1}
                                        max={100}
                                        values={[annualStep]}
                                        type={1}
                                        sliderLength={CONSTANTS.Width295}
                                        step={1}
                                        onValuesChange={(value) => _handleSlider(value, 1)} />
                                </Fragment>

                                {/* tenure slider*/}
                                <Fragment>
                                    <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop16]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                            Tenure
                                        </Text>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                            {tenure}Y
                                        </Text>
                                    </View>
                                    <CustomerSlider
                                        min={1}
                                        max={15}
                                        values={[tenure]}
                                        type={2}
                                        sliderLength={CONSTANTS.Width295}
                                        step={1}
                                        onValuesChange={(value) => _handleSlider(value, 2)} />
                                </Fragment>

                                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginTop16]}>
                                    <View>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>Invested amount</Text>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginTop16]}>Est. returns</Text>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.marginTop16]}>Total value</Text>
                                    </View>
                                    <View>
                                        <Text style={[Styles.InterMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>₹
                                            <Text style={[Styles.poppinsMedium,]}> {totalAmount}</Text>
                                        </Text>
                                        <Text style={[Styles.InterMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack, Styles.marginTop16]}>₹
                                            <Text style={[Styles.poppinsMedium,]}> {totalReturn}</Text>
                                        </Text>
                                        <Text style={[Styles.InterMedium, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlue, Styles.marginTop16]}>₹
                                            <Text style={[Styles.poppinsMedium,]}> {amount}</Text></Text>
                                    </View>
                                </View>
                            </View>


                            <Fragment>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight18, Styles.marginTop32, Styles.paddingHorizontal16]}>
                                    Returns comparison
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.marginTop8, Styles.paddingLeft16]}>
                                    *The estimated returns are determined by analyzing {'\n'} the historical returns of the mutual funds.
                                </Text>
                                <View style={[Styles.row, Styles.spaceAround, Styles.alignItemsFlexEnd, Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop24]}>
                                    <View style={[Styles.center]}>
                                        <Text style={[Styles.InterMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                            ₹<Text style={[Styles.poppinsMedium]}>3.56 L</Text>
                                        </Text>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorSeeGreen, Styles.marginTop4]}>
                                            Avg. 14.5% returns
                                        </Text>
                                        <View style={[Styles.Width35, Styles.height84, Styles.backgroundColorGreen, Styles.marginTop4]} />
                                    </View>
                                    <View style={[Styles.center]}>
                                        <Text style={[Styles.InterMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                            ₹<Text style={[Styles.poppinsMedium]}>1.56 L</Text>
                                        </Text>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorSeeGreen, Styles.marginTop4]}>
                                            Avg. 14.5% returns
                                        </Text>
                                        <View style={[Styles.Width35, Styles.height43, Styles.backgroundColorLevenderMist, Styles.marginTop4]} />
                                    </View>
                                </View>
                                <View style={[Styles.row, Styles.spaceAround, Styles.marginTop8]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.paddingLeft16]}>
                                        Index funds
                                    </Text>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack]}>
                                        Other mutual funds
                                    </Text>
                                </View>

                                <View style={[Styles.marginTop32, Styles.paddingHorizontal16, Styles.marginBottom16]}>
                                    <PrimaryButton label={"Explore fund"}
                                        loading={apiLoading}
                                        onPress={() => _handleSignout()} />
                                </View>
                            </Fragment>

                        </View>

                    </View>

                    <View style={[Styles.width328, Styles.borderRadius16, Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginHorizontal16, Styles.marginTop24, Styles.marginBottom40, { backgroundColor: '#D9DBFF' }]}>
                        <View style={[Styles.Width194]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight18, Styles.colorBlack]}>
                                Import external portfolio
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLightBlack]}>
                                Import & manage your external portfolio in just 5 minutes.
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.borderRadius16, Styles.backgroundColorBlue, Styles.Width90, Styles.height30, Styles.marginTop24]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorWhite, Styles.paddingVertical8, Styles.textAlignCenter]}>
                                    Import
                                </Text>
                            </TouchableOpacity>
                        </View>
                        <View style={[Styles.marginTopMinus24]}>
                            <Image source={require('../../../Assets/images/cloud_money.png')}
                                resizeMode='contain'
                                style={[Styles.width104, Styles.height84,]} />
                        </View>
                    </View>


                    {/* welcome modal */}
                    {/* <WelcomeModal /> */}

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}