/* 
    File : order-listing.js
    * Description : order listing file
    *  Author URI : https://evoqins.com
    * Integrations :
    * Version : v1.1
*/

import React, { useEffect, useState, Fragment, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import SafeAreaView from "react-native-safe-area-view";

//manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { OrderCard } from "../../Components/Cards";
import { OrderFilterModal, PortfolioModal } from "../../Components/Modal";
import { Statusbar } from "../../Components/Banner";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { Dropdown } from "../../Components/FormElement";

// tab data
const TAB = [{
    id: 0,
    label: 'Goals'
}, {
    id: 1,
    label: 'Basket'
}, {
    id: 2,
    label: 'Funds'
}];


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

export default function OrdersListing(props) {

    const initialRenderRef = useRef(true);

    // useState variable
    const [pageLoading, setPageLoadingStatus] = useState(false);
    const [apiLoading, setAPILoadingStatus] = useState(true);
    const [loader, setLoader] = useState(true);
    const [selectedTab, setSelectedTab] = useState(0);
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [orderFilterData, setOrderFilterData] = useState(null);
    const [selectedFilterId, setSelectedFilterId] = useState(null);
    const [goalOrderList, setGoalOrderList] = useState([]);
    const [fundOrderList, setFundOrderList] = useState([]);
    const [basketOrderList, setBasketOrderList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pageNum, setPageNum] = useState(1);
    const [footerLoader, setFooterLoaderStatus] = useState(false);
    const [endReached, setEndReached] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState([]);
    const [orderTypes, setOrderTypes] = useState([]);

    const [portfolioModalVisible, setPortfolioModalVisible] = useState(false);
    const [activeName, setActiveName] = useState(PORTFOLIO_FILTER[0].name);
    const [selectedId, setSelectedId] = useState(1);

    useEffect(() => {
        setPageLoadingStatus(true);
        // _getOrderList();
        _getFilterData();
        let default_type = (props.route.params?.type) ? props.route.params.type : 'Goal';
        if (default_type == 'Goal') {
            setSelectedTab(0);
        } else if (default_type == 'Basket') {
            setSelectedTab(1);
        } else {
            setSelectedTab(2);
        }
    }, []);

    useEffect(() => {
        if (!pageLoading && (pageNum > 0)) {
            setPageLoadingStatus(true);
            _getOrderList();
        }
    }, [selectedTab]);


    useEffect(() => {
        if (footerLoader == false && selectedFilterId != null) {
            _getOrderList();
        }
    }, [selectedFilterId]);

    useEffect(() => {
        if (pageNum == 0) {
            setPageNum(1);
        } else if (initialRenderRef.current == false) {
            setFooterLoaderStatus(true);
            _getOrderList();
        }
    }, [pageNum]);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        if (id != selectedTab) {
            setLoader(true);
            if (selectedTab == 0) {
                goalOrderList.length = 0;
                setGoalOrderList([]);
            } else if (selectedTab == 1) {
                basketOrderList.length = 0;
                setBasketOrderList([]);
            } else {
                fundOrderList.length = 0;
                setFundOrderList([]);
            }
            setPageNum(0);
            setOrderTypes([]);
            setPaymentStatus([]);
            setEndReached(false);
            setSelectedTab(id);
        }
    }

    // handling filter visibility
    const _closeFilterModal = (status) => {
        setFilterModalVisible(status);
    }

    // handle change filter
    const _handleChangeFilter = (payment_status, order_type) => {
        if (selectedTab == 0) {
            goalOrderList.length = 0;
            setGoalOrderList([]);
        } else if (selectedTab == 1) {
            basketOrderList.length = 0;
            setBasketOrderList([]);
        } else {
            fundOrderList.length = 0;
            setFundOrderList([]);
        }
        setLoader(true);
        setEndReached(false);
        setOrderTypes([...order_type]);
        setPaymentStatus([...payment_status]);
        setPageNum(0);
    };

    // handling the pagination
    const _handlePagination = () => {
        if (pageNum == 0) {
            setPageNum(1);
        } else {
            if (pageLoading == false && endReached == false) {
                setPageNum(pageNum + 1);
            }
        }
    }

    const _handleInvestmentFilter = (status) => {
        setPortfolioModalVisible(status);
    }

    const _portfolioClose = () => {
        setPortfolioModalVisible(false);
    }


    const _handleSelection = (item) => {
        setActiveName(item.name);
        // setSelectedId(item.id);
        // setPortfolioModalVisible(false);
    }

    function _handleDropdown(data, status, type) {
        console.log('dcbsdknjcnds', data);
    }

    // API : get order-List
    async function _getOrderList() {
        let investment_type = 1;
        if (selectedTab == 0) {
            investment_type = 2;// Goal
        } else if (selectedTab == 1) {
            investment_type = 3;// Basket
        } else {
            investment_type = 1;// MF
        }
        let is_get = false;
        let api = 'order/list-order';
        let params = {
            investment_type: investment_type,      // 2=> Goal level  ||  1=> Fund level || 3=> Growth Basket
            payment_status: paymentStatus,
            type: orderTypes,
            page_num: pageNum
        };
        try {
            let response = await Service(is_get, api, params);

            if (response.status_code == 200) {
                let order_data = response.data.orders;
                if (selectedTab == 0) {
                    let merged_goal_orders = goalOrderList.concat(...order_data);
                    setGoalOrderList(merged_goal_orders);
                } else if (selectedTab == 1) {
                    let merged_basket_orders = basketOrderList.concat(...order_data);
                    setBasketOrderList(merged_basket_orders);
                } else {
                    let merged_fund_order = fundOrderList.concat(...order_data);
                    setFundOrderList(merged_fund_order);
                }
                setEndReached(false);
                setFooterLoaderStatus(false);
                setPageLoadingStatus(false);
            } else if (response.status_code == 400) {
                if (pageNum == 1) {
                    if (selectedTab == 0) {
                        setGoalOrderList([]);
                    } else if (selectedTab == 1) {
                        setBasketOrderList([]);
                    } else {
                        setFundOrderList([]);
                    }
                }
                setEndReached(true);
                setFooterLoaderStatus(false);
                setPageLoadingStatus(false);
            }
            initialRenderRef.current = false;
            setLoader(false);
        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err, "k");
            setFooterLoaderStatus(false);
            setPageLoadingStatus(false);
            setLoader(false);
        }
    };

    // API : get order filter data
    async function _getFilterData() {
        // setAPILoadingStatus(true);
        let is_get = true;
        let api = 'order/filter-data';
        let params = null
        try {
            let response = await Service(is_get, api, params);

            if (response.status_code == 200) {
                let data = response.data;

                setOrderFilterData(data)
                setAPILoadingStatus(false);
            } else if (response.status_code == 400) {
                setAPILoadingStatus(false);
            }
        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
            setAPILoadingStatus(false);
        }
    };

    return (
        <SafeAreaView forceInset={CONSTANTS.forceInset}
            style={[Styles.container]}>

            {/* status bar */}
            <Statusbar />

            {/* navigation bar */}
            <CustomHeader type={1}
                label={"Orders"} />

            {/* investment type tab */}
            <View style={[Styles.height72]}>
                <CustomTab data={TAB}
                    spaceAround={true}
                    // type={2}
                    selectedTab={selectedTab}
                    onPress={_handleSelectTab} />
            </View>

            {
                (loader) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                    :
                    <Fragment>

                        <View style={[Styles.paddingTop8, Styles.paddingHorizontal16, Styles.row, Styles.spacelBetween, Styles.paddingBottom4]}>
                            <Text style={[Styles.fontSize16, Styles.paddingTop2, Styles.poppinsMedium, Styles.lineHeight25, Styles.colorBlack]}>
                                Recent orders of:{ }
                            </Text>
                            {/* <Text onPress={() => _handleInvestmentFilter(true)}>
                                {activeName}
                            </Text> */}
                             <Dropdown label={activeName}
                                            type={'family'}
                                            data={PORTFOLIO_FILTER}
                                            placeholder={'Select'}
                                            // selectedId={selectedBankId}
                                            // error={bankError}
                                            onSelect={(data, status) => _handleDropdown(data, status, 1)} />
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _closeFilterModal(true)}
                            disabled={loader}
                            style={[Styles.borderRadius16, Styles.row, Styles.alignItemsCenter, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4, Styles.positionAbsoluteRight, Styles.marginTop176, Styles.marginRight16]}>
                            <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorDarkishGrey, Styles.lineHeight24]}>
                                Filter
                            </Text>
                            <Icon name={'child-arrow'}
                                color={COLORS.LIVER}
                                size={CONSTANTS.Width24} />
                        </TouchableOpacity>

                        {
                            (pageLoading) ?
                                <View style={[Styles.flexGrowOne, Styles.center]}>
                                    <ActivityIndicator color={COLORS.BLUE}
                                        size={CONSTANTS.Width24} />
                                </View>
                                :
                                <View style={[Styles.flexGrowOne, Styles.paddingTop16]}>
                                    {
                                        (selectedTab == 0) ?
                                            <FlatList data={goalOrderList}
                                                bounces={false}
                                                showsHorizontalScrollIndicator={false}
                                                showsVerticalScrollIndicator={false}
                                                style={[Styles.flexOne, Styles.paddingTop32]}
                                                contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                                initialNumToRender={3}
                                                overScrollMode="never"
                                                keyExtractor={(item, i) => `key-${i}`}
                                                onEndReachedThreshold={0.01}
                                                onEndReached={() => {
                                                    _handlePagination();
                                                }}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <View style={[Styles.flexOne]}>
                                                            <OrderCard data={item}
                                                                icon={true} />
                                                        </View>
                                                    )
                                                }}
                                                ListEmptyComponent={() => {
                                                    return (
                                                        <View style={[Styles.flexGrowOne]}>
                                                            <EmptyScreen
                                                                image={require("../../../Assets/images/empty_screen.png")}
                                                                title={"No result found"}
                                                                message={"You haven't invested in any goals"} />
                                                        </View>
                                                    )
                                                }}
                                                ListFooterComponent={() => {
                                                    return (
                                                        <Fragment>
                                                            {
                                                                (footerLoader == true) &&
                                                                <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                                    <ActivityIndicators />
                                                                </View>
                                                            }
                                                        </Fragment>
                                                    )
                                                }} />
                                            :
                                            (selectedTab == 1) ?
                                                <FlatList data={basketOrderList}
                                                    bounces={false}
                                                    showsHorizontalScrollIndicator={false}
                                                    showsVerticalScrollIndicator={false}
                                                    style={[Styles.flexOne, Styles.paddingTop16]}
                                                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                                    initialNumToRender={3}
                                                    overScrollMode="never"
                                                    keyExtractor={(item, i) => `key-${i}`}
                                                    onEndReachedThreshold={0.01}
                                                    onEndReached={() => {
                                                        _handlePagination();
                                                    }}
                                                    renderItem={({ item, index }) => {
                                                        return (
                                                            <View style={[Styles.flexOne]}>
                                                                <OrderCard data={item}
                                                                    icon={true} />
                                                            </View>
                                                        )
                                                    }}
                                                    ListEmptyComponent={() => {
                                                        return (
                                                            <View style={[Styles.flexGrowOne]}>
                                                                <EmptyScreen
                                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                                    title={"No result found"}
                                                                    message={"You haven't invested in any baskets"} />
                                                            </View>
                                                        )
                                                    }}
                                                    ListFooterComponent={() => {
                                                        return (
                                                            <Fragment>
                                                                {
                                                                    (footerLoader == true) &&
                                                                    <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                                        <ActivityIndicators />
                                                                    </View>
                                                                }
                                                            </Fragment>
                                                        )
                                                    }} />
                                                :
                                                <FlatList data={fundOrderList}
                                                    bounces={false}
                                                    showsHorizontalScrollIndicator={false}
                                                    showsVerticalScrollIndicator={false}
                                                    style={[Styles.flexOne, Styles.paddingTop16]}
                                                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                                    onEndReachedThreshold={0.01}
                                                    initialNumToRender={3}
                                                    onEndReached={() => {
                                                        _handlePagination();
                                                    }}
                                                    overScrollMode="never"
                                                    keyExtractor={(item, i) => `key-${i}`}
                                                    renderItem={({ item, index }) => {
                                                        return (
                                                            // <View style={[Styles.flexOne]}>
                                                            <OrderCard data={item}
                                                                fund={true} />
                                                            // </View>
                                                        )
                                                    }}
                                                    ListEmptyComponent={() => {
                                                        return (
                                                            <View style={[Styles.flexGrowOne]}>
                                                                <EmptyScreen
                                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                                    title={"No result found"}
                                                                    message={"You haven't invested in any mutual funds"} />
                                                            </View>
                                                        )
                                                    }}
                                                    ListFooterComponent={() => {
                                                        return (
                                                            <Fragment>
                                                                {
                                                                    (footerLoader == true) &&
                                                                    <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                                        <ActivityIndicators />
                                                                    </View>
                                                                }
                                                            </Fragment>
                                                        )
                                                    }} />
                                    }
                                </View>
                        }
                    </Fragment>
            }

            {/* order filter modal*/}
            {
                (filterModalVisible) &&
                <OrderFilterModal data={orderFilterData}
                    show={filterModalVisible}
                    selectedId={selectedFilterId}
                    paymentStatus={paymentStatus}
                    orderType={orderTypes}
                    onClose={() => _closeFilterModal(false)}
                    onChangeFilter={_handleChangeFilter} />
            }


           
        </SafeAreaView>
    )
}