/* 
    File : order-listing.js
    * Description : order listing file
    *  Author URI : https://evoqins.com
    * Integrations :
    * Version : v1.1
*/

import React, { useEffect, useState, Fragment, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, ScrollView } from "react-native";


//manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { OrderCard } from "../../Components/Cards";
import { FamilyList, OrderFilterModal, PortfolioModal } from "../../Components/Modal";
import { Statusbar } from "../../Components/Banner";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { Dropdown } from "../../Components/FormElement";
import { SafeAreaView } from "react-native-safe-area-context";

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


export default function OrdersListing(props) {

    //useRef variable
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
    const [selectedFamId, setSelectedFamId] = useState(null);
    // const [familyListModal, setFamilyListModal] = useState(false);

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
            _getOrderList(selectedFamId);
        }
    }, [selectedTab, selectedFamId]);


    useEffect(() => {
        if (footerLoader == false && selectedFilterId != null) {
            _getOrderList(selectedFamId);
        }
    }, [selectedFilterId, selectedFamId]);

    useEffect(() => {
        if (pageNum == 0) {
            setPageNum(1);
        } else if (initialRenderRef.current == false) {
            setFooterLoaderStatus(true);
            _getOrderList(selectedFamId);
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
            setSelectedFamId(null);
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

    //handle family modal list
    // const _handleFamilyList = (status) => {
    //     setFamilyListModal(true);
    // }


    //handling family modal close
    // const _closeFamilyModal = (status) => {
    //     setFamilyListModal(false);
    // }


    //handling selected family member
    const _handleSelectedFam = (id, selected_id, status, selectedFam) => {
        setLoader(true);
        setPageNum(1);
        setSelectedFamId(id);
        setAPILoadingStatus(true);
        setLoader(false);
        // _getOrderList(selectedFamId);

    }

    // API : get order-List
    async function _getOrderList(family_id) {
        setAPILoadingStatus(true);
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
            page_num: pageNum,
            family_detail_id: selectedFamId
        };

        try {
            let response = await Service(is_get, api, params);
            console.log('order/list-order', (response), params);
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
        let is_get = false;
        let api = 'order/filter-data';
        let params = {
            family_detail_id: selectedFamId
        }
        try {
            let response = await Service(is_get, api, params);
            console.log('order/filter-data', JSON.stringify(response));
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
        <SafeAreaView edges= {['top', 'bottom']}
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

                        {/* <View style={[Styles.paddingTop8, Styles.paddingHorizontal16, Styles.row, Styles.alignSelfCenter, Styles.paddingBottom4]}>
                            <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.lineHeight25, Styles.colorBlack, Styles.alignSelfCenter]}>
                                Recent orders of:{' '}
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleFamilyList(true)}
                                style={[Styles.row, Styles.height40,Styles.flexOne, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.borderWidth1, Styles.borderColorLiteLightGrey, Styles.alignItemsCenter]}>
                                <View >
                                    <Text style={[ Styles.poppinsRegular, Styles.fontSize14, Styles.colorBlack, Styles.alignSelfkCenter]}>
                                        {activeName}
                                    </Text>
                                </View>

                                <View>
                                    <Icon name={'child-arrow'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BLACK} />
                                </View>
                            </TouchableOpacity>
                        </View> */}

                        <View>
                            <ScrollView showsHorizontalScrollIndicator={false}
                                horizontal={true}
                                showsVerticalScrollIndicator={false}
                                scrollEnabled={true}
                                bounces={false}
                                contentContainerStyle={[Styles.marginBottom16]}
                                overScrollMode={'never'}>

                                <View style={[Styles.paddingHorizontal16, Styles.row, Styles.flexWrap]}>
                                    {orderFilterData?.family?.map((item, index) => {
                                        return (
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _handleSelectedFam(item.id)}>
                                                    <View style={[Styles.row, Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingVertical8, Styles.marginRight11, (item.id == selectedFamId) ? [Styles.backgroundColorPeriwinkle, Styles.borderColorBlue] : [Styles.borderColorLightGrey, Styles.borderWidth1], Styles.borderRadius24, Styles.alignItemsCenter]}>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, (item.id == selectedFamId) ? [Styles.colorBlack] : Styles.colorBlack, Styles.textAlignCenter]}>
                                                            {item.name}
                                                        </Text>
                                                    </View>
                                                </TouchableOpacity>
                                        )
                                    })}
                                </View>
                            </ScrollView>
                        </View>

                        <View style={[Styles.row, Styles.paddingHorizontal16, Styles.alignItemsCenter]}>
                            <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.lineHeight25, Styles.colorBlack, Styles.alignItemsCenter, Styles.textAlignCenter]}>
                                Recent orders
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _closeFilterModal(true)}
                                disabled={loader}
                                style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4, Styles.positionAbsoluteRight, Styles.marginRight16]}>
                                <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorDarkishGrey, Styles.lineHeight24]}>
                                    Filter
                                </Text>
                                <Icon name={'child-arrow'}
                                    color={COLORS.LIVER}
                                    size={CONSTANTS.Width24} />
                            </TouchableOpacity>
                        </View>

                        {
                            (pageLoading) ?
                                <View style={[Styles.flexGrowOne, Styles.center]}>
                                    <ActivityIndicator color={COLORS.BLUE}
                                        size={CONSTANTS.Width24} />
                                </View>
                                :
                                <View style={[Styles.flexGrowOne, Styles.paddingTop32]}>
                                    {
                                        (selectedTab == 0) ?
                                            <FlatList data={goalOrderList}
                                                bounces={false}
                                                showsHorizontalScrollIndicator={false}
                                                showsVerticalScrollIndicator={false}
                                                style={[Styles.flexOne]}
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

            {/* {
                (familyListModal) &&
                <FamilyList show={familyListModal}
                    data={FAMILY_LIST}
                    selectedId={selectedFamId}
                    onSelect={_handleSelectedFam}
                    onClose={() => _closeFamilyModal(false)} />
            } */}


        </SafeAreaView >
    )
}