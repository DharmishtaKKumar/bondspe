
/* File : order-detail.js
 * Description : order detail file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, SafeAreaView, TouchableOpacity, FlatList, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../../Navigator/Tab";
import { OrderCard } from "../../Components/Cards";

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

    const [orderDetail, setOrderDetail] = useState(props.route.params.data);

    useEffect(() => {
        setOrderDetail(props.route.params.data);
    }, [props.route.params.data]);

    // INLINE COMPONENET for the fund card details
    const Details = (props) => {
        return (
            <View style={props.type == 1 ? [Styles.row] : [Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular]}>
                    {props.title}
                </Text>
                {
                    props.type == 2 ?
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorTomatoRed, Styles.poppinsMedium]}>
                            {props.status}
                        </Text>
                        :
                        <View style={[Styles.row]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.InterMedium, Styles.colorBlack]}>
                                {props.symbol}
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, props.value == 'Successful' ? [Styles.colorGreen] : [Styles.colorBlack], Styles.poppinsSemiBold]}>
                                {props.value}
                            </Text>
                        </View>
                }
            </View>
        )
    }

    // INLINE COMPONENT for showing fund card
    const Funds = ({ data }) => {
        return (
            <View style={[Styles.marginTop16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                <View style={[Styles.paddingTop16, Styles.row, Styles.paddingHorizontal16]}>
                    <Image source={data.image}
                        style={[Styles.heightWidth44]} />
                    <View style={[Styles.width244, Styles.paddingLeft8]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            {data.title}
                        </Text>
                    </View>
                </View>
                <View style={[Styles.paddingTop16, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.row]}>
                    <Details title={'Amount'} />
                    <Details
                        symbol={`₹`}
                        value={data.amount}
                        type={1} />
                </View>

                {/* line */}
                < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey]} />

                <View style={[Styles.paddingTop16, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                    <View style={[Styles.width84]}>
                        <Details
                            title={'Units'}
                            value={data.units} />
                    </View>
                    <View style={[Styles.width70]}>
                        <Details
                            title={'NAV'}
                            symbol={`₹`}
                            value={data.nav} />
                    </View>
                    <View style={[Styles.width100]}>
                        <Details
                            title={'Transaction ID'}
                            value={data.transaction} />
                    </View>
                </View>

                <View style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                    <Details
                        title={'Allocated date'}
                        value={data.allocated} />
                    <Details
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