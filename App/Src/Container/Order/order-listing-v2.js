/* 
    File : order-listing-v2.js
    * Description : v2order listing page
    *  Author URI : https://evoqins.com
    * Integrations :
    * Version : v1.1
*/

import React, { useEffect, useState, Fragment, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, ScrollView } from "react-native";

import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { OrderCard, OrderCardV2 } from "../../Components/Cards";
import { FamilyList, OrderFilterModal, OrderFilterModalV2, PortfolioModal } from "../../Components/Modal";
import { Statusbar } from "../../Components/Banner";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";
import { Dropdown } from "../../Components/FormElement";
import { SafeAreaView } from "react-native-safe-area-context";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { Store } from "../../../Store";

// tab data
const TABS = [
    {
        id: null,
        label: 'All'
    },
    {
        id: 1,
        label: 'Funds'
    },
    {
        id: 2,
        label: 'Goals'
    },
    {
        id: 3,
        label: 'Basket'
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

export default function OrdersListingV2(props) {

    //useRef variable
    const initialRenderRef = useRef(true);

    // navigation variables
    const isFocused = useIsFocused();
    const navigation = useNavigation();

    // useState variable
    const [pageLoading, setPageLoading] = useState(true);
    const [showOrdersFilter, setShowOrdersFilter] = useState(false);
    const [familyMembersList, setFamilyMembersList] = useState(FAMILY_LIST);
    const [familyId, setFamilyId] = useState(-1);
    const [orderType, setOrderType] = useState(null);
    const [orderStatus, setOrderStatus] = useState(null);
    const [selectedTab, setSelectedTab] = useState(null);
    const [orderCardType, setOrderCardType] = useState(1);
    const [ordersList, setOrdersList] = useState([]);

    useEffect(() => {
        if (isFocused) {
            _getOrdersList();
        }
    }, [isFocused, selectedTab, familyId, orderType, orderStatus]);

    const _toggleFilter = (status) => {
        setShowOrdersFilter(status);
    }

    const _goBack = () => {
        navigation.goBack();
    }

    // holding filter ID
    const _handleChangeFilter = async (selected_family, selected_order_type, selected_order_status) => {
        await Store.dispatch({ type: 'UPDATE_ORDERS_FILTER', payload: { family_id: selected_family[0], order_type: selected_order_type[0], order_status: selected_order_status[0] } });
        setFamilyId(selected_family[0]);
        setOrderType(selected_order_type[0]);
        setOrderStatus(selected_order_status[0]);
        setShowOrdersFilter(false);
    }

    // API - get orders list
    const _getOrdersList = async () => {

        let family_list = Store.getState().Reducer.FAMILY_MEMBERS_LIST;
        if (family_list?.length != 0) setFamilyMembersList(family_list);

        // kill api and relead if params available
        let filters = await Store.getState().Reducer.ORDERS_FILTER;
        if (filters?.family_id != familyId || filters?.order_type != orderType || filters?.order_status != orderStatus) {
            setFamilyId(filters?.family_id);
            setOrderType(filters?.order_type);
            setOrderStatus(filters?.order_status);
            return;
        }

        let api = 'order/list';
        let is_get = false;
        let params = {
            type: orderType,
            investment_type: selectedTab,
            payment_status: orderStatus,
            family_detail_id: familyId
        }

        try {
            setPageLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setOrdersList(response.data.orders);
            } else {
                setOrdersList([]);
            }
            setPageLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        <SafeAreaView edges={CONSTANTS.edges}
            style={[Styles.container]}>

            {/* status bar */}
            <Statusbar />

            <View style={[Styles.flexOne]}>

                {/* header */}
                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.padding16]}>
                    <View style={[Styles.rowCenter]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.marginRight8]}
                            onPress={() => _goBack()}>
                            <Icon name={'chevron-down'}
                                size={CONSTANTS.Width16}
                                color={COLORS.ORNGOON_GREEN}
                                style={[Styles.transForm90]} />
                        </TouchableOpacity>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorOrngoonGreen]}>
                            Orders
                        </Text>
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.rowCenter, Styles.paddingVertical4, Styles.paddingHorizontal6, Styles.borderWidth2, Styles.borderRadius15, { borderColor: '#E9E9EB' }]}
                        onPress={() => _toggleFilter(true)}>
                        <Icon name={'sort'}
                            size={CONSTANTS.Width16}
                            color={'#44475B'}
                            style={[Styles.marginRight4]} />

                        <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight18, { color: '#44475B' }]}>
                            Filter by: {familyMembersList.filter((item) => item.id == familyId)[0]?.name}
                        </Text>

                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width16}
                            color={'#44475B'} />
                    </TouchableOpacity>
                </View>

                <View style={[Styles.rowCenter]}>
                    {
                        TABS.map((item, index) => {

                            let is_selected = item.id == selectedTab;
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.flexOne]}
                                    key={index}
                                    disabled={pageLoading}
                                    onPress={() => setSelectedTab(item.id)}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.textAlignCenter, (is_selected == true) ? [Styles.colorBlue, Styles.poppinsSemiBold] : [Styles.colorDarkishGrey, Styles.poppinsMedium]]}>
                                        {item.label}
                                    </Text>

                                    <View style={[Styles.height2, (is_selected) && [Styles.backgroundColorBlue]]} />
                                </TouchableOpacity>
                            )
                        })
                    }
                </View>

                {
                    (pageLoading == true) ? (
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            {/* <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} /> */}
                            <IFSHIndicator />
                        </View>
                    ) : (
                        <FlatList data={ordersList}
                            bounces={false}
                            overScrollMode={'never'}
                            initialNumToRender={5}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            contentContainerStyle={[Styles.paddingBottom32]}
                            renderItem={({ item, index }) => {
                                if (orderCardType == 1) {
                                    return (
                                        <OrderCardV2 data={item} />
                                    )
                                } else {
                                    return (
                                        <OrderCard data={item}
                                            icon={true} />
                                    )
                                }
                            }}
                            ListHeaderComponent={() => {
                                return (
                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop12, Styles.marginBottom12, Styles.paddingHorizontal16]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, Styles.colorOrngoonGreen]}>
                                            All orders
                                        </Text>

                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => setOrderCardType(orderCardType == 1 ? 2 : 1)}>
                                            <Icon name={orderCardType == 1 ? 'grids' : 'row-vertical'}
                                                size={CONSTANTS.Width16}
                                                color={COLORS.BLACK} />
                                        </TouchableOpacity>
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
                    )
                }
            </View>

            {
                (showOrdersFilter) && (
                    <OrderFilterModalV2 show={showOrdersFilter}
                        familyList={familyMembersList}
                        familyId={[familyId]}
                        orderType={[orderType]}
                        orderStatus={[orderStatus]}
                        onClose={() => _toggleFilter(false)}
                        onChangeFilter={_handleChangeFilter} />
                )
            }
        </SafeAreaView>
    )
}