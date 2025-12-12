/* File : order-detail.js
 * Description : order detail file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native
 * Version : v1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Image, FlatList, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

//manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { OrderCard, SwitchOrderDetail } from "../../Components/Cards";

export default function OrderDetail(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [orderDetail, setOrderDetail] = useState(props.route?.params?.data ? props.route.params?.data : null);
    const [fundData, setFundData] = useState(null);
    const [pageLoading, setPageLoadingStatus] = useState(true);

    // initial set order detail
    useEffect(() => {
        setOrderDetail(props.route.params.data);
    }, [props.route.params.data]);

    // initial get order detail
    useEffect(() => {
        setPageLoadingStatus(true);
        _getOrderDetail();
    }, [])

    // handle fund card navigation
    function _handleNavigation(mf_id) {
        navigation.navigate('fundDetail', {
            fundId: mf_id,
            status: false
        });
    }

    // API : get order-List
    async function _getOrderDetail() {

        let is_get = false;
        let api = 'order/detail';
        let params = {
            order_id: orderDetail.order_id,     // 'is_goal'={true}  => Goal level  || 'is_goal'={false} => Fund level,     orderDetail.order_id
        };

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                let data = response.data;
                let order_summary = data.summary;
                let fund_list = data.funds;


                if (Object.keys(order_summary).length != 0) {
                    setOrderDetail(order_summary);
                };

                if (Object.keys(fund_list).length != 0) {
                    setFundData(fund_list);
                };

                setPageLoadingStatus(false);
            } else if (response.status_code == 400) {
                // Toast.show({ type: 'failure', text1: response.message });
                setPageLoadingStatus(false);
            }
        } catch (error) {
            // console.log('api error || order/detail');
            setPageLoadingStatus(false);
        }
    };

    // INLINE COMPONENT for the fund card details
    const Details = (props) => {
        return (
            <View style={(props.type) == 1 ? [Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingBottom16] : [Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, (props.title == 'NAV') ? [Styles.interRegular] : [Styles.poppinsRegular]]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorBlack]}>
                            {props.symbol}
                        </Text>
                    }

                    {
                        (props.status) ?
                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                {
                                    props.status == 'Failed' ?
                                        <Icon name={'close-circle'}
                                            color={COLORS.TOMATO_RED}
                                            size={CONSTANTS.Width16}
                                            style={[Styles.paddingRight4]} />
                                        :
                                        (props.status == 'Successful') ?
                                            <>
                                                <Icon name={'valid-check'}
                                                    color={COLORS.DARK_GREEN}
                                                    size={CONSTANTS.Width16}
                                                    style={[Styles.paddingRight4]} />
                                            </>
                                            :
                                            <Icon name={'clock'}
                                                color={COLORS.ORANGE_YELLOW}
                                                size={CONSTANTS.Width16}
                                                style={[Styles.paddingRight4]} />
                                }

                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.paddingTop2, Styles.lineHeight22, props.value == 'Failed' ? [Styles.colorTomatoRed] : ((props.value == 'Processing') || (props.value == 'Partially Success') || (orderDetail.order_status == 'Pending')) ? [Styles.colorOrangeYellow] : [Styles.colorGreen]]}>
                                    {props.value}
                                </Text>
                            </View>
                            :
                            <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.colorBlack, (props.title == 'Amount' || props.title == 'NAV') ? Styles.interSemiBold : Styles.poppinsSemiBold]}>
                                {props.value}
                            </Text>
                    }
                </View>
            </View >
        )
    }

    // INLINE COMPONENT for showing fund card
    const Funds = ({ data }) => {
        return (
            <View style={[Styles.marginTop16, Styles.paddingVertical16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16]}>
                    <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                        <Image source={{ uri: data.icon }}
                            style={[Styles.heightWidth30]}
                            resizeMode={'contain'} />
                    </View>

                    <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            {data.fund_name}
                        </Text>
                    </View>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        hitSlop={CONSTANTS.normalHitSlop}
                        onPress={() => _handleNavigation(data.mf_id)}>
                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, Styles.transForm270, Styles.marginLeft16]} />
                    </TouchableOpacity>
                </View>

                {/* amount */}
                <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                    <Details
                        title={'Amount'}
                        symbol={`₹`}
                        value={data.amount}
                        type={1} />
                </View>

                {/* line */}
                < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey]} />

                <View style={[Styles.paddingTop16, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                    <View style={[Styles.width84]}>
                        <Details type={2}
                            title={'Units'}
                            value={data.units} />
                    </View>
                    <View style={[Styles.width70]}>
                        <Details type={2}
                            title={'NAV'}
                            value={data.nav_value_text} />
                    </View>
                    <View style={[Styles.width100]}>
                        <Details type={2}
                            title={'Transaction ID'}
                            value={data.transaction_id} />
                    </View>
                </View>

                <View style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                    <Details type={2}
                        title={'Allocated date'}
                        value={data.portfolio_updated} />

                    <Details type={2}
                        title={'Order status'}
                        status={data.order_status}
                        value={data.order_status} />
                </View>
            </View>
        )
    }

    // Inline component - status timeline
    const StatusTimeline = (s_props) => {
        return (
            <View style={[Styles.padding16, { borderTopWidth: CONSTANTS.Width1, borderTopColor: '#E4E9F1' }]}>
                <Text style={[Styles.interRegular, Styles.fontSize16, Styles.lineHeight24, { color: '#151515'}]}>
                    {s_props.title}
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView edges={CONSTANTS.edges}
            style={[Styles.container]}>

            {/* order detail title */}
            <CustomHeader
                type={1}
                label={"Order details"} />
            {
                (pageLoading) ?
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                    :
                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}>

                        {/* order detail card */}
                        <View style={[Styles.paddingTop16]}>
                            {
                                (props.route.params.is_switch_fund == true) ?
                                    <SwitchOrderDetail data={fundData} />
                                    :
                                    <OrderCard data={orderDetail}
                                        isDetail={true} />
                            }
                        </View>

                        {/* invest card */}

                        {
                            (orderDetail?.is_goal == true || orderDetail?.basket_order == true) ? (
                                <View>
                                    <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {
                                            fundData.length > 1 ?
                                                `Funds details`
                                                :
                                                `Fund details`
                                        }
                                    </Text>
                                </View>
                            ) : (
                                <View>
                                    <StatusTimeline title={'Transaction Status'} />
                                </View>
                            )
                        }
                        {
                            // <View style={[Styles.paddingHorizontal16, { borderTopWidth: CONSTANTS.Width1, borderTopColor: '#E4E9F1'}]}>
                            //     <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                            //         {
                            //             fundData.length > 1 ?
                            //                 `Funds (${fundData.length})`
                            //                 :
                            //                 `Fund(${fundData.length})`
                            //         }
                            //     </Text>

                            //     <FlatList data={fundData}
                            //         bounces={false}
                            //         showsHorizontalScrollIndicator={false}
                            //         showsVerticalScrollIndicator={false}
                            //         overScrollMode="never"
                            //         keyExtractor={(item, i) => `key-${i}`}
                            //         renderItem={({ item, index }) => {
                            //             return (
                            //                 <Funds data={item} />
                            //             )
                            //         }} />
                            // </View>
                        }
                    </ScrollView>
            }
        </SafeAreaView>
    )
}