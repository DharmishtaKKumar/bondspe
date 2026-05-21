/* File : fund-detail.js
 * Description :  fund detail screen
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-collapsible/Accordion,react-native-toast-message,react-redux
 * Version : v1.1
*/

import React, { useEffect, useState, useRef, memo, Fragment } from "react";
import { View, Text, Image, ScrollView, Dimensions, FlatList, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Accordion from 'react-native-collapsible/Accordion';
import Toast from "react-native-toast-message";
import { useSelector } from 'react-redux';

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { FundMangerModal, KycStatusCheckModal, UpdateNomineeModal } from "../../Components/Modal";
import { AreaChart } from "../../Components/Chart";
import { Chip } from "../../Components/Chip";
import { Calculator } from '../../Components/Calculator';
import { Statusbar } from "../../Components/Banner";
import { Service } from "../../../Service";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";
import { FundPortfolio } from "../Other";
import { _formatToRupees } from "../../../Helper";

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

export default memo(FundDetail);
function FundDetail(props) {

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);
    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const scrollRef = useRef();
    const yPosition = useRef(0);
    const sipRef = useRef();
    const lumpsumRef = useRef();

    //useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [chartLoading, setChartLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [fundData, setFundData] = useState([]);
    const [investmentEnabled, setInvestmentEnabled] = useState(props.route.params.status);
    const [fundId, setFundId] = useState(props.route.params.fundId);
    const [selectedTab, setSelectedTab] = useState(0);
    const [selectedCalculatorTab, setSelectedCalculatorTab] = useState(0);
    const [activeSection, setActiveSection] = useState([]);
    const [detailsData, setDetailsData] = useState([1]);
    const [fundMangerModalVisible, setFundMangerModalVisible] = useState(false);
    const [chartFilterId, setChartFilterId] = useState(null);
    const [fundManagerData, setFundManagerData] = useState([]);
    const [chartData, setChartData] = useState(null);
    const [fundManger, setFundManager] = useState([fundData]);
    const [holdingsData, setHoldingsData] = useState([]);
    const [sectorData, setSectorData] = useState([]);
    const [sip, setSIP] = useState('');
    const [stepUpSip, setStepUpSip] = useState('');
    const [lumpsum, setLumpsum] = useState('');
    const [sipError, setSIPError] = useState(null);
    const [lumpsumError, setLumpsumError] = useState(null);
    const [portfolioVisible, setPortfolioVisible] = useState(false);
    const [tenure, setTenure] = useState(15);
    const [returnInYr, setReturnInYr] = useState(null);
    const [returnsPercentage, setReturnsPercentage] = useState('');
    const [accountModal, setAccountModal] = useState(false);
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);

    // initial set fund data
    useEffect(() => {
        _getFundDetail();
    }, []);

    // temp useState
    // useEffect(() => {
    //     console.log('stepUpSip ::=>', stepUpSip);
    // }, [stepUpSip]);


    // useEffect(() => {
    //     console.log('lump', lumpsum);
    // }, [lumpsum])

    // get initial fund performance data
    useEffect(() => {
        if (chartFilterId != null) {
            _getFundPerformance();
        }
    }, [chartFilterId]);

    // clear sip error
    useEffect(() => {
        if (selectedCalculatorTab == 0) {
            setSIPError('');
        }
    }, [sip]);

    // clear  lumpsum error
    useEffect(() => {
        if (selectedCalculatorTab == 1) {
            setLumpsumError('');
        }
    }, [lumpsum]);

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
    const _handleFundMangerModal = () => {
        setFundMangerModalVisible(false);
    }

    // handling accordion
    const _updateAccordion = (section) => {
        setActiveSection(section);
    }

    // handle accordion 
    const _handleAccordionHeader = (content, index, is_active, section) => {
        if (is_active == true) {
            setActiveSection([]);
        } else {
            setActiveSection([section - 1]);
            let height = Dimensions.get('window').height;
            let scroll_height = height * 0.65;           // programmatically scrolling the scrollview to avoid flickering
            scrollRef.current.scrollTo({ y: yPosition.current + scroll_height, animated: true });
        }
    }

    // handle scroll
    const _handleScroll = (event) => {
        let { y } = event.nativeEvent.contentOffset;
        yPosition.current = y;
    };

    // Function - handle selected Tab on calculator     // id={0} ==> SIP,  id={1} ==> LUMPSUM
    const _handleCalculatorSelectedTab = (id) => {
        setSelectedCalculatorTab(id)
    };

    // handle selected tab
    function _handleSelectTab(id) {
        setSelectedTab(id);
    }

    // handle chart filter
    const _handleChartFilter = (id) => {
        setChartFilterId(id);
    }

    // field validation 
    const validateField = () => {
        let min_lumpsum = fundData.min_investment.min_invest;
        let min_sip = fundData.min_investment?.min_invest_sip;
        if (selectedCalculatorTab == 0) {
            if (String(sip).trim().length == 0) {
                setSIPError('Please provide the SIP amount to proceed');
                sipRef.current.focus();
                return false;
            }
            if (Number(sip) < Number(min_sip)) {
                setSIPError(`Minimum SIP amount of ₹ ${min_sip} required`);
                sipRef.current.focus();
                return false;
            }
        } else {
            if (String(lumpsum).trim().length == 0) {
                setLumpsumError('Please provide the lumpsum amount to proceed');
                lumpsumRef.current.focus();
                return false;
            }
            if (Number(lumpsum) < Number(min_lumpsum)) {
                setLumpsumError(`Minimum Lumpsum amount of ₹ ${min_lumpsum} required`);
                lumpsumRef.current.focus();
                return false;
            }
        }
        return true;
    }

    //handling account modal primary button
    const _handleAccountButton = (type) => {
        if (type == 1) {
            setAccountModal(false);
        } else if (type == 2) {
            setAccountModal(false);
            if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'LOGGED_IN' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'AUTH_CONFIGURED') {
                navigation.navigate('verifypan');

            } else if (SIGNUP_PROGRESS_DATA.kyc_data.is_email_verified == false) {
                navigation.navigate('kycSummary', { status: SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant });

            } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_REJECTED') {
                navigation.navigate('kycSummary', { status: SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant });
            } else {
                navigation.navigate('personalDetails', { status: SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant });
            }

        }
    }

    //handle account modal secondary button
    const _handleCloseAccountModal = () => {
        setAccountModal(false);
    }

    const _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }

    // handle investment
    const _handleInvest = () => {
        if (!PROFILE?.nominee_updated) {
            setShowUpdateNomineeModal(true);
            return false;
        }
        const is_valid = validateField();
        if (is_valid) {
            if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED') {
                navigation.navigate('investmentSummary', {
                    type: 'MF',
                    mf_id: fundId,
                    // amount: sip
                    selected_tab: selectedCalculatorTab,
                    lumpsum: lumpsum,
                    sip: sip,
                    sip_step: stepUpSip,
                    tenure: tenure,
                });

            } else {
                // if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_SUBMITTED') {
                //     Toast.show({ type: 'failure', text1: "Your KYC under verification. Resume investment once it is completed." });
                // } else {
                //     // Toast.show({ type: 'failure', text1: "You haven't completed KYC. Please complete your KYC." });
                //     setAccountModal(true);
                // }
                if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_ESIGN_REQUIRED') {
                    Toast.show({ type: 'failure', text1: "Complete E-Sign to submit your KYC request" });
                    navigation.navigate('home');

                } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_SUBMITTED') {
                    Toast.show({ type: 'success', text1: "Your KYC request is under verification. You can invest once it is approved" });
                    navigation.navigate('home');

                } else {
                    setAccountModal(true);
                }
            }
        }
    }

    // API - get fund detail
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
            console.log(api, 'response', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setFundData(response.data);
                setFundManager(response.data.fund_manager);
                setHoldingsData(response.data.portfolio.holdings);
                setSectorData(response.data.portfolio.sector);
                setChartFilterId(response.data.fund_perf_filters[0].filter_type);

                let trailingReturns = response.data.trailing_returns;
                let threeYrPeriod = trailingReturns.filter(timePeriod => timePeriod.period == '3Y'); //  filtering if we have time period 3y
                let filteredReturn = trailingReturns[Math.max(trailingReturns.length - 2, 0)] // if we don't have time period 3y we will filter the data of last 2nd one, or the only entry if just one exists

                if (threeYrPeriod.length > 0) {
                    setReturnInYr(threeYrPeriod);
                    setReturnsPercentage(threeYrPeriod[0].fund)
                } else if (filteredReturn) {
                    setReturnInYr(filteredReturn);
                    setReturnsPercentage(filteredReturn.fund)
                }


                if (response.data.min_investment?.min_invest_sip != undefined) {
                    setSIP(response.data.min_investment?.min_invest_sip);
                }

                if (response.data.min_investment?.min_invest != undefined) {
                    setLumpsum(response.data.min_investment?.min_invest);

                }
            }
            setScreenLoading(false);
        } catch (error) {
            setScreenLoading(false);
            // console.log('api error', error);
        }

    }

    //API - get fund performance
    async function _getFundPerformance(id) {
        let is_get = false;
        let api = 'fund/performance';
        let auth_token = null;
        let params = {
            mf_id: fundId,
            filter_type: chartFilterId
        };
        try {
            setChartLoading(true);
            let response = await Service(is_get, api, params, auth_token);
            // console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setChartData(response.data);
            } else {
                setChartData(null);
            }
            setChartLoading(false);
        } catch (error) {
            setChartLoading(false);
            // console.log('api error', error);
        }
    }

    const _handleTenure = (item) => {
        if (item.filter_type != chartFilterId) {
            setChartLoading(true);
            // props.handleFilter(item.filter_type);
            // setSelectedPeriod(item.filter_type);
            // lineRef.current?.setTooltipIndex(0);
            // chartFilterId
            setChartFilterId(item.filter_type)
        }
    }


    //INLINE component 
    const FundDetail = (props) => {
        return (
            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.borderRadius16]}>
                <View style={[Styles.width140]}>
                    <View style={[Styles.column]}>

                        {
                            (props.type == 2) ?
                                <View style={[Styles.height44, Styles.Width59, Styles.justifyFlexStart]}>
                                    <Image source={{ uri: fundData.risk_icon }}
                                        style={[Styles.fullWidth, Styles.fullHeight]}
                                        resizeMode="contain" />

                                    {(props.value) &&
                                        <Text style={[Styles.fontSize10, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorRed]}>
                                            {props.value}
                                        </Text>
                                    }
                                </View>

                                :
                                <View>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, (props.title == 'NAV') ? [Styles.interRegular] : [Styles.poppinsRegular]]}>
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
    const _renderHeader = (content, index, is_active, section) => {
        return (
            <View>
                <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingTop16, Styles.spaceBetween]}
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleAccordionHeader(content, index, is_active, section)}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        More fund details
                    </Text>

                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width24}
                        style={[Styles.colorBlack, is_active && { transform: [{ rotate: "180deg" }] }]} />
                </TouchableOpacity>

                {
                    (is_active == true) ?
                        null
                        :
                        <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.paddingTop16, Styles.marginBottom16]} />
                }
            </View>

        )
    }


    // INLINE component - accordion content
    const _renderContent = () => {
        return (
            // Fund portfolio
            <View style={[Styles.paddingTop24, Styles.paddingBottom24, Styles.paddingHorizontal16]}>
                {
                    (holdingsData?.length != 0 && sectorData?.length != 0) && (
                        <Fragment>
                            <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                                Fund portfolio
                            </Text>
                            <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginTop12]}>
                                <CustomTab data={FUND_TAB_DATA}
                                    type={1}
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

                                <FlatList data={(selectedTab == 0) ? holdingsData.slice(0, 10) : sectorData.slice(0, 10)}
                                    showsHorizontalScrollIndicator={false}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom16]}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.row, Styles.spaceBetween, Styles.flexOne, Styles.paddingVertical8]}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack, Styles.flexSeven]}>
                                                    {item.name}
                                                </Text>
                                                <Text style={[Styles.flexTwo, Styles.textAlignCenter, Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                                    {item.allocation}
                                                </Text>
                                            </View>
                                        )
                                    }}
                                    ListFooterComponent={() => {
                                        return (
                                            <View>
                                                {
                                                    (holdingsData.length > 10 || sectorData.length > 10) &&
                                                    <>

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
                                                    </>
                                                }

                                            </View>
                                        )
                                    }} />

                            </View>
                        </Fragment>
                    )
                }

                {/* fund manager */}
                {
                    (fundManger.length > 0) &&
                    <View style={[Styles.paddingTop16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                            Fund Managers
                        </Text>

                        <View style={[Styles.paddingTop16, Styles.marginTop16, Styles.paddingHorizontal16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                            <FlatList data={fundManger}
                                showsHorizontalScrollIndicator={false}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, i) => `key-${i}`}
                                bounces={false}
                                overScrollMode={'never'}
                                renderItem={({ item, index }) => {
                                    return (
                                        // <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        // onPress={() => _handleFundMangerModalVisible(item)}
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16]}>
                                            <View style={[Styles.column]}>
                                                <Text style={[Styles.fontSize14, Styles.paddingBottom4, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack]}>
                                                    {item}
                                                </Text>
                                            </View>
                                        </View>
                                    )
                                }}
                            />
                        </View>
                    </View>
                }
            </View>
        )
    }



    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                //label={'Fund detail'} 
                image= {fundData.image}
                label= {fundData?.scheme_name ?? ''}
                />

            {
                (screenLoading == true) ?
                    <IFSHIndicator type={2} />
                    :
                    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        enabled={true}
                        style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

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
                                    {/* <View style={[Styles.backgroundColorSkyBlue, Styles.borderRadius16]}>
                                        <View style={[Styles.row, Styles.paddingTop16, Styles.paddingLeft16]}>

                                            <View style={[Styles.heightWidth48, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                                <Image source={{ uri: fundData.image }}
                                                    style={[Styles.heightWidth32]}
                                                    resizeMode='contain' />
                                            </View>
                                            <View style={[Styles.flexOne, Styles.paddingLeft14, Styles.paddingRight16]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack,]}>
                                                    {fundData.scheme_name}
                                                </Text>
                                            </View>
                                        </View>

                                       
                                    </View> */}

                                     <View style={[Styles.row, Styles.paddingTop8, Styles.paddingBottom14]}>
                                        {
                                            (fundData.option_name != null) &&
                                            <View style={[Styles.marginRight8]}>
                                                <Chip name={fundData.option_name}
                                                    disabled={true} />
                                            </View>
                                        }
                                        {
                                            (fundData.asset_category != null) &&
                                            <View>
                                                <Chip name={fundData.asset_category}
                                                    disabled={true} />
                                            </View>
                                        }

                                    </View>
                                </View>

                                {/* area chart */}
                                {
                                    (chartLoading == false && chartData == null) ? null : (
                                        <View style={[Styles.height288, Styles.marginHorizontal16, Styles.marginTop16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                            {
                                                (chartLoading == true) ?
                                                    <View style={[Styles.marginTop121, Styles.height226]}>
                                                        <ActivityIndicators />
                                                    </View>
                                                    :
                                                    <View style={[Styles.height226]}>
                                                        <AreaChart data={chartData?.datasets} // dates
                                                            labels={chartData?.labels} // nav data
                                                            periods={fundData}
                                                            apiLoading={chartLoading}
                                                            filterId={chartFilterId}
                                                            handleFilter={_handleChartFilter} />
                                                    </View>
                                            }

                                            <View style={[Styles.paddingVertical8, Styles.height52, Styles.marginHorizontal16, Styles.alignSelfCenter, Styles.backgroundColorWhite, Styles.borderRadius16]}>
                                                <FlatList data={fundData.fund_perf_filters}
                                                    horizontal={true}
                                                    bounces={false}
                                                    overScrollMode={'never'}
                                                    showsHorizontalScrollIndicator={false}
                                                    keyExtractor={(item, i) => `key-${i}`}
                                                    contentContainerStyle={[Styles.paddingHorizontal10]}
                                                    renderItem={({ item, index }) => {
                                                        return (
                                                            <TouchableOpacity
                                                                activeOpacity={CONSTANTS.activeOpacity}
                                                                hitSlop={Styles.hitSlop5}
                                                                style={[Styles.row, Styles.borderRadius8, Styles.marginRight16, (chartFilterId == item.filter_type) ? Styles.backgroundColorLightViolet : Styles.backgroundColorWhite]}
                                                                onPress={() => _handleTenure(item)}>

                                                                <Text style={[Styles.fontSize12, Styles.lineHeight17, Styles.textAlignCenter, Styles.paddingHorizontal12,
                                                                (chartFilterId == item.filter_type) ? [Styles.colorBlue, Styles.poppinsSemiBold] : [Styles.colorBlack, Styles.poppinsRegular], Styles.paddingVertical8]}>
                                                                    {item.period}
                                                                </Text>

                                                            </TouchableOpacity>
                                                        )
                                                    }} />
                                            </View>
                                        </View>
                                    )
                                }

                                {/* fund detail card */}
                                <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack, Styles.paddingBottom8]}>
                                        Fund details
                                    </Text>
                                    <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                        <View style={[Styles.row]}>
                                            <FundDetail title={`NAV (${fundData.nav_date})`}
                                                symbol={`₹`}
                                                type={1}
                                                value={fundData.nav ? fundData.nav : '-'} />
                                            <FundDetail title={'Fund size'}
                                                symbol={`₹`}
                                                type={1}
                                                value={fundData.fund_size ? fundData.fund_size : '-'} />
                                        </View>
                                        <View style={[Styles.row]}>
                                            <FundDetail title={'Min SIP'}
                                                symbol={`₹`}
                                                type={1}
                                                value={fundData.min_investment?.min_invest_sip ? _formatToRupees(fundData.min_investment?.min_invest_sip) : '-'} />
                                            <FundDetail title={'Min Lumpsum'}
                                                symbol={`₹`}
                                                type={1}
                                                value={fundData.min_investment?.min_invest ? _formatToRupees(fundData.min_investment?.min_invest) : '-'} />
                                        </View>

                                        <View style={[Styles.row]}>
                                            <FundDetail title={'Expense ratio'}
                                                symbol={null}
                                                value={fundData.regular_expense ? fundData.regular_expense : '-'} />
                                            <FundDetail title={'Stamp duty '}
                                                symbol={null}
                                                type={1}
                                                value={fundData.stamp_duty ? fundData.stamp_duty : '-'} />
                                        </View>


                                        <View style={[Styles.row, Styles.paddingBottom16]}>
                                            {/* {console.log('fundData.exit_load?.exit_load_rate', fundData.exit_load.exit_load_rate)} */}
                                            <FundDetail title={'Exit load'}
                                                symbol={null}
                                                type={1}
                                                value={fundData.exit_load?.exit_load_rate == null ? '-' : fundData.exit_load?.exit_load_rate} />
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
                                        (investmentEnabled != true) &&
                                        <Calculator type={2}
                                            sipRef={sipRef}
                                            error={sipError}
                                            returnsPercent={returnsPercentage}
                                            returnYrData={returnInYr}
                                            lumpsumRef={lumpsumRef}
                                            errorLumpsum={lumpsumError}
                                            minSIP={fundData.min_investment?.min_invest_sip}
                                            minLumpsum={fundData.min_investment?.min_invest}
                                            tenure={tenure}
                                            placeholder={(selectedCalculatorTab == 0) ? fundData.min_investment?.min_invest_sip : fundData.min_investment?.min_invest}
                                            onChange={(value) => setSIP(value)}
                                            onchangeLumpsum={(value) => setLumpsum(value)}
                                            onchangeTenure={(value) => setTenure(value)}
                                            onChangeStepSip={(value) => setStepUpSip(value)}
                                            onSwitchTab={(id) => _handleCalculatorSelectedTab(id)} />
                                    }


                                    {/* line */}
                                    <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop24]} />

                                    <View style={[(investmentEnabled == true) && Styles.paddingBottom24]}>
                                        <Accordion activeSections={activeSection}
                                            sections={detailsData}
                                            touchableComponent={View}
                                            renderHeader={_renderHeader}
                                            renderContent={_renderContent}
                                            onChange={_updateAccordion} />
                                    </View>
                                </View>
                            </View>
                        </ScrollView>

                        {/* primary button */}
                        {
                            (investmentEnabled != true) &&
                            <View style={[Styles.paddingHorizontal16, Styles.marginBottom16, Styles.paddingTop8]}>
                                <PrimaryButton
                                    label={'Invest now'}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={() => _handleInvest()} />
                            </View>
                        }
                    </KeyboardAvoidingView>
            }

            {/* fund manager modal */}
            {
                (fundMangerModalVisible) &&
                <FundMangerModal data={fundManagerData}
                    show={fundMangerModalVisible}
                    onClose={_handleFundMangerModal} />
            }

            {
                (portfolioVisible == true) &&
                <FundPortfolio title={(selectedTab == 0) ? 'Holdings' : 'Sector'}
                    data={(selectedTab == 0) ? holdingsData : sectorData}
                    show={portfolioVisible}
                    onClose={() => _handlePortfolioModalVisible(false)} />
            }

            {
                (accountModal == true) &&
                <KycStatusCheckModal show={accountModal}
                    kycStatus={SIGNUP_PROGRESS_DATA.kyc_data.status}
                    onPressButton={_handleAccountButton}
                    onClose={() => _handleCloseAccountModal()} />
            }

            {
                (showUpdateNomineeModal) &&
                <UpdateNomineeModal show={showUpdateNomineeModal}
                    handleClose={_handleUpdateNominee} />
            }
        </SafeAreaView >
    )
}

// setting default props
FundDetail.defaultProps = {
    investmentEnabled: false
};