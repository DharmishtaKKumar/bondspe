

/* File : order-listing.js
 * Description : order listing file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, FlatList, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { OrderCard } from "../../Components/Cards";
import { OrderFilterModal } from "../../Components/Modal";
import { Statusbar } from "../../Components/Banner";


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
    const [selectedTab, setSelectedTab] = useState(0);
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [selectedFilterId, setSelectedFilterId] = useState([null]);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTab(id);
    }

    // handling filter visibility
    const _closeFilterModal = (status) => {
        setFilterModalVisible(status);
    }

    const _handleChangeFilter = (id) => {
        setSelectedFilterId(id);
    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}>

            {/* status bar */}
            <Statusbar />

            {/* navigation bar */}
            <CustomHeader type={1}
                label={"Orders"} />

            {/* tab bar */}
            <View style={[Styles.flexGrowOne]}>
                <CustomTab data={TAB}
                    spaceAround={true}
                    type={2}
                    selectedTab={selectedTab}
                    onPress={_handleSelectTab} />
            </View>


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

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}>

                <View style={[Styles.paddingTop16, Styles.paddingBottom32]}>

                    <View>
                        <FlatList data={(selectedTab == 0) ? LIFE_GOAL : INDIVIDUAL_FUND}
                            bounces={false}
                            showsHorizontalScrollIndicator={false}
                            showsVerticalScrollIndicator={false}
                            overScrollMode="never"
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item }) => {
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
                            }} />
                    </View>

                </View>
            </ScrollView>

            {/* order filter modal*/}
            {
                (filterModalVisible) == true &&
                <OrderFilterModal
                    show={filterModalVisible}
                    onClose={() => _closeFilterModal(false)}
                    selectedId={selectedFilterId}
                    onChangeFilter={_handleChangeFilter}
                />
            }
        </SafeAreaView>
    )
}