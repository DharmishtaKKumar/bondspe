

/* File : order-listing.js
 * Description : order listing file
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
import { FundOrderCard, OrderCard } from "../../Components/Cards";
import { OrderFilterModal } from "../../Components/Modal";

TAB = [
    {
        id: 0,
        label: 'Life goals'
    },
    {
        id: 1,
        label: 'Individual funds'
    },
];

LIFE_GOAL = [
    {
        id: 0,
        image: require("../../../Assets/images/life_goal.png"),
        title: 'Life goal: Home',
        date: '6 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '27,000',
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
        amount: '27,000',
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
        amount: '27,000',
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
        amount: '27,000',
        type: 'Lumpsum',
        payment: 'Successful',
        order: 'Successful',
    },
]

INDIVIDUAL_FUND = [
    {
        id: 0,
        image: require("../../../Assets/images/birla.png"),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        date: '6 Oct 2023',
        ind: 'IND-PN-3254',
        amount: '27,000',
        type: 'Lumpsum',
        nav:'667.89',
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
        nav:'123.34',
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
        nav:'23.45',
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
        nav:'679.89',
        payment: 'Pending',
        order: 'Pending',
    },
]

export default function OrdersListing(props) {

    // useState variable
    const [selectedTab, setSelectedTab] = useState(0);
    const [filterModalVisible, setFilterModalVisible] = useState(false);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTab(id);
    }

    // handling filter visibility
    const _closeFilterModal = (status) => {
        setFilterModalVisible(status);
    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}>
            {/* navigation bar */}
            <View style={[Styles.paddingBottom20]}>
                <CustomHeader type={1}
                    label={"Orders"} />
            </View>

            {/* tab bar */}
            <CustomTab data={TAB}
                selectedTab={selectedTab}
                type={1 && 2}
                onPress={_handleSelectTab} />

            <View style={[Styles.paddingTop32, Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween]}>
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

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}>

                <View style={[Styles.paddingTop16, Styles.paddingBottom80]}>
                    {
                        selectedTab == 0 ?
                            <View>
                                <FlatList data={LIFE_GOAL}
                                    bounces={false}
                                    showsHorizontalScrollIndicator={false}
                                    showsVerticalScrollIndicator={false}
                                    overScrollMode="never"
                                    keyExtractor={(item, i) => `key-${i}`}
                                    renderItem={({ item }) => {
                                        return (
                                            <View style={[Styles.flexOne]}>
                                                <OrderCard data={item}
                                                    icon={true} />
                                            </View>
                                        )
                                    }} />
                            </View>
                            :
                            <View>
                                <FlatList data={INDIVIDUAL_FUND}
                                    bounces={false}
                                    showsHorizontalScrollIndicator={false}
                                    showsVerticalScrollIndicator={false}
                                    overScrollMode="never"
                                    keyExtractor={(item, i) => `key-${i}`}
                                    renderItem={({ item }) => {
                                        return (
                                            <View style={[Styles.flexOne]}>
                                                <FundOrderCard data={item} />
                                            </View>
                                        )
                                    }} />
                            </View>
                    }
                </View>
            </ScrollView>

            {/* modal */}
            {
                filterModalVisible == true &&
                <OrderFilterModal
                    show={filterModalVisible}
                    onClose={() => _closeFilterModal(false)}
                />
            }
        </SafeAreaView>
    )
}