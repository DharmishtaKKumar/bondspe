
/* 
    File: portfolio.js
    Description: portfolio file
    Author URI : https://evoqins.com
    Integration: @react-navigation/native,react-native-toast-message,react-redux
    Version: V1.1
*/

import React, { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from '@react-navigation/native';
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";

//manual imports
import { Service } from "../../../Service";
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { SectionTitle } from "../../Components/FormElement";
import { ExternalFundCard, InvestmentSummaryCard, ImportFundCard, HoldingsCard } from "../../Components/Cards";
import PortfolioCard from "../../Components/Cards/portfolio";
import { HoldingsFilterModal, PortfolioModal } from "../../Components/Modal";
import { TabHeader } from "../../Components/Header";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { Store } from "../../../Store";
import { _formatToRupees, _getProfile } from "../../../Helper";

// portfolio filter
const PORTFOLIO_FILTER = [
    {
        id: 1,
        name: 'Your Investment'
    },
    {
        id: 2,
        name: 'External Investment'
    },
];

const HOLDINGS = [
    {
        image: require('../../../Assets/images/birla.png'),
        name: 'ICICI Prudential Nifty 50 Index Direct Plan Growth t Growth',
        invested_amount: 2400,
        current_amount: 2418,
        type: 'FUND',
        investment_type: 'SIP',
        is_external: false
    },
    {
        image: require('../../../Assets/images/birla.png'),
        name: 'ICICI Prudential Nifty 50 Index Direct Plan Growth t Growth',
        invested_amount: 2400,
        current_amount: 2418,
        type: 'FUND',
        investment_type: 'SIP',
        is_external: false
    },
    {
        image: require('../../../Assets/images/birla.png'),
        name: 'ICICI Prudential Nifty 50 Index Direct Plan Growth t Growth',
        invested_amount: 2400,
        current_amount: 2418,
        type: 'FUND',
        investment_type: 'SIP',
        is_external: false
    },
    {
        image: require('../../../Assets/images/birla.png'),
        name: 'ICICI Prudential Nifty 50 Index Direct Plan Growth t Growth',
        invested_amount: 2400,
        current_amount: 2418,
        type: 'FUND',
        investment_type: 'SIP',
        is_external: false
    },
];

export default function Portfolio(props) {

    // navigation variables
    const navigation = useNavigation();

    const renderRef = useRef(true);
    const selectedPortfolioTypeRef = useRef(PORTFOLIO_FILTER[0].id);
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA);

    // useState variables
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [holdingDataLoading, setHoldingDataLoadingStatus] = useState(false);
    const [dashboardSummary, setDashboardSummary] = useState(null);
    const [holdingsModalVisible, setHoldingsModalVisible] = useState(false);
    const [portfolioModalVisible, setPortfolioModalVisible] = useState(false);
    const [selectedId, setSelectedId] = useState(1);
    const [selectedPortfolioType, setSelectedPortfolioType] = useState(PORTFOLIO_FILTER[0].id);
    const [activeName, setActiveName] = useState(PORTFOLIO_FILTER[0].name);
    const [typeId, setTypeId] = useState(null);
    const [internalHoldingsData, setInternalHoldingData] = useState([]);
    const [externalHoldingsData, setExternalHoldingData] = useState([]);
    const [loadExternalHoldings, setExternalHoldingsStatus] = useState(false);
    const [previousImportDetails, setPreviousImportDetails] = useState({});

    //initial call-back on screen called
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            // setTypeId(null);
            _getProfile();   // update the profile data
            if (Store.getState().Reducer.USER_TOKEN != null) {
                console.log('selectedId :: ', selectedPortfolioType);
                if (selectedPortfolioTypeRef.current == 1) {
                    _getDashboard();
                } else {
                    _getExternalHoldings();
                }
            }
        })
        return subscribe;
    }, [navigation]);

    useEffect(() => {
        internalHoldingsData.length = 0;
        setInternalHoldingData([]);
        _getHoldingData(typeId);
    }, [typeId]);

    useEffect(() => {
        if (renderRef.current == false) {
            setExternalHoldingsStatus(true);
            if (selectedPortfolioType == 1) {
                _getDashboard();
            } else {
                _getExternalHoldings();
            }
        }
    }, [selectedId, selectedPortfolioType]);

    //Function - to handle holding modal 
    const _handleHoldingModal = (status) => {
        setHoldingsModalVisible(status);
    }

    //Function to handle the investment filter modal 
    const _handleInvestmentFilter = (status) => {
        setPortfolioModalVisible(status);
    }

    //Function to handle the holding modal close
    const _closeModal = (status) => {
        setHoldingsModalVisible(status);
    }

    //Function to close the portfolio modal close
    const _portfolioClose = () => {
        setPortfolioModalVisible(false);
    }

    // holding filter ID
    const _handleChangeFilter = async (selected_option) => {
        setExternalHoldingsStatus(true);
        setTypeId(selected_option[0]);
        setHoldingsModalVisible(false);

    }

    //Function to navigate to orders
    const _handleProcessingAmt = () => {
        navigation.navigate('orders')
    }

    //Function to handle the selection 
    const _handleSelection = (item) => {
        setActiveName(item.name);
        setSelectedPortfolioType(item.id);
        selectedPortfolioTypeRef.current = item.id;
        setPortfolioModalVisible(false);
    }

    // open external fund import
    const _handleImport = () => {
        navigation.navigate('external-portfolio', {
            portfolio_imported: previousImportDetails.external_portfolio_imported
        }
        );
    }

    // API - Get Dashboard details
    async function _getDashboard() {
        let get = true;
        let api = 'dashboard/get';
        let params = null

        try {
            let response = await Service(get, api, params);
            console.log("Response :: ", api, response)
            if (response.status_code == 200) {
                _getHoldingData(typeId);
                let data = response.data;
                setDashboardSummary(data.summary);
            } else {
                setDashboardSummary(null);
                // if (response.status_code != 400) {
                //     Toast.show({ type: 'failure', text1: response.message });
                // }
            }
            setPageLoadingStatus(false);
            renderRef.current = false;
        } catch (err) {
            setPageLoadingStatus(false);
        }
    };

    // API - Dashboard Holdings
    async function _getHoldingData(type) {
        setExternalHoldingsStatus(true);

        let get = false;
        let api = 'dashboard/holdings';
        let params = {
            investment_type: type,     // null => All  ||  1=> Fund level  ||  2=> Goal level  ||  3=> Basket
        };

        try {
            let response = await Service(get, api, params);
            console.log(api, 'Holdings data :: ', response)
            if (response.status_code == 200) {
                let data = response.data;
                setInternalHoldingData(data)
            } else {
                setInternalHoldingData([]);
            }
            setExternalHoldingsStatus(false);
        } catch (err) {
            setExternalHoldingsStatus(false);
        }
    };

    // API - Get external holdings
    async function _getExternalHoldings() {
        let get = true;
        let api = 'external-portfolio/dashboard';
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log(api, 'External Folio :: ', JSON.stringify(response), params);
            if (response.status_code == 200) {
                setExternalHoldingData(response.data.holdings);
                setDashboardSummary(response.data.summary);
                setPreviousImportDetails({
                    "external_portfolio_imported": response.data.external_portfolio_imported,
                    "external_portfolio_imported_on": response.data.external_portfolio_imported_on
                });
            } else {
                setExternalHoldingData([]);
                setDashboardSummary(null);
            }
            setExternalHoldingsStatus(false);
            setPageLoadingStatus(false); // full screen re-load 
        } catch (err) {
            setExternalHoldingsStatus(false);
        }
    };

    //handling the portfolio card 
    const _handlePortfolio = (type, data) => {
        let investment_type = data.type;
        if (type === 1) {   // type={1} => DETAIL-PAGE
            if (investment_type == 'Goal' && data.current_amount > 0) {  // navigate to dashboard-detail => ['GOAL' || 'BASKET']

                navigation.navigate('invested-goal-detail', {
                    investedCard: data,
                    type: investment_type
                });
            } else if (investment_type == 'Basket' && data.current_amount > 0) {

                navigation.navigate('invested-basket-detail', {
                    investedCard: data,
                    type: investment_type
                });
            } else if (investment_type == 'Fund' && data.current_amount > 0) {    // navigate to dashboard-detail => ['FUND']
                console.log('investmf');
                navigation.navigate('invested-mf', {
                    investedCard: data,
                    type: investment_type
                });
            };
        } else if (type === 2) {    // type={2} => REDEEM
            navigation.navigate('redeem', {
                goal_id: (investment_type == 'Goal' || investment_type == 'Basket') ? data.goal_id : data.mf_id,
                type: investment_type
            });
        } else {    // => INVEST-MORE
            if (investment_type == 'Fund') {    // Invest-more => Fund
                navigation.navigate('investmentSummary', {
                    mf_id: data.mf_id,
                    type: 'MF',
                    is_invest_more: true
                });
            } else if (investment_type == 'Goal') { // Invest-more => Goal

                navigation.navigate('investmentSummary', {
                    goal_id: data.goal_id,
                    type: 'Goal',
                    is_invest_more: true
                });
            } else {    // Invest-more => Growth-Basket
                navigation.navigate('investmentSummary', {
                    data: data,
                    type: 'Basket',
                    basket_id: data.basket_id,
                    is_invest_more: true
                });
            }
        };
    }

    // INLINE-COMPONENT Processing card
    const ProcessingCard = (props) => {
        let processing_data = props.data;

        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.margin16, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}
                onPress={() => _handleProcessingAmt()}>
                <View style={[Styles.row, Styles.spaceBetween]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.center, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.backgroundColorOrangeYellowLight]}>
                        <Icon name={'clock'}
                            size={CONSTANTS.Width16}
                            color={COLORS.ORANGE_YELLOW}
                            style={[Styles.paddingRight8]} />
                        <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorOrangeYellow]}>
                            Processing amount
                        </Text>
                    </View>
                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width28}
                        color={COLORS.BLACK}
                        style={[Styles.transForm270]} />

                </View>
                <View style={[Styles.paddingTop8, Styles.paddingLeft2]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight22, Styles.interMedium, Styles.colorBlue]}>
                        ₹{_formatToRupees(processing_data.total)}
                        <Text style={[Styles.fontSize10, Styles.lineHeight21, Styles.ItalicRegular, Styles.colorLiteLightGrey]}>
                            {' '}(Will get invested in T+3 days)
                        </Text>
                    </Text>

                </View>
            </TouchableOpacity >
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <TabHeader type={2}     //? Header tab updated with 'drawer-screen' and 'notification' buttons
                title={'Portfolio'} />

            <View style={[Styles.flexGrowOne]}>
                {
                    (pageLoading) ?
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} />
                        </View>
                        :

                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            showsVerticalScrollIndicator={false}>

                            <View>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    // disabled={PROFILE.phone.country_code != '+91'} // disable if the user is NRI. Since the click is not enabled, it will not show the second option "external funds"
                                    onPress={() => _handleInvestmentFilter(true)}>
                                    <SectionTitle title={activeName}
                                        type={1} />
                                </TouchableOpacity>
                                <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginBottom16, Styles.marginHorizontal16]} />
                            </View>


                            {/* investment summary card */}
                            {
                                (dashboardSummary != null) &&
                                <View style={[Styles.paddingHorizontal16]}>
                                    <InvestmentSummaryCard data={dashboardSummary}
                                        type={2} />
                                </View>
                            }

                            {
                                ((dashboardSummary != null) && (dashboardSummary.processing_amount != undefined) && (dashboardSummary.processing_amount?.total > 0)) &&
                                <View>
                                    <ProcessingCard data={dashboardSummary.processing_amount} />
                                </View>
                            }

                            {/* import fund card */}
                            {/* {
                                (selectedPortfolioType == 2) &&
                                <ImportFundCard data={previousImportDetails}
                                    onPress={_handleImport} />
                            } */}

                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.margin16]}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.interMedium, { color: '#1D1B20' }]}>
                                    Your holdings
                                </Text>

                                <View style={[Styles.rowCenter]}>
                                    <Icon name={'chevron-down'}
                                        size={CONSTANTS.Width12}
                                        color={COLORS.BLUE}
                                        style={[Styles.transForm90]} />
                                    <Icon name={'chevron-down'}
                                        size={CONSTANTS.Width12}
                                        color={COLORS.BLUE}
                                        style={[Styles.transForm270]} />

                                    <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interMedium, Styles.colorBlue, Styles.marginLeft4]}>
                                        Current(invested)
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.paddingHorizontal16]}>
                                <FlatList data={HOLDINGS}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    initialNumToRender={5}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <HoldingsCard data={item}
                                                cardStyle={[index != HOLDINGS.length - 1 && [Styles.marginBottom16]]} />
                                        )
                                    }}
                                    ListEmptyComponent={() => {
                                        return (
                                            <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                <EmptyScreen
                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                    title={'No result found'}
                                                    message='There is nothing to show right now' />
                                            </View>
                                        )
                                    }} />
                            </View>

                            {
                                (selectedPortfolioType == 1) ?
                                    <View>
                                        <View style={[Styles.paddingTop24, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                                            <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.lineHeight24, Styles.colorBlack]}>
                                                My holdings
                                            </Text>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius16, Styles.backgroundColorLightViolet, Styles.paddingHorizontal10]}
                                                onPress={() => _handleHoldingModal(true)}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlue]}>
                                                    {typeId == null ? 'All' : typeId == 1 ? 'Fund' : typeId == 2 ? 'Goal' : typeId == 3 ? 'Basket' : 'All'}
                                                </Text>
                                                <Icon name={'child-arrow'}
                                                    size={CONSTANTS.Width24}
                                                    color={COLORS.BLACK} />
                                            </TouchableOpacity>

                                        </View>

                                        {/* portfolio card */}
                                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                                            {
                                                (holdingDataLoading) ?
                                                    <View style={[Styles.flexGrowOne, Styles.center, Styles.paddingTop76]}>
                                                        <ActivityIndicator color={COLORS.BLUE}
                                                            size={CONSTANTS.Width24} />
                                                    </View>
                                                    :
                                                    <FlatList data={internalHoldingsData}
                                                        bounces={false}
                                                        overScrollMode={'never'}
                                                        style={[Styles.flexOne]}
                                                        contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom86]}
                                                        initialNumToRender={5}
                                                        showsVerticalScrollIndicator={false}
                                                        keyExtractor={(item, i) => `key-${i}`}
                                                        renderItem={({ item, index }) => {
                                                            return (
                                                                <View style={[Styles.flexOne, Styles.paddingBottom16]}>
                                                                    <PortfolioCard portfolio={item}
                                                                        button={true}
                                                                        onPress={_handlePortfolio} />
                                                                </View>
                                                            )
                                                        }}
                                                        ListEmptyComponent={() => {
                                                            return (
                                                                <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                                    <EmptyScreen
                                                                        image={require("../../../Assets/images/empty_screen.png")}
                                                                        title={'No result found'}
                                                                        message='There is nothing to show right now' />
                                                                </View>
                                                            )
                                                        }} />
                                            }
                                        </View>
                                    </View>
                                    :
                                    <View style={[Styles.paddingHorizontal16]}>
                                        <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            External funds
                                        </Text>

                                        <FlatList data={externalHoldingsData}
                                            bounces={false}
                                            overScrollMode={'never'}
                                            style={[Styles.flexOne]}
                                            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom86]}
                                            initialNumToRender={5}
                                            showsVerticalScrollIndicator={false}
                                            keyExtractor={(item, i) => `key-${i}`}
                                            renderItem={({ item, index }) => {
                                                return (
                                                    <View style={[Styles.flexOne]}>
                                                        <ExternalFundCard portfolio={item}
                                                            button={true}
                                                            onPress={_handlePortfolio} />
                                                    </View>
                                                )
                                            }}
                                            ListEmptyComponent={() => {
                                                return (
                                                    <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                        <EmptyScreen
                                                            image={require("../../../Assets/images/empty_screen.png")}
                                                            title={'No result found'}
                                                            message='There is nothing to show right now' />
                                                    </View>
                                                )
                                            }} />

                                    </View>
                            }
                        </ScrollView>
                }
            </View>

            {/* full page loader when importing external portfolio */}
            {
                (loadExternalHoldings == true) &&
                <View style={[Styles.positionCenter]}>
                    <ActivityIndicator color={COLORS.BLUE}
                        size={CONSTANTS.Width24} />
                </View>
            }

            {
                (holdingsModalVisible == true) &&
                <HoldingsFilterModal show={holdingsModalVisible}
                    selectedId={[typeId]}
                    onClose={() => _closeModal()}
                    onChangeFilter={_handleChangeFilter} />
            }

            {
                (portfolioModalVisible == true) &&
                <PortfolioModal show={portfolioModalVisible}
                    data={PORTFOLIO_FILTER}
                    selectedId={selectedPortfolioType}
                    onClose={() => _portfolioClose()}
                    onSelect={_handleSelection} />
            }

        </SafeAreaView>
    )
}