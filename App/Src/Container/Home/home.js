

/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React, { useState, useEffect, useRef, useContext, Fragment } from 'react';
import { View, Text, Button, FlatList, ScrollView, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, ImageBackground, Image } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import Config from "react-native-config";
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { useNavigation } from '@react-navigation/native';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle, CustomerSlider, CustomTextInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { WelcomeModal } from '../../Components/Modal';
import { FundCard, GoalCard, FundCategoryCard, KYCStatusCard, InvestmentSummaryCard } from '../../Components/Cards';
import { AuthContext } from '../../../Navigator/route';
import { Statusbar } from '../../Components/Banner';

const FUND_DATA = [
    { id: 0 },
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 }
];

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
    const investmentRef = useRef();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [monthlyInvestment, setMonthlyInvestment] = useState(0);
    const [investmentError, setInvestmentError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [tenure, setTenure] = useState(1);
    const [annualStep, setAnnualStep] = useState(1);
    const [amount, setAmount] = useState(0);


    // usecontext variable
    const { signOut } = useContext(AuthContext);

    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
    }, []);


    useEffect(() => {
        let interest_rate = 8.5;
        let monthly_interest_rate = interest_rate / 12 / 100;
        let total_month = tenure * 12;
        _calculateSip(monthlyInvestment, monthly_interest_rate, total_month);
    }, [tenure, monthlyInvestment]);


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
        signOut(true);
    }

    // add goal
    async function _addGoal(goalId) {
        console.log('goal id ::=>', goalId);
        app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        console.log('app_installation_status ::=>', app_installation_status);
        if (app_installation_status == null) {
            signOut(false);
        }
    }

    // calculate sip 
    function _calculateSip(tenure, monthly_interest_rate, total_month) {
        const futureAmount = tenure * ((Math.pow(1 + monthly_interest_rate, total_month) - 1) / monthly_interest_rate) * (1 + monthly_interest_rate);
        setAmount(futureAmount);
    }

    // handle annual step
    function _handleAnnualStep(step) {
        setAnnualStep(step);
    }

    // handle tenure
    function _handleTenure(tenure) {
        setTenure(tenure);
    }

    // handle goal navigation
    function _handleGoalNavigation() {
        navigation.navigate('lifegoals');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={Styles.flexGrowOne}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* status bar */}
                    <Statusbar />

                    {/* your investment */}
                    <Fragment>
                        <SectionTitle title={'Your investments'} />
                        <View style={[Styles.paddingHorizontal16]}>
                            <InvestmentSummaryCard />
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginTop16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                    See details
                                </Text>
                                <Icon name={'back_arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </TouchableOpacity>
                        </View>

                    </Fragment>

                    {/* invest life goals */}
                    <SectionTitle title={'Invest in life goals'} />
                    <View style={[Styles.paddingHorizontal16]}>
                        <FlatList data={GOAL_DATA}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item }) => {
                                return (
                                    <GoalCard data={item}
                                        onSelectGoal={_addGoal} />
                                )
                            }} />
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleGoalNavigation}
                            style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                See all
                            </Text>
                            <Icon name={'back_arrow'}
                                color={COLORS.BLACK}
                                style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                        </TouchableOpacity>
                    </View>

                    {/* explore top funds */}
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
                                    <FundCard data={item} />
                                )
                            }} />

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.paddingTop16]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                See all
                            </Text>
                            <Icon name={'back_arrow'}
                                color={COLORS.BLACK}
                                style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                        </TouchableOpacity>
                    </View>

                    {/* learn card */}
                    <View style={[Styles.borderRadius16, Styles.width328, Styles.marginHorizontal16, Styles.marginTop24, { backgroundColor: '#F7F2CA' }]}>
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
                                <Icon name={'back_arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </View>
                        </ImageBackground>

                    </View>


                    {/* index fund categories */}
                    <SectionTitle title={'Index fund categories'} />
                    <View style={[Styles.paddingHorizontal16]}>
                        <FlatList data={FUND_CATEGORY_DATA}
                            columnWrapperStyle={[Styles.spaceBetween]}
                            numColumns={2}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            contentContainerStyle={[Styles.flexOne]}
                            renderItem={({ item }) => {
                                return (
                                    <FundCategoryCard data={item} />
                                )
                            }} />
                    </View>

                    {/* kyc status */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop8]}>
                        <KYCStatusCard />
                    </View>

                    {/* spi/ lumpsum calculator */}
                    <SectionTitle title={'SIP/Lumpsum calculator'} />
                    <View style={[Styles.backgroundColorSkyBlue, Styles.borderRadius16, Styles.marginHorizontal16, Styles.padding16]} >
                        <CustomTextInput id={'investment'}
                            label={'Monthly investment amount'}
                            placeholder={'0000'}
                            value={monthlyInvestment}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={investmentRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('investment')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => investmentRef.current.focus()}
                            returnKeyType={'next'}
                            keyboardType={'numeric'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={investmentError}
                            onChangeText={text => {
                                setMonthlyInvestment(text);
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
                                min={CONSTANTS.Width1}
                                max={CONSTANTS.Width10}
                                sliderLength={CONSTANTS.Width328}
                                step={1}
                                onValuesChange={_handleAnnualStep} />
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
                                min={CONSTANTS.Width1}
                                max={CONSTANTS.Width10}
                                sliderLength={295}
                                step={1}
                                onValuesChange={_handleTenure} />
                        </Fragment>

                        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginTop16]}>
                            <View>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>Invested amount</Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginTop16]}>Est. returns</Text>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.marginTop16]}>Total value</Text>
                            </View>
                            <View>
                                <Text style={[Styles.InterMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>₹
                                    <Text style={[Styles.poppinsMedium,]}>50,0000</Text>
                                </Text>
                                <Text style={[Styles.InterMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack, Styles.marginTop16]}>₹
                                    <Text style={[Styles.poppinsMedium,]}>50,0000</Text>
                                </Text>
                                <Text style={[Styles.InterMedium, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlue, Styles.marginTop16]}>₹
                                    <Text style={[Styles.poppinsMedium,]}>{amount.toFixed(2)}</Text></Text>
                            </View>
                        </View>
                    </View>



                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton label={"Sign out"}
                            loading={apiLoading}
                            onPress={() => _handleSignout()} />
                    </View>

                    {/* welcome modal */}
                    {/* <WelcomeModal /> */}

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}