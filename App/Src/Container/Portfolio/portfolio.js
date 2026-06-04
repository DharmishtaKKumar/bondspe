
/* 
    File: portfolio.js
    Description: portfolio file
    Author URI : https://evoqins.com
    Integration: @react-navigation/native,react-native-toast-message,react-redux, react-native-encrypted-storage
    Version: V1.1
*/

import React, { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import EncryptedStorage from 'react-native-encrypted-storage';

//manual imports
import { Service } from "../../../Service";
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { SectionTitle } from "../../Components/FormElement";
import { ExternalFundCard, InvestmentSummaryCard, ImportFundCard, HoldingsCard } from "../../Components/Cards";
import PortfolioCard from "../../Components/Cards/portfolio";
import { HoldingsFilterModal, PortfolioFilterModal, PortfolioModal } from "../../Components/Modal";
import { TabHeader } from "../../Components/Header";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { Store } from "../../../Store";
import { _formatToRupees, _getProfile } from "../../../Helper";
import { IFSHIndicator } from "../../Components/Activity-Indicator";

// portfolio filter
const PORTFOLIO_FILTER = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Your Investment'
    },
    {
        id: 2,
        name: 'External Investment'
    },
];

const FAMILY_LIST = [
    {
        id: null,
        name: 'All'
    },
    {
        id: -1,
        name: 'My portfolio'
    },
];

export default function Portfolio(props) {

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    const PROFILE = useSelector((state) => state.Reducer.USER_DATA);

    // useState variables
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [holdingsList, setHoldingsList] = useState([]);
    const [familyMembersList, setFamilyMembersList] = useState(FAMILY_LIST);
    const [familyId, setFamilyId] = useState(null);
    const [dashboardSummary, setDashboardSummary] = useState(null);
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [investmentType, setInvestmentType] = useState(PORTFOLIO_FILTER[0].id);
    const [typeId, setTypeId] = useState(null);
    const [selectedHoldingsCardType, setSelectedHoldingsCardType] = useState(1);
    const [isMasked, setIsMasked] = useState(false);
    const [loadExternalHoldings, setExternalHoldingsStatus] = useState(false);
    const [previousImportDetails, setPreviousImportDetails] = useState({});

    useEffect(() => {
        if (isFocused) {
            _getDashboardHoldings();
        }
    }, [isFocused, familyId, investmentType]);

    //Function - to handle holding modal 
    const _handleHoldingModal = (status) => {
        setFilterModalVisible(status);
    }

    //Function to handle the holding modal close
    const _closeModal = (status) => {
        setFilterModalVisible(status);
    }

    const _navigateToAnalysis = () => {
        navigation.navigate('portfolio-analysis', {
            family_id: familyId,
            investment_type: investmentType,
        });
    }

    // holding filter ID
    const _handleChangeFilter = async (selected_family, selected_investment_type) => {
        await Store.dispatch({ type: 'UPDATE_PORTFOLIO_FILTER', payload: { family_id: selected_family[0], investment_type: selected_investment_type[0] } });
        setFamilyId(selected_family[0]);
        setInvestmentType(selected_investment_type[0]);
        setFilterModalVisible(false);
    }

    //Function to navigate to orders
    const _handleProcessingAmt = async () => {
        // Pre-select the "Pending" order status filter (payment_status = 1) so the
        // orders listing opens showing only processing/pending orders. The listing
        // reads this filter from the store on focus. Keep the current family
        // context and show all order types of pending orders.
        await Store.dispatch({
            type: 'UPDATE_ORDERS_FILTER',
            payload: {
                family_id: familyId,
                order_type: null,
                order_status: 1
            }
        });
        navigation.navigate('orders');
    }

    // open external fund import
    const _handleImport = () => {
        // navigation.navigate('external-portfolio', {
        //     portfolio_imported: previousImportDetails.external_portfolio_imported
        // });
        navigation.navigate('fetch-external-portfolio');
    }

    // API - Get external holdings
    async function _getExternalImportDetails() {
        let get = true;
        let api = 'external-portfolio/dashboard';
        let params = null;

        try {
            setExternalHoldingsStatus(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setPreviousImportDetails({
                    "external_portfolio_imported": response.data.external_portfolio_imported,
                    "external_portfolio_imported_on": response.data.external_portfolio_imported_on
                });
            }
            setExternalHoldingsStatus(false);
        } catch (err) {
            console.log(api, 'catch error |', error);
        }
    };

    // API - dashboard holdings
    const _getDashboardHoldings = async () => {

        // kill api and relead if params available
        let filters = await Store.getState().Reducer.PORTFOLIO_FILTER;
        if (filters?.family_id != familyId || filters?.investment_type != investmentType) {
            setFamilyId(filters?.family_id);
            setInvestmentType(filters?.investment_type);
            return;
        }

        let api = 'dashboard/holdings';
        let is_get = false;
        let params = {
            investment_type: null,
            investment_type_filter: investmentType,
            filter: null,
            portfolio_for: familyId
        }

        try {
            setPageLoadingStatus(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                let masked_status = await EncryptedStorage.getItem('@MASKED_STATUS');
                if (masked_status === 'TRUE') {
                    setIsMasked(true);
                } else {
                    setIsMasked(false);
                }
                setDashboardSummary(response?.data?.summary ?? null);
                setHoldingsList(response?.data?.holdings ?? []);
            }
            let family_list = Store.getState().Reducer.FAMILY_MEMBERS_LIST;
            if (family_list?.length != 0) setFamilyMembersList(family_list);

            setPreviousImportDetails({
                "show_external_portfolio_banner": response.data?.show_external_portfolio_banner,
                "external_portfolio_imported": response.data?.external_portfolio_imported,
                "external_portfolio_imported_on": response.data?.external_portfolio_imported_on,
                "external_portfolio_holdings_count": response.data?.external_portfolio_holdings_count
            });
            setPageLoadingStatus(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    //handling the portfolio card 
    const _handlePortfolio = (type, data) => {
        if (data?.show_detail == true) {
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

            {/* <TabHeader type={2}     //? Header tab updated with 'drawer-screen' and 'notification' buttons
                title={'Portfolio'} /> */}

            <View style={[Styles.flexGrowOne]}>
                {
                    (pageLoading) ?
                        <View style={[Styles.flexOne, Styles.center]}>
                            {/* <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} /> */}
                            <IFSHIndicator type={2} />
                        </View>
                        :

                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            showsVerticalScrollIndicator={false}>

                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.padding16]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorOrngoonGreen]}>
                                    Portfolio
                                </Text>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.rowCenter, Styles.paddingVertical4, Styles.paddingHorizontal6, Styles.borderWidth2, Styles.borderRadius15, { borderColor: '#E9E9EB' }]}
                                    onPress={() => _handleHoldingModal(true)}>
                                    <Icon name={'sort'}
                                        size={CONSTANTS.Width16}
                                        color={'#44475B'}
                                        style={[Styles.marginRight4]} />

                                    <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight18, { color: '#44475B' }]}>
                                        Filter by: {investmentType == 2 ? 'External' : familyId != null ? familyMembersList?.filter((item) => item?.id == familyId)[0]?.name : 'All'}
                                    </Text>

                                    <Icon name={'child-arrow'}
                                        size={CONSTANTS.Width16}
                                        color={'#44475B'} />
                                </TouchableOpacity>
                            </View>

                            {/* investment summary card */}
                            {
                                (dashboardSummary != null) &&
                                <View style={[Styles.paddingHorizontal16]}>
                                    <InvestmentSummaryCard data={dashboardSummary}
                                        externalData={dashboardSummary}
                                        onPressTag={_navigateToAnalysis}
                                        isMasked={isMasked}
                                        type={2} />
                                </View>
                            }

                            {
                                ((dashboardSummary != null) && (dashboardSummary.processing_amount != undefined) && (dashboardSummary.processing_amount?.total > 0)) &&
                                <ProcessingCard data={dashboardSummary.processing_amount} />
                            }

                            {/* import fund card */}
                            {/* {
                                (investmentType == 2) &&
                                <ImportFundCard data={previousImportDetails}
                                    onPress={_handleImport} />
                            } */}

                            {
                                <View style={[Styles.center, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                                    {
                                        (previousImportDetails?.external_portfolio_imported != true) &&
                                        <View style={[Styles.center]}>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.interMedium, { color: '#1D1B20' }]}>
                                                Already invested elsewhere?
                                            </Text>

                                            <View style={[Styles.marginTop4]}>
                                                <Text style={[Styles.fontSize12, Styles.textAlignCenter, Styles.lineHeight18, Styles.interRegular, { color: '#1D1B20' }]}>
                                                    View, manage, and analyse all your mutual fund investments in one simple dashboard.
                                                </Text>
                                            </View>
                                        </View>
                                    }

                                    <TouchableOpacity onPress={() => _handleImport()}
                                        activeOpacity={0.8}
                                        style={[Styles.paddingVertical10, Styles.width328, Styles.row, Styles.center, Styles.paddingHorizontal16, Styles.borderRadius8, Styles.marginTop24, Styles.borderWidth2, { borderColor: COLORS.BLUE }]}>
                                        <Icon name={'file-upload'}
                                            size={CONSTANTS.Width16}
                                            color={COLORS.BLUE}
                                            style={[Styles.marginRight8, Styles.transForm180]} />
                                        <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.colorBlue]}>
                                            {(previousImportDetails?.external_portfolio_imported != true) ? 'Import external funds' : `Refresh external funds (${previousImportDetails?.external_portfolio_holdings_count})`}
                                        </Text>
                                    </TouchableOpacity>

                                    {
                                        (previousImportDetails?.external_portfolio_imported == true) &&
                                        <View style={[Styles.center, Styles.marginTop4]}>
                                            <Text style={[Styles.fontSize10, Styles.lineHeight18, Styles.poppinsRegular, { color: '#1D1B20' }]}>
                                                Last update: {previousImportDetails?.external_portfolio_imported_on}
                                            </Text>
                                        </View>
                                    }
                                </View>
                            }

                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.margin16]}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.interMedium, { color: '#1D1B20' }]}>
                                    Your holdings
                                </Text>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => setSelectedHoldingsCardType(selectedHoldingsCardType == 1 ? 2 : 1)}>
                                    <Icon name={selectedHoldingsCardType == 1 ? 'grids' : 'row-vertical'}
                                        size={CONSTANTS.Width16}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>
                            </View>

                            <View style={[Styles.paddingHorizontal16]}>
                                <FlatList data={holdingsList}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    initialNumToRender={5}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    contentContainerStyle={[Styles.paddingBottom32]}
                                    renderItem={({ item, index }) => {
                                        if (selectedHoldingsCardType == 1) {
                                            return (
                                                <HoldingsCard data={item}
                                                    cardStyle={[index != holdingsList.length - 1 && [Styles.marginBottom4]]}
                                                    onPress={_handlePortfolio} />
                                            )
                                        } else {
                                            return (
                                                <View style={[Styles.paddingBottom16]}>
                                                    <PortfolioCard portfolio={item}
                                                        button={item?.member_id == null || item?.member_id == undefined}
                                                        onPress={_handlePortfolio} />
                                                </View>
                                            )
                                        }
                                    }}
                                    ListEmptyComponent={() => {
                                        return (
                                            <View style={[Styles.alignItemsCenter, Styles.paddingTop86, Styles.marginBottom48]}>
                                                <EmptyScreen
                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                    title={'No result found'}
                                                    message='There is nothing to show right now' />
                                            </View>
                                        )
                                    }} />
                            </View>

                            <View style={[Styles.height72]} />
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
                (filterModalVisible == true) &&
                <PortfolioFilterModal show={filterModalVisible}
                    familyList={familyMembersList}
                    familyId={[familyId]}
                    investmentType={[investmentType]}
                    onClose={() => _closeModal()}
                    onChangeFilter={_handleChangeFilter} />
            }
        </SafeAreaView>
    )
}