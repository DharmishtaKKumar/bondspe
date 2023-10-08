
/* File : order-detail.js
 * Description : order detail file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Image, SafeAreaView, FlatList, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";


//manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { OrderCard } from "../../Components/Cards";

// fund data
const FUND = [
    {
        id: 0,
        image: require("../../../Assets/images/birla.png"),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        units: '23.22',
        nav: '123.04',
        amount: '27,000',
        transaction: '2345323',
        allocated: '08 Jan 23',
        order: 'Successful',
    },
    {
        id: 1,
        image: require("../../../Assets/images/birla.png"),
        title: 'Navi Flexi Cap Fund Direct Growth',
        units: '23.22',
        nav: '123.04',
        amount: '16,000',
        transaction: '2345323',
        allocated: '08 Jan 23',
        order: 'Failed',
    },
]

export default function OrderDetail(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [orderDetail, setOrderDetail] = useState(props.route.params.data);

    useEffect(() => {
        setOrderDetail(props.route.params.data);
    }, [props.route.params.data]);


    // handle fund card navigation
    function _handleNavigation() {
        navigation.navigate('fundDetail');
    }

    // INLINE COMPONENET for the fund card details
    const Details = (props) => {
        return (
            <View style={(props.type) == 1 ? [Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingBottom16] : [Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorBlack]}>
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight22, props.value == 'Successful' ? [Styles.colorGreen] : [Styles.colorBlack]]}>
                        {props.value}
                    </Text>
                </View>
            </View >
        )
    }

    // INLINE COMPONENT for showing fund card
    const Funds = ({ data }) => {
        return (
            <View style={[Styles.marginTop16, Styles.paddingVertical16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16]}>
                    <Image source={data.image}
                        style={[Styles.heightWidth44]} />

                    <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            {data.title}
                        </Text>
                    </View>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleNavigation}>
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
                            symbol={`₹`}
                            value={data.nav} />
                    </View>
                    <View style={[Styles.width100]}>
                        <Details type={2}
                            title={'Transaction ID'}
                            value={data.transaction} />
                    </View>
                </View>

                <View style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                    <Details type={2}
                        title={'Allocated date'}
                        value={data.allocated} />

                    <Details type={2}
                        title={'Order status'}
                        value={data.order} />
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne]}>
            <View style={[Styles.backgroundColorWhite]}>

                {/* order detail title */}
                <CustomHeader
                    type={1}
                    label={"Order details"} />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}>

                    {/* order detail card */}
                    <View style={[Styles.paddingTop16]}>
                        <OrderCard data={orderDetail} />
                    </View>

                    {/* invest card */}
                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom162]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                            Funds(2)
                        </Text>

                        <FlatList data={FUND}
                            bounces={false}
                            showsHorizontalScrollIndicator={false}
                            showsVerticalScrollIndicator={false}
                            overScrollMode="never"
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item, index }) => {
                                return (
                                    <Funds data={item} />
                                )
                            }} />

                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}