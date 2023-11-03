

/* File : order-listing.js
 * Description : order listing file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, ScrollView, ActivityIndicator } from "react-native";
import SafeAreaView from "react-native-safe-area-view";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { OrderCard } from "../../Components/Cards";
import { OrderFilterModal } from "../../Components/Modal";
import { Statusbar } from "../../Components/Banner";
import { ToastView } from "../../Components/Toast";
import { EmptyScreen } from "../../Components/EmptyScreen";


// tab data
const TAB = [{
    id: 0,
    label: 'Life goals'
}, {
    id: 1,
    label: 'Individual funds'
}];


// life goal data
const LIFE_GOAL = [
    {
        id: 0,
        image: require("../../../Assets/images/life_goal.png"),
        title: 'Life goal: Home',
        date: '12 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '17,000',
        type: 'Lumpsum',
        payment: 'Failed',
        order: 'Failed',
    },
    {
        id: 1,
        image: require("../../../Assets/images/life_goal.png"),
        title: 'Life goal: Home',
        date: '8 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '17,000',
        type: 'Lumpsum',
        payment: 'Successful',
        order: 'Successful',
    },
    {
        id: 2,
        image: require("../../../Assets/images/life_goal.png"),
        title: 'Life goal: Home',
        date: '10 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '17,000',
        type: 'Lumpsum',
        payment: 'Pending',
        order: 'Pending',
    },
    {
        id: 3,
        image: require("../../../Assets/images/life_goal.png"),
        title: 'Life goal: Home',
        date: '12 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '17,000',
        type: 'Lumpsum',
        payment: 'Successful',
        order: 'Successful',
    },
]

// individual fund data
const INDIVIDUAL_FUND = [
    {
        id: 0,
        image: require("../../../Assets/images/birla.png"),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        date: '6 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '27,000',
        type: 'Lumpsum',
        nav: '667.89',
        payment: 'Failed',
        order: 'Failed',
    },
    {
        id: 1,
        image: require("../../../Assets/images/birla.png"),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        date: '8 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '27,000',
        type: 'Lumpsum',
        nav: '123.34',
        payment: 'Successful',
        order: 'Successful',
    },
    {
        id: 2,
        image: require("../../../Assets/images/birla.png"),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        date: '10 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '27,000',
        type: 'Lumpsum',
        nav: '23.45',
        payment: 'Failed',
        order: 'Failed',
    },
    {
        id: 3,
        image: require("../../../Assets/images/birla.png"),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        date: '12 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '27,000',
        type: 'Lumpsum',
        nav: '679.89',
        payment: 'Pending',
        order: 'Pending',
    },
]

export default function OrdersListing(props) {

    // useState variable
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [apiLoading, setAPILoadingStatus] = useState(false);
    const [selectedTab, setSelectedTab] = useState(0);
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [orderFilterData, setOrderFilterData] = useState(null);
    const [selectedFilterId, setSelectedFilterId] = useState(null);
    const [goalOrderList, setGoalOrderList] = useState([]);
    const [fundOrderList, setFundOrderList] = useState([]);
    
    useEffect(()=> {
        setPageLoadingStatus(true);
        _getOrderList();
        _getFilterData();
    },[]);

    useEffect(()=> {
        if (!pageLoading) {
            setPageLoadingStatus(true);
            _getOrderList();
            _getFilterData();
        }
    },[selectedTab])

    useEffect(() => {
        _getOrderList();
    },[selectedFilterId])

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTab(id);
    }

    // handling filter visibility
    const _closeFilterModal = (status) => {
        setFilterModalVisible(status);
    }

    const _handleChangeFilter = (selected_list) => {
        // console.log('selected ||', selected_list);
        setSelectedFilterId(selected_list);
    };

    // API : get order-List
    async function _getOrderList() {
        let payment_status= (selectedFilterId != null) ? [...selectedFilterId.payment_status] : null;
        let order_type= (selectedFilterId != null) ? [...selectedFilterId.order_type] : null;

        let is_get = false;
        let api = 'order/list';
        let params = {
            investment_type: (selectedTab == 0) ? 2 : 1,      // 2=> Goal level  ||  1=> Fund level || 3=> Growth Basket
            payment_status: payment_status,
            type: order_type
        };


        try {
            let response = await Service(is_get, api, params);
            console.log("order-list ||", {params}, {api},  JSON.stringify(response) );
            
            if (response.status_code == 200) {
                let data= response.data;
                
                
                if (selectedTab == 0) {
                    let goal_list = data.length > 0 ? data.map(item => [...item.data]) : [];
                    let merged_goal_array = [].concat(...goal_list);  
                    setGoalOrderList(merged_goal_array);

                } else {
                    let fund_order_list = data.length > 0 ? data.map(item => [...item.data]) : [];
                    let merged_fund_order = [].concat(...fund_order_list);
                    setFundOrderList(merged_fund_order);
                }
                setPageLoadingStatus(false);
            } else if (response.status_code == 400) {

                if (selectedTab == 0) {
                    setGoalOrderList([]);
                } else {
                    setFundOrderList([]);
                }
                // Toast.show({ type: 'failure', text1: response.message });
                setPageLoadingStatus(false);
            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setPageLoadingStatus(false);
        }
    };

    // API : get order filter data
    async function _getFilterData() {
        setAPILoadingStatus(true);
        let is_get = true;
        let api = 'order/filter-data';
        let params = null


        try {
            let response = await Service(is_get, api, params);
            console.log("order-filter-dat ||",JSON.stringify(response) );
            
            if (response.status_code == 200) {
                let data= response.data;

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

            {/* tab bar */}
             {/*!pageLoading && Styles.flexGrowOne  */}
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
                                style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                                <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorDarkishGrey, Styles.lineHeight24]}>
                                    Filter
                                </Text>
                                <Icon name={'child-arrow'}
                                    color={COLORS.LIVER}
                                    size={CONSTANTS.Width24} />
                            </TouchableOpacity>
                        </View>

                        <FlatList data={(selectedTab == 0) ? goalOrderList : fundOrderList}  
                            bounces={false}
                            showsHorizontalScrollIndicator={false}
                            showsVerticalScrollIndicator={false}
                            style={[Styles.flexOne, Styles.paddingTop16]}
                            contentContainerStyle={[ Styles.flexGrowOne, Styles.paddingBottom32]}
                            overScrollMode="never"
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.flexOne]}>
                                        {
                                            selectedTab == 0 ?
                                                <OrderCard data={item}
                                                    icon={true} />
                                                :
                                                <OrderCard data={item}
                                                    fund={true} />
                                        }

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
                            />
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

            {/* toast view */}
            <ToastView />
        </SafeAreaView>
    )
}