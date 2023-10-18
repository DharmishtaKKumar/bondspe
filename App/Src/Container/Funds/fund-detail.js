
/* File : fund-detail.js
 * Description :  fund detail screen
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/


import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, SafeAreaView, Image, ScrollView, Dimensions, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Accordion from 'react-native-collapsible/Accordion';

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { FundMangerModal } from "../../Components/Modal";
import { AreaChart } from "../../Components/Chart";
import { Chip } from "../../Components/Chip";
import { Calculator } from '../../Components/Calculator';
import { Statusbar } from "../../Components/Banner";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { FundPortfolio } from "../Other";


// fund tab data
const FUND_TAB_DATA = [
    {
        id: 0,
        label: 'Holdings'
    },
    {
        id: 1,
        label: 'Sector'
    },
];

// holdings data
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

//sectors data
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

// fund manager data
const FUND_MANAGER = [
    {
        name: 'Vasav sahgal',
        date: ' Oct 2022 - Present',
        description: 'Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.y text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen bo'
    },
    {
        name: 'Rajesh Gupta',
        date: ' Nov 2022 - Present',
        description: 'Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.y text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen bo'
    }
]


export default function FundDetail(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [chartLoading, setChartLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [fundData, setFundData] = useState([]);
    const [status, setStatus] = useState(props.route.params.status);
    const [fundId, setFundId] = useState(props.route.params.fundId);
    const [selectedTab, setSelectedTab] = useState(0);
    const [chartFilterData, setChartFilterData] = useState([]);
    const [activeSection, setActiveSection] = useState([]);
    const [detailsData, setDetailsData] = useState([1]);
    const [fundMangerModalVisible, setFundMangerModalVisible] = useState(false);
    const [chartFilterId, setChartFilterId] = useState(null);
    const [fundManagerData, setFundManagerData] = useState([]);
    const [chartData, setChartData] = useState([]);
    const [fundManger, setFundManager] = useState([fundData]);
    const [holdingsData, setHoldingsData] = useState([]);
    const [sectorData, setSectorData] = useState([]);
    const [sip, setSIP] = useState('');
    const [sipError, setSIPError] = useState(null);
    const [portfolioVisible, setPortfolioVisible] = useState(false);

    // console.log('chartdata', chartData)
    // useRef variables
    const scrollRef = useRef();
    const yPosition = useRef(0);

    useEffect(() => {
        // console.log('this id data :=>');
        _getFundDetail();
        _getFundPreformace(1)
    }, []);

    useEffect(() => {
        setSIPError('')
    }, [sip]);


    // handle chartFilter
    // useEffect(() => {
    //     setApiLoading(true);
    //     _getFundPreformace(chartFilterId);
    // }, [chartFilterId])

    // useEffect(() => {
    //     setApiLoading(true);
    //     _getFundDetail();
    //     // if (initialRender.current == false) {
    //         _getFundPerformance();
    //     // }
    // }, [chartFilterId]);

    // handle fund manager modal show
    const _handleFundMangerModalVisible = (data) => {
        setFundMangerModalVisible(true);
        setFundManagerData(data);
    };


    //handling portfolio modal visible
    const _handlePortfolioModalVisible = (status) => {
        setPortfolioVisible(status);
    };


    // handle close fund manager modal
    const _handleFundMagerModal = () => {
        setFundMangerModalVisible(false);
    }

    // handling accordion
    const _updateAccordion = (section) => {
        setActiveSection(section);
    }

    const _handleAccordionHeader = (section, is_active) => {
        if (is_active == true) {
            // console.log('open')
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

    // handle chart filter
    const _handleChartFilter = (id) => {
        setChartFilterId(id);
    }

    const validateField = () => {
        if (sip.length == 0) {
            setSIPError('Amount is required');
            return false;
        }
        return true;
    }

    const _handleInvest = () => {
        const is_valid = validateField();
        if (is_valid == true) {
            navigation.navigate('fundSummary', {
                mf_id: fundId,
                data: {
                }
            });
        }

    }


    // get fund detail
    async function _getFundDetail() {
        let is_get = false;
        let api = 'scheme/detail';
        let auth_token = null;
        let params = {
            "mf_id": fundId,
            "isin": null
        }

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params, auth_token);
            console.log('response of scheme details', response);
            if (response.status_code == 200) {
                setFundData(response.data);
                setHoldingsData(response.data.portfolio.holdings.slice(0, 6));
                setHoldingsData(response.data.portfolio.sector.slice(0, 6));
                console.log('response data ::=>', response.data);
            }
            setScreenLoading(false);
        } catch (error) {
            setScreenLoading(false);
            console.log('api error', error);

        }

    }

    // get fund performance
    async function _getFundPreformace(id) {
        let is_get = false;
        let api = 'fund/performance';
        let auth_token = null;
        let params = {
            "mf_id": fundId,
            "filter_type": id
        }

        try {
            setChartLoading(true);
            let response = await Service(is_get, api, params, auth_token);
            // console.log('fund performace data ???', response);
            if (response.status_code == 200) {
                setChartData(response.data);

            }

            setChartLoading(false);
        } catch (error) {
            setChartLoading(false);
            console.log('api error', error);
        }

    }
    // handle calculator
    const _handleCalculator = (data) => {
        // console.log('calculator data ::=>', data);
    }

    //INLINE component 
    const FundDetail = (props) => {
        return (
            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.borderRadius16]}>
                <View style={[Styles.width140]}>
                    <View style={[Styles.column]}>

                        {
                            (props.type == 2) ?
                                <View>
                                    <Image source={{ uri: fundData.risk_icon }}
                                        style={[Styles.Width44, Styles.height22]}
                                        resizeMode="contain" />

                                    <Text style={[Styles.fontSize10, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorRed]}>
                                        {props.value}
                                    </Text>
                                </View>

                                :
                                <View>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        {props.title}
                                    </Text>


                                    <View style={[Styles.row, Styles.alignItemsCenter1]}>
                                        {
                                            (props.symbol != null) &&
                                            <Text style={[Styles.fontSize14, Styles.lineHeight19, Styles.interSemiBold, Styles.colorBlack]}>
                                                {props.symbol}{' '}
                                            </Text>
                                        }
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsSemiBold, Styles.colorBlack]}>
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
                        style={[Styles.colorBlack, is_active && { transform: [{ rotate: "180deg" }] }]} />
                </TouchableOpacity>

                {
                    (is_active == true) ?
                        null
                        :
                        < View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.paddingTop16]} />
                }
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
                    <CustomTab data={FUND_TAB_DATA}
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

                    <FlatList
                        data={(selectedTab == 0) ? holdingsData : sectorData}
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        overScrollMode={'never'}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                        {item.name}
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                        {item.allocation}
                                    </Text>
                                </View>
                            )
                        }}
                        ListFooterComponent={() => {
                            return (
                                <View>
                                    {
                                        (holdingsData.length > 1 || sectorData.length > 1) &&
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.marginTop4]}
                                            onPress={() => _handlePortfolioModalVisible(true)}>

                                            <View style={[Styles.paddingTop6, Styles.alignSelfFlexEnd]}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                                                    Show more
                                                </Text>
                                                <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                            </View>
                                        </TouchableOpacity>
                                    }

                                </View>
                            )
                        }} />

                </View>

                {/* fund manager */}
                <View style={[Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                        Fund Managers
                    </Text>

                    <View style={[Styles.paddingTop16, Styles.marginTop16, Styles.paddingHorizontal16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                        <FlatList
                            data={fundManger}
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            overScrollMode={'never'}
                            renderItem={({ item, index }) => {
                                return (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        // onPress={() => _handleFundMangerModalVisible(item)}
                                        style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16]}>
                                        <View style={[Styles.column]}>
                                            <Text style={[Styles.fontSize14, Styles.paddingBottom4, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack]}>
                                                {/* {item.name} */}
                                                {[fundData.fund_manager]}
                                            </Text>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorLightBlack]}>
                                                {item.date}
                                            </Text>
                                        </View>
                                        {/* <Icon name={'child-arrow'}
                                            size={CONSTANTS.Width24}
                                            style={[Styles.colorBlack, Styles.transForm270]} /> */}
                                    </TouchableOpacity>
                                )
                            }}
                        />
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
            <CustomHeader type={1}
                label={'Fund detail'} />

            {
                screenLoading == true ?
                    <ActivityIndicators />
                    :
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
                                        <Image source={{ uri: fundData.image }}
                                            style={[Styles.heightWidth48, Styles.borderRadius8, Styles.alignSelfFlexStart]}
                                            resizeMode='contain' />
                                        <View style={[Styles.paddingLeft14, Styles.flexOne]}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.alignItemsCenter]}>
                                                {fundData.amc_name}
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
                            {
                                // chartLoading == true ?
                                //     <ActivityIndicators />
                                //     :
                                (chartData.datasets?.length > 0) &&
                                <View>
                                    <AreaChart
                                        data={chartData.datasets}
                                        apiLoading={chartLoading || screenLoading}
                                        filterId={chartFilterId}
                                        handleFilter={_handleChartFilter} />
                                </View>
                            }

                            {/* fund detail card */}
                            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack, Styles.paddingBottom8]}>
                                    Fund details
                                </Text>
                                <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                    <View style={[Styles.row]}>
                                        <FundDetail title={'NAV (24 Jun 2023)'}
                                            symbol={`₹`}
                                            type={1}
                                            value={fundData.nav} />
                                        <FundDetail title={'Fund size'}
                                            symbol={`₹`}
                                            type={1}
                                            value={fundData.fund_size} />
                                    </View>
                                    <View style={[Styles.row]}>
                                        <FundDetail title={'Min SIP'}
                                            symbol={`₹`}
                                            type={1}
                                            value={fundData.min_investment?.min_invest_sip} />
                                        <FundDetail title={'Min Lumpsum'}
                                            symbol={`₹`}
                                            type={1}
                                            value={fundData.min_investment.min_invest} />
                                    </View>

                                    <View style={[Styles.row]}>
                                        <FundDetail title={'Expense ratio'}
                                            symbol={null}
                                            value={`30%`} />
                                        <FundDetail title={'Stamp duty '}
                                            symbol={null}
                                            type={1}
                                            value={fundData.stamp_duty} />
                                    </View>

                                    <View style={[Styles.row, Styles.paddingBottom16]}>
                                        <FundDetail title={'Exit load'}
                                            symbol={null}
                                            type={1}
                                            value={fundData.regular_expense} />
                                        <FundDetail type={2}
                                            symbol={null}
                                        // value={fundData.risk}
                                        />
                                    </View>
                                </View>
                            </View>

                            <View style={[Styles.paddingTop16]}>

                                {/* returns calculator */}
                                {
                                    (status != true) &&
                                    <Calculator type={2}
                                        error={sipError}
                                        onChange={(value) =>
                                            setSIP(value)}
                                    />
                                }


                                {/* line */}
                                <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop24]} />

                                <View style={[(status == true) && Styles.paddingBottom24]}>
                                    <Accordion activeSections={activeSection}
                                        sections={detailsData}
                                        touchableComponent={View}
                                        renderHeader={_renderHeader}
                                        renderContent={_renderContent}
                                        onChange={_updateAccordion} />
                                </View>

                                {/* primary button */}
                                {
                                    (status != true) &&
                                    <View style={[Styles.paddingTop44, Styles.paddingHorizontal16, Styles.marginBottom38]}>
                                        <PrimaryButton
                                            label={'Invest now'}
                                            loading={apiLoading}
                                            isDisabled={false}
                                            onPress={() => _handleInvest()} />
                                    </View>
                                }

                            </View>
                        </View>
                    </ScrollView>
            }

            {/* fund manager modal */}
            {
                (fundMangerModalVisible) &&
                <FundMangerModal
                    data={fundManagerData}
                    show={fundMangerModalVisible}
                    onClose={_handleFundMagerModal} />
            }

            {
                portfolioVisible == true &&
                <FundPortfolio
                    title={(selectedTab == 0) ? 'Holdings' : 'Sector'}
                    data={(selectedTab == 0) ? holdingsData : sectorData}
                    show={portfolioVisible}
                    onClose={() => _handlePortfolioModalVisible(false)} />
            }
        </SafeAreaView >
    )
}