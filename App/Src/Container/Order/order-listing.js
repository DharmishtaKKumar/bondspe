/* 
    File : order-listing.js
    * Description : order listing file
    *  Author URI : https://evoqins.com
    * Integrations :
    * Version : v1.1
*/

import React, { useEffect, useState, Fragment } from "react";
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import SafeAreaView from "react-native-safe-area-view";

//manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { OrderCard } from "../../Components/Cards";
import { OrderFilterModal } from "../../Components/Modal";
import { Statusbar } from "../../Components/Banner";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { ActivityIndicators } from "../../Components/Activity-Indicator";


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

    // useState variable
    const [pageLoading, setPageLoadingStatus] = useState(true);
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

    useEffect(() => {
        setPageLoadingStatus(true);
        _getOrderList();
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
        if (!pageLoading) {
            setPageLoadingStatus(true);
            setFooterLoaderStatus(true)
            _getOrderList();
            // _getFilterData();
            // _getFilterData();
            setSelectedFilterId(null);
        }
    }, [selectedTab]);

 
    useEffect(() => {
        if (footerLoader == false && selectedFilterId != null) {
            _getOrderList();
        }
    }, [selectedFilterId]);

    useEffect(() => {
        if (pageLoading == false) {
            setFooterLoaderStatus(true);
            _getOrderList();
        }
    }, [pageNum]);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        if (id != selectedTab) {
            setPageNum(1);
            setEndReached(false);

            goalOrderList.length= 0;
            setGoalOrderList([]);

            basketOrderList.length= 0;
            setBasketOrderList([]);

            fundOrderList.length= 0;
            setFundOrderList([]);

            setSelectedTab(id);
        }
    }

    // handling filter visibility
    const _closeFilterModal = (status) => {
        setFilterModalVisible(status);
    }

    const _handleChangeFilter = (selected_list) => {
        // console.log('selected ||', selected_list);
        setSelectedFilterId(selected_list);
    };

    // handling the pagination
    const _handlePagination = () => {
        if (pageLoading == false && endReached == false) {
            setPageNum(pageNum + 1);
            // setPageLoading(true);
        }
    }

    // API : get order-List
    async function _getOrderList() {
        // console.log(" get-List !!!!!");
        let payment_status = (selectedFilterId != null) ? [...selectedFilterId.payment_status] : null;
        let order_type = (selectedFilterId != null) ? [...selectedFilterId.order_type] : null;
        // console.log('selected tab ::=>', selectedTab);

  
        let investment_type = 1;
        if (selectedTab == 0) {
            investment_type = 2;// Goal
        } else if (selectedTab == 1) {
            investment_type = 3;// Basket
        } else {
            investment_type = 1;// MF
        }


        let is_get = false;
        let api = 'order/list';
        let params = {
            investment_type: investment_type,      // 2=> Goal level  ||  1=> Fund level || 3=> Growth Basket
            payment_status: payment_status,
            type: order_type,
            page_num: pageNum,
        };


        try {
            setLoader(true);
            let response = await Service(is_get, api, params);
            // console.log("order-list ||", { params }, { api }, JSON.stringify(response));

            if (response.status_code == 200) {
                let data = response.data;


                if (selectedTab == 0) {
                    // let goal_list = data.length > 0 ? data.map(item =>item) : [];
                    // let merged_goal_array = [].concat(...goal_list);
                    // let goal_list = data.length > 0 ? data.map(item => [...item.data]) : [];
                    let goal_list = data.length > 0 ? data.map(item => item) : [];
                    let merged_goal_array = goalOrderList.concat(...goal_list);
                    setGoalOrderList(merged_goal_array);
                
                } else if (selectedTab == 1) {
                    let basket_list = data.length > 0 ? data.map(item => item) : [];
                    let merged_basket_array = basketOrderList.concat(...basket_list);
                    setBasketOrderList(merged_basket_array);

                } else {
                    // let fund_order_list = data.length > 0 ? data.map(item =>item) : [];
                    // let merged_fund_order = [].concat(...fund_order_list);
                    // let fund_order_list = data.length > 0 ? data.map(item => [...item.data]) : [];
                    let fund_order_list = data.length > 0 ? data.map(item => item) : [];
                    let merged_fund_order = fundOrderList.concat(...fund_order_list);
                    setFundOrderList(merged_fund_order);
                }
                setEndReached(false);
                setFooterLoaderStatus(false);
                setPageLoadingStatus(false);
            } else if (response.status_code == 400) {

                if (selectedTab == 0) {
                    setGoalOrderList([]);

                } else if (selectedTab == 1) {
                    setBasketOrderList([]);
                } else {
                    setFundOrderList([]);
                }
                // Toast.show({ type: 'failure', text1: response.message });
                setEndReached(true);
                setFooterLoaderStatus(false);
                setPageLoadingStatus(false);
            }
            setLoader(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err, "k");
            setFooterLoaderStatus(false);
            setPageLoadingStatus(false);
            setLoader(false);
        }
    };
// console.log(" length ++++++ ", basketOrderList.length, goalOrderList.length, fundOrderList.length);
    // API : get order filter data
    async function _getFilterData() {
        // setAPILoadingStatus(true);
        let is_get = true;
        let api = 'order/filter-data';
        let params = null


        try {
            let response = await Service(is_get, api, params);
            // console.log("order-filter-dat ||", JSON.stringify(response, params));

            if (response.status_code == 200) {
                let data = response.data;

                setOrderFilterData(data)
                setAPILoadingStatus(false);
            } else if (response.status_code == 400) {
                // Toast.show({ type: 'failure', text1: response.message });
                setAPILoadingStatus(false);
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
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

            <View>
                <CustomTab data={TAB}
                    spaceAround={true}
                    type={2}
                    selectedTab={selectedTab}
                    onPress={_handleSelectTab} />
            </View>

            {
                (pageLoading) ?
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} />
                        </View>
                    :
                        <>

                            <View style={[Styles.paddingTop32, Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween, Styles.paddingBottom4]}>
                                <Text style={[Styles.fontSize16, Styles.paddingTop2, Styles.poppinsMedium, Styles.lineHeight25, Styles.colorBlack]}>
                                    Recent orders
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _closeFilterModal(true)}
                                    disabled={loader}
                                    style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                                    <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorDarkishGrey, Styles.lineHeight24]}>
                                        Filter
                                    </Text>
                                    <Icon name={'child-arrow'}
                                        color={COLORS.LIVER}
                                        size={CONSTANTS.Width24} />
                                </TouchableOpacity>
                            </View>
                            
                            {
                                loader == true  ? 
                                    <View style={[Styles.flexOne]}>
                                        <ActivityIndicators />
                                    </View>
                                : 
                                    <View style={[Styles.flexGrowOne, Styles.paddingTop16]}>
                                        {
                                            (selectedTab == 0) ?
                                                <FlatList data={goalOrderList}
                                                    bounces={false}
                                                    showsHorizontalScrollIndicator={false}
                                                    showsVerticalScrollIndicator={false}
                                                    style={[Styles.flexOne, Styles.paddingTop16]}
                                                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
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
                                                                    title={"No result found !"}
                                                                    message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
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
                                                    }}
                                                />
                                                :
                                                (selectedTab == 1) ?
                                                    <FlatList data={basketOrderList}
                                                        bounces={false}
                                                        showsHorizontalScrollIndicator={false}
                                                        showsVerticalScrollIndicator={false}
                                                        style={[Styles.flexOne, Styles.paddingTop16]}
                                                        contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                                        overScrollMode="never"
                                                        keyExtractor={(item, i) => `key-${i}`}
                                                        onEndReachedThreshold={0.01}
                                                        onEndReached={() => {
                                                            _handlePagination();
                                                        }}
                                                        renderItem={({ item, index }) => {
                                                            return (
                                                                <View style={[Styles.flexOne]}>
                                                                    <OrderCard data={item} />
                                                                </View>
                                                            )
                                                        }}
                                                        ListEmptyComponent={() => {
                                                            return (
                                                                <View style={[Styles.flexGrowOne]}>
                                                                    <EmptyScreen
                                                                        image={require("../../../Assets/images/empty_screen.png")}
                                                                        title={"No result found !"}
                                                                        message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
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
                                                        }}
                                                    />
                                                    :
                                                    <FlatList data={fundOrderList}
                                                        bounces={false}
                                                        showsHorizontalScrollIndicator={false}
                                                        showsVerticalScrollIndicator={false}
                                                        style={[Styles.flexOne, Styles.paddingTop16]}
                                                        contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                                        onEndReachedThreshold={0.01}
                                                        onEndReached={() => {
                                                            _handlePagination();
                                                        }}
                                                        overScrollMode="never"
                                                        keyExtractor={(item, i) => `key-${i}`}
                                                        renderItem={({ item, index }) => {
                                                            return (
                                                                <View style={[Styles.flexOne]}>
                                                                    <OrderCard data={item}
                                                                        fund={true} />
                                                                </View>
                                                            )
                                                        }}
                                                        ListEmptyComponent={() => {
                                                            return (
                                                                <View style={[Styles.flexGrowOne]}>
                                                                    <EmptyScreen
                                                                        image={require("../../../Assets/images/empty_screen.png")}
                                                                        title={"No result found !"}
                                                                        message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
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
                                                        }}
                                                    />
                                        }
                                    </View>
                            }

                            {/* // <FlatList data={fundOrderList}
                                    //     // data={(selectedTab == 0) ? goalOrderList : (selectedTab == 1) ? basketOrderList : fundOrderList}
                                    //     bounces={false}
                                    //     showsHorizontalScrollIndicator={false}
                                    //     showsVerticalScrollIndicator={false}
                                    //     style={[Styles.flexOne, Styles.paddingTop16]}
                                    //     contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                    //     overScrollMode="never"
                                    //     keyExtractor={(item, i) => `key-${i}`}
                                    //     renderItem={({ item, index }) => {
                                    //         return (
                                    //             <View style={[Styles.flexOne]}>
                                    //                 {
                                    //                     selectedTab == 0 ?
                                    //                         <OrderCard data={item}
                                    //                             icon={true} />
                                    //                         :
                                    //                         selectedTab == 1 ?
                                    //                             <OrderCard data={[]} />
                                    //                             :
                                    //                             <OrderCard data={item}
                                    //                                 fund={true} />
                                    //                 }

                                    //             </View>
                                    //         )
                                    //     }}
                                    //     ListEmptyComponent={() => {
                                    //         return (
                                    //             <View style={[Styles.flexGrowOne]}>
                                    //                 <EmptyScreen
                                    //                     image={require("../../../Assets/images/empty_screen.png")}
                                    //                     title={"No result found !"}
                                    //                     message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                                    //             </View>
                                    //         )
                                    //     }}
                                    // /> */}


                        </>
            }

            {/* order filter modal*/}
            {
                (filterModalVisible) == true &&
                <OrderFilterModal data={orderFilterData}
                    show={filterModalVisible}
                    onClose={() => _closeFilterModal(false)}
                    selectedId={selectedFilterId}
                    onChangeFilter={_handleChangeFilter}
                />
            }

        </SafeAreaView>
    )
}