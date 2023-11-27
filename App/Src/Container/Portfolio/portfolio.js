
/* 
    File: portfolio.js
    Description: portfolio file
    Author URI : https://evoqins.com
    Integration: @react-navigation/native,react-native-toast-message,react-redux
    Version: V1.1
*/


import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, ScrollView, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from '@react-navigation/native';
import Toast from "react-native-toast-message";
import { useSelector } from "react-redux";

//manual imports
import { Service } from "../../../Service";
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { SectionTitle } from "../../Components/FormElement";
import { ExternalFundCard, InvestmentSummaryCard } from "../../Components/Cards";
import PortfolioCard from "../../Components/Cards/portfolio";
import { HoldingsFilterModal, PortfolioModal } from "../../Components/Modal";
import { TabHeader } from "../../Components/Header";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { Store } from "../../../Store";
import { _profileDetails } from "../../../Helper";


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


export default function Portfolio(props) {

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);


    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [holdingDataLoading, setHoldingDataLoadingStatus] = useState(false);
    const [dashboardSummary, setDashboardSummary] = useState(null);
    const [assetAllocation, setAssetAllocation] = useState([]);

    const [holdingsModalVisible, setHoldingsModalVisible] = useState(false);
    const [portfolioModalVisible, setPortfolioModalVisible] = useState(false);
    const [selectedId, setSelectedId] = useState(1);
    const [activeName, setActiveName] = useState(PORTFOLIO_FILTER[0].name);
    const [typeId, setTypeId] = useState(null);
    const [holdingData, setHoldingData] = useState([]);
    const [userStatus, setUserStatus] = useState('');


    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            setTypeId(null);
            // _getProfileDetails();
            if (Store.getState().Reducer.USER_TOKEN != null) {
                _getDashboard();
                // _getHoldingData(typeId);
            } else {
                // setPageLoadingStatus(false);
            }
        })
        return subscribe;
    }, [navigation]);

    useEffect(() => {

    }, []);


    useEffect(() => {
        setHoldingDataLoadingStatus(true);
        holdingData.length = 0;
        setHoldingData([]);
        _getHoldingData(typeId);
    }, [typeId]);

    const _handleHoldingModal = (status) => {
        setHoldingsModalVisible(status);
    }

    const _handleInvestmentFilter = (status) => {
        setPortfolioModalVisible(status);
    }

    const _closeModal = (status) => {
        setHoldingsModalVisible(status);
    }

    const _portfolioClose = () => {
        setPortfolioModalVisible(false);
    }

    // holding filter ID
    const _handleChangeFilter = async (id) => {
        setTypeId(id[0]);
        setHoldingsModalVisible(false);
    }

    const _handleOrder = () => {
        navigation.navigate('orders')
    }

    const _handleSelection = (item) => {
        setActiveName(item.name);
        setSelectedId(item.id);
        setPortfolioModalVisible(false);
    }

    const _handlePortfolio = (type, data) => {

        let investment_type = data.type;
        if (type === 1) {   // type={1} => DETAIL-PAGE
            if (investment_type == 'Goal') {  // navigate to dashboard-detail => ['GOAL' || 'BASKET']
                navigation.navigate('invested-goal-detail', {
                    investedCard: data,
                    type: investment_type
                });
            } else if (investment_type == 'Basket') {
                navigation.navigate('invested-basket-detail', {
                    investedCard: data,
                    type: investment_type
                });
            } else {    // navigate to dasboard-detail => ['FUND']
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


    // // get profile
    // async function _getProfileDetails() {
    //     let profileDetails = await _getProfileDetails();
    //     console.log('profileDetails |', profileDetails);
    // }

    // // API  - GET: Profile data
    // async function _getProfile() {
    //     let get = true;
    //     let api = 'profile/get';
    //     let params = null;

    //     try {
    //         let response = await Service(get, api, params);

    //         if (response.status_code == 200) {
    //             setUserStatus(response.data.signup_progress_status);
    //         } else {
    //             // response fail with 400, 401, etc
    //             console.log('failed !!!', response.message);
    //         };

    //         setPageLoadingStatus(false);
    //     } catch (error) {
    //         // console.log('error_in_'+api, {error});
    //         setPageLoadingStatus(false);
    //     }
    // };


    // API - Get Dashboard details
    async function _getDashboard() {
        let get = true;
        let api = 'dashboard/get';
        let params = null

        try {
            let response = await Service(get, api, params);

            if (response.status_code == 200) {
                let data = response.data;
                setDashboardSummary(data.summary);
                setAssetAllocation(data.asset_allocation)
            } else {
                setDashboardSummary([]);
                // if (response.status_code != 400) {
                //     Toast.show({ type: 'failure', text1: response.message });
                // }
            }
            setPageLoadingStatus(false);
        } catch (err) {
            setPageLoadingStatus(false);
            // console.log('err', err);
        }
    };

    // API - Dashboard Holdings
    async function _getHoldingData(type) {
        setHoldingDataLoadingStatus(true);
        let get = false;
        let api = 'dashboard/holdings';
        let params = {
            investment_type: type,     // null => All  ||  1=> Fund level  ||  2=> Goal level  ||  3=> Basket
        }

        try {
            let response = await Service(get, api, params);
            // console.log("HOLDING data  ||", { params }, JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data;
                setHoldingData(data)
            } else {
                setHoldingData([]);
                // console.log('holdinding data', holdingData);
                // if (response.status_code != 400) {
                //     Toast.show({ type: 'failure', text1: response.message });
                // }
            }
            setHoldingDataLoadingStatus(false);
        } catch (err) {
            setHoldingDataLoadingStatus(false);
            // console.log('err', err);
        }
    };


    // INLINE-COMPONENT Processing card
    const ProcessingCard = (props) => {
        let processing_data = props.data;

        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.margin16, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}
                onPress={() => _handleOrder()}>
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
                        {processing_data.total_text}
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
            forceInset={CONSTANTS.forceInset}>

            <TabHeader type={2}     //? Header tab updated with 'drawer-screen' and 'notification' buttons
                title={'Portfolio'} />

            <View style={[Styles.flexOne]}>
                {
                    (pageLoading) ?
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} />
                        </View>
                        :
                        // (SIGNUP_PROGRESS_DATA.kyc_data.status != 'INVESTED') ?
                        (PROFILE.signup_progress_status != 'INVESTED') ?
                            <View style={[Styles.alignSelfCenter]}>
                                <EmptyScreen
                                    image={require("../../../Assets/images/empty_screen.png")}
                                    title={"No result found !"}
                                    message={"You have no investments to show"} />
                            </View>
                            :
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                contentContainerStyle={Styles.flexGrowOne}
                                showsVerticalScrollIndicator={false}>

                                <View>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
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
                                        <InvestmentSummaryCard data={dashboardSummary} />
                                    </View>
                                }

                                {
                                    ((dashboardSummary != null) && (dashboardSummary.processing_amount != undefined) && (dashboardSummary.processing_amount?.total > 0)) &&
                                    <View>
                                        <ProcessingCard data={dashboardSummary.processing_amount} />
                                    </View>
                                }

                                {
                                    // (activeName ==  'Your Investment') ?
                                    (selectedId == 1) ?
                                        <View>
                                            <View style={[Styles.paddingTop24, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                                                <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.lineHeight24, Styles.colorBlack]}>
                                                    My holdings
                                                </Text>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.row, Styles.borderRadius16, Styles.backgroundColorLightViolet, Styles.paddingHorizontal10]}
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
                                                        <FlatList data={holdingData}
                                                            bounces={false}
                                                            overScrollMode={'never'}
                                                            style={[Styles.flexOne]}
                                                            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom64]}
                                                            initialNumToRender={5}
                                                            showsVerticalScrollIndicator={false}
                                                            keyExtractor={(item, i) => `key-${i}`}
                                                            renderItem={({ item, index }) => {
                                                                return (
                                                                    <View style={[Styles.flexOne, Styles.paddingBottom16]}>
                                                                        <PortfolioCard portfolio={item}
                                                                            onPress={_handlePortfolio} />
                                                                    </View>
                                                                )
                                                            }}
                                                            ListEmptyComponent={() => {
                                                                return (
                                                                    <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                                        <EmptyScreen
                                                                            image={require("../../../Assets/images/empty_screen.png")}
                                                                            title={'No result found !'}
                                                                            message='There is nothing to show right now ' />
                                                                    </View>
                                                                )
                                                            }}
                                                        />
                                                }
                                            </View>
                                        </View>
                                        :
                                        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                External funds
                                            </Text>
                                            <ExternalFundCard />
                                        </View>
                                }

                            </ScrollView>
                }
            </View>


            {
                holdingsModalVisible == true &&
                <HoldingsFilterModal show={holdingsModalVisible}
                    selectedId={typeId}
                    onClose={() => _closeModal()}
                    onChangeFilter={_handleChangeFilter} />
            }

            {
                portfolioModalVisible == true &&
                <PortfolioModal show={portfolioModalVisible}
                    data={PORTFOLIO_FILTER}
                    selectedId={selectedId}
                    onClose={() => _portfolioClose()}
                    onSelect={_handleSelection} />
            }
        </SafeAreaView>
    )
}