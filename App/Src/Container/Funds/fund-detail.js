
/* File : fund-detail.js
 * Description :  fund detail screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, SafeAreaView, Image, ScrollView, Dimensions, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Accordion from 'react-native-collapsible/Accordion';

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { SectionTitle, CustomTextInput, CustomerSlider } from "../../Components/FormElement";
import { CustomHeader, CustomTab } from '../../../Navigator/Tab';
import { PrimaryButton } from "../../Components/Button";
import { FundMangerModal } from "../../Components/Modal";
import { AreaChart } from "../../Components/Chart";
import { CalculatorCard, FundCard } from "../../Components/Cards";
import { Chip } from "../../Components/Chip";
import { Calculator } from '../../Components/Calculator';
import { Statusbar } from "../../Components/Banner";

// tab bar data 
const TAB_DATA = [
    { id: 0, label: 'SIP' },
    { id: 1, label: 'Lumpsum' },
];

const FUNDTAB_DATA = [
    {
        id: 0,
        label: 'Holdings'
    },
    {
        id: 1,
        label: 'Sector'
    },
];

const HOLDINGS = [
    {
        id: 1,
        name: 'ITC Ltd',
        assest: '9.39%'
    },
    {
        id: 2,
        name: 'Jindal stainless Ltd',
        assest: '9.39%'
    },
    {
        id: 3,
        name: 'IRB Infrastructure developers Ltd',
        assest: '9.39%'
    },
    {
        id: 4,
        name: 'Punjab National Bank',
        assest: '9.39%'
    },
    {
        id: 5,
        name: 'RBL Bank Ltd',
        assest: '9.39%'
    },
];

const SECTORS = [
    {
        id: 1,
        name: 'Financial services',
        assest: '6.39%'
    },
    {
        id: 2,
        name: 'Technology',
        assest: '7.39%'
    },
    {
        id: 3,
        name: 'Energy',
        assest: '8.39%'
    },
    {
        id: 4,
        name: 'Consumer defensive',
        assest: '9.39%'
    },
    {
        id: 5,
        name: 'Industrial',
        assest: '10.39%'
    },

];

const FUNDMANAGER = [
    {
        name: 'Vasav sahgal',
        date: ' Oct 2022 - Present'
    },
    {
        name: 'Vasav sahgal',
        date: ' Nov 2022 - Present'
    }
]


export default function FundDetail(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [fundData, setFundData] = useState(props.route.params?.data);
    const [selectedTab, setSelectedTab] = useState(0);
    const [monthlyInvestment, setMonthlyInvestment] = useState(0);
    const [investmentError, setInvestmentError] = useState('');
    const [tenure, setTenure] = useState(1);
    const [annualStep, setAnnualStep] = useState(1);
    const [amount, setAmount] = useState(0);
    const [chartFilterData, setChartFilterData] = useState([]);
    const [focusId, setFocusId] = useState('');
    const [activeSection, setActiveSection] = useState([]);
    const [detailsData, setDetailsData] = useState([1]);
    const [fundMangerModalVisible, setFundMangerModalVisible] = useState(false);
    const [chartData, setChartData] = useState(props.data);
    const [chartFilterId, setChartFilterId] = useState(null);
    const [apiLoading, setApiLoading] = useState(false);


    // useRef variables
    const investmentRef = useRef();
    const scrollRef = useRef();
    const yPosition = useRef(0);

    useEffect(() => {
        console.log('this id data :=>', props.route.params?.data);
    }, [props.route.params?.data]);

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

    const _handleFundMangerModalVisible = (status) => {
        setFundMangerModalVisible(status);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    const _handleGoBack = () => {
        navigation.goBack();
    }

    // handling accordion
    const _updateAccordion = (section) => {
        setActiveSection(section);
    }

    const _handleAccordionHeader = (section, is_active) => {
        if (is_active == true) {
            setActiveSection([]);
        } else {
            setActiveSection([section - 1]);
            let height = Dimensions.get('window').height;
            let scroll_height = height * 0.65;           // programmatically scrolling the scrollview to avoid flickering
            scrollRef.current.scrollTo({ y: yPosition.current + scroll_height, animated: true });
        }
    }

    const _handleScroll = (event) => {
        let { y } = event.nativeEvent.contentOffset;
        yPosition.current = y;
    }

    // handle selected tab
    function _handleSelectTab(id) {
        setSelectedTab(id);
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

    const _handleChartFilter = (id) => {
        setChartFilterId(id);
    }

    const _handleInvest = () => {
        navigation.navigate('fundSummary');
    }

    //INLINE component 
    const FundDetail = (props) => {
        return (
            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.borderRadius16]}>
                <View style={[Styles.width140]}>
                    <View style={[Styles.column]}>

                        {
                            props.type == 2 ?
                                <View>
                                    <Image source={require("../../../Assets/images/high_risk.png")}
                                        style={[Styles.Width44, Styles.height22]} />

                                    <Text style={[Styles.fontSize10, Styles.lineHeight21, Styles.poppinsMedium, Styles.colorRed]}>
                                        {props.value}
                                    </Text>
                                </View>

                                :
                                <View>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        {props.title}
                                    </Text>
                                    <View style={[Styles.row]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.InterMedium, Styles.colorBlack]}>
                                            {/* ₹ */} {props.symbol}
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                            {props.value}
                                        </Text>
                                    </View>
                                </View>
                        }
                    </View>
                </View>
            </View>
        )
    }

    //INLINE component for accordion header
    const _renderHeader = (section, _, is_active) => {
        return (
            <View>
                <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingTop16, Styles.spaceBetween]}
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleAccordionHeader(section, is_active)}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        Other details
                    </Text>

                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width24}
                        style={[Styles.colorBlack]} />
                </TouchableOpacity>

                {
                    (is_active == true) ?
                        null
                        :
                        < View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.paddingTop16]} />}
            </View>

        )
    }


    // INLINE component - accordion content
    const _renderContent = () => {
        return (
            // Fund portfolio
            <View style={[Styles.paddingTop24, Styles.paddingBottom24, Styles.paddingHorizontal16]}>
                <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                    Fund portfolio
                </Text>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginTop12]}>
                    <CustomTab data={FUNDTAB_DATA}
                        selectedTab={selectedTab}
                        onPress={_handleSelectTab} />

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop10, Styles.paddingHorizontal16, Styles.marginBottom16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Name
                        </Text>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            % Assets
                        </Text>
                    </View>

                    <View>
                        <FlatList
                            data={(selectedTab == 0) ? HOLDINGS : SECTORS}
                            renderItem={({ item }) =>
                                <View style={[Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                        {item.name}
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                        {item.assest}
                                    </Text>
                                </View>
                            }
                            keyExtractor={(item) => item.id}
                        />
                    </View>
                </View>

                {/* fund manager */}
                <View style={[Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                        Fund Managers
                    </Text>

                    <View style={[Styles.paddingTop16, Styles.marginTop16, Styles.paddingHorizontal16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                        {
                            FUNDMANAGER.map((item, index) => {
                                return (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handleFundMangerModalVisible(true)}
                                        style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16]}>
                                        <View style={[Styles.column]}>
                                            <Text style={[Styles.fontSize14, Styles.paddingBottom4, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack]}>
                                                {/* Vasav sahgal */} {item.name}
                                            </Text>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorLightBlack]}>
                                                {/* Oct 2022 - Present */} {item.date}
                                            </Text>
                                        </View>
                                        <Icon name={'child-arrow'}
                                            size={CONSTANTS.Width24}
                                            style={[Styles.colorBlack, Styles.transForm270]} />
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}
                ref={scrollRef}
                onScroll={_handleScroll}
                scrollToOverflowEnabled={true}
                contentContainerStyle={[activeSection.length == 0]}
                style={[Styles.flexOne]}>

                <View style={[Styles.marginTop4]}>

                    {/* fund card */}
                    <View style={[Styles.paddingHorizontal16]}>
                        <View style={[Styles.backgroundColorSkyBlue, Styles.borderRadius16]}>
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                                {/* image */}
                                <Image source={require('../../../Assets/images/birla.png')}
                                    style={[Styles.heightWidth48, Styles.alignSelfFlexStart]}
                                    resizeMode='contain' />
                                <View style={[Styles.paddingLeft14, Styles.flexOne]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.alignItemsCenter]}>
                                        {(fundData) ? fundData.fundName : 'Aditya Birla Sun Life Digital India Fund Direct Growth'}
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.row, Styles.paddingTop8, Styles.paddingBottom14, Styles.paddingLeft70]}>
                                <Chip
                                    name={'Equity'}
                                    disabled={true} />
                                <View style={[Styles.marginLeft8]}>
                                    <Chip
                                        name={'Small cap'}
                                        disabled={true} />
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* area chart */}
                    <View>
                        <AreaChart
                            filterId={chartFilterId}
                            filterData={chartFilterData}
                            handleFilter={_handleChartFilter} />
                    </View>

                    {/* fund detail card */}
                    <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack, Styles.paddingBottom8]}>
                            Fund details
                        </Text>
                        <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                            <View style={[Styles.row]}>
                                <FundDetail title={'NAV (24 Jun 2023)'}
                                    symbol={`₹`}
                                    value={`256`} />
                                <FundDetail title={'Fund size'}
                                    symbol={`₹`}
                                    value={`580 Cr`} />
                            </View>
                            <View style={[Styles.row]}>
                                <FundDetail title={'Min SIP'}
                                    symbol={`₹`}
                                    value={`580 Cr`} />
                                <FundDetail title={'Min Lumpsum'}
                                    symbol={`₹`}
                                    value={`500`} />
                            </View>

                            <View style={[Styles.row]}>
                                <FundDetail title={'Expense ratio'}
                                    value={`30%`} />
                                <FundDetail title={'Stamp duty '}
                                    value={`0.005%`} />
                            </View>

                            <View style={[Styles.row, Styles.paddingBottom16]}>
                                <FundDetail title={'Exit load'}
                                    value={`1%`} />
                                <FundDetail type={2}
                                    value={'Risk High'} />
                            </View>
                        </View>
                    </View>

                    <View style={[Styles.paddingTop16]}>

                        {/* returns calculator */}
                        <Calculator type={2} />

                        {/* line */}
                        <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop24]} />

                        <Fragment>
                            <Accordion activeSections={activeSection}
                                sections={detailsData}
                                touchableComponent={View}
                                renderHeader={_renderHeader}
                                renderContent={_renderContent}
                                onChange={_updateAccordion} />
                        </Fragment>

                        {/* primary button */}
                        <View style={[Styles.paddingTop44, Styles.paddingHorizontal16, Styles.marginBottom38]}>
                            <PrimaryButton
                                label={'Invest now'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _handleInvest()} />
                        </View>
                    </View>
                </View>
            </ScrollView>
            {
                fundMangerModalVisible == true &&
                <FundMangerModal
                    show={fundMangerModalVisible}
                    onClose={() => _handleFundMangerModalVisible(false)} />
            }
        </SafeAreaView >
    )
}