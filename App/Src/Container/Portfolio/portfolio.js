
/* 
    File: portfolio.js
    Description: portfolio file
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useState } from "react";
import { View, Text, SafeAreaView, ScrollView, FlatList, TouchableOpacity } from "react-native";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { Header, SectionTitle } from "../../Components/FormElement";
import { InvestmentSummaryCard } from "../../Components/Cards";
import PortfolioCard from "../../Components/Cards/portfolio";
import { HoldingsFilterModal } from "../../Components/Modal";

HOLDINGS = [
    {
        id: 1,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: '25,000',
        invested: '16,000',
        returns: '53.02 +0.9%',
        xirr: '7.98%'
    },
    {
        id: 2,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: '55,000',
        invested: '16,000',
        returns: '53.02 +0.9%',
        xirr: '7.98%'
    },
    {
        id: 3,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        current: '25,000',
        invested: '36,000',
        returns: '53.02 +0.9%',
        xirr: '7.98%'
    },
    {
        id: 4,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: '35,000',
        invested: '36,000',
        returns: '53.02 +0.9%',
        xirr: '7.98%'
    },

];


export default function Portfolio(props) {

    const [holdingsModalVisible, setHoldingsModalVisible] = useState(false);
    const [holdingsId, setHoldingsId] = useState(null);
    const [typeId, setTypeId] = useState(null);

    const _handleHoldingModal = (status) => {
        setHoldingsModalVisible(status);
    }

    const _closeModal = (status, id) => {
        setHoldingsModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = async (id) => {
        setTypeId(id);
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <Header title={'Portfolio'} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                showsVerticalScrollIndicator={false}>

                <SectionTitle title={'Your investments'} />

                {/* investment summary card */}
                <View style={[Styles.paddingHorizontal16]}>
                    <InvestmentSummaryCard />
                </View>

                <View style={[Styles.paddingTop24, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                    <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.lineHeight24, Styles.colorBlack]}>
                        My holdings
                    </Text>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.row, Styles.borderRadius16, Styles.backgroundColorLightViolet, Styles.paddingHorizontal10]}
                        onPress={() => _handleHoldingModal(true)}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlue]}>
                            {/* All */}
                            {typeId == null ? 'All' : typeId == 1 ? 'Fund' : 'Goal'}
                        </Text>
                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            color={COLORS.BLACK} />
                    </TouchableOpacity>

                </View>

                {/* portfolio card */}
                <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                    <FlatList data={HOLDINGS}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.flexOne, Styles.paddingBottom16]}>
                                    <PortfolioCard portfolio={item} />
                                </View>
                            )
                        }}
                    />
                </View>
            </ScrollView>

            {
                holdingsModalVisible == true &&
                <HoldingsFilterModal show={holdingsModalVisible}
                    onClose={() => _closeModal(false)}
                    selectedId={typeId}
                    onChangeFilter={_handleChangeFilter} />
            }
        </SafeAreaView>
    )
}