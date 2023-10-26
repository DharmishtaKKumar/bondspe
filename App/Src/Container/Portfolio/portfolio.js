
/* 
    File: portfolio.js
    Description: portfolio file
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useState } from "react";
import { View, Text, SafeAreaView, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from '@react-navigation/native';

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { Header, SectionTitle } from "../../Components/FormElement";
import { ExternalFundCard, InvestmentSummaryCard } from "../../Components/Cards";
import PortfolioCard from "../../Components/Cards/portfolio";
import { HoldingsFilterModal, PortfolioModal } from "../../Components/Modal";
import COLOUR from "../../../Theme/colors";
import { TabHeader } from "../../Components/Header";
import { EmptyScreen } from "../../Components/EmptyScreen";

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

const PORTFOLIO_FILTER = [
    {
        id: null,
        name: 'Your Investment'
    },
    {
        id: 1,
        name: 'External Investment'
    },
];


const TYPES = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Fund'
    },
    {
        id: 2,
        name: 'Goal'
    },
];


export default function Portfolio(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [holdingsModalVisible, setHoldingsModalVisible] = useState(false);
    const [portfolioModalVisible, setPortfolioModalVisible] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [activeName, setActiveName] = useState(PORTFOLIO_FILTER[0].name);
    const [typeId, setTypeId] = useState(null);


    const _handleHoldingModal = (status) => {
        setHoldingsModalVisible(status);
    }

    const _handlePortfolio = (status) => {
        console.log('')
        setPortfolioModalVisible(status);
    }


    const _closeModal = (status, id) => {
        setHoldingsModalVisible(status);
    }

    const _portfolioClose = () => {
        setPortfolioModalVisible(false);
    }

    // holding filter ID
    const _handleChangeFilter = async (id) => {
        setTypeId(id);
    }


    const _handleOrder = () => {
        navigation.navigate('orders')
    }

    // handle redeem
    function _handleRedeem() {
        navigation.navigate('fundRedeem');

    }

    const _handleSelection = (item) => {
        console.log('_handleSelection', item)
        setActiveName(item.name);
        setSelectedId(item.id);
        setPortfolioModalVisible(false);

    }


    const ProcessingCard = () => {
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.margin16, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}
                onPress={() => _handleOrder()}>
                <View style={[Styles.row, Styles.spaceBetween]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.center, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.backgroundColorOrangeYellowLight]}>
                        <Icon name={'clock'}
                            size={CONSTANTS.Width16}
                            color={COLORS.ORANGE_YELLOW}
                            style={[Styles.paddingRight8]} />
                        <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorOrangeYellow]}>
                            Processing amount
                        </Text>
                    </View>
                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width28}
                        color={COLORS.BLACK}
                        style={[Styles.transForm270]} />

                </View>
                <View style={[Styles.paddingTop8, Styles.paddingLeft2]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight22, Styles.interMedium, Styles.colorBlue]}>
                        ₹{''} <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlue]}>
                            32,000 <Text style={[Styles.fontSize10, Styles.lineHeight21, Styles.ItalicRegular, Styles.colorLiteLightGrey]}>
                                (Will get invested in T+3 days)
                            </Text>
                        </Text>
                    </Text>

                </View>
            </TouchableOpacity >
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* <Header title={'Portfolio'} /> */}
            <TabHeader type={2}     //? Header tab updated with 'drawer-screen' and 'notification' buttons
                title={'Portfolio'} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                showsVerticalScrollIndicator={false}>

                {/* <SectionTitle title={'Your investments'} /> */}

                <View>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handlePortfolio(true)}>
                        <SectionTitle title={activeName} />
                    </TouchableOpacity>
                </View>


                {/* investment summary card */}
                <View style={[Styles.paddingHorizontal16]}>
                    <InvestmentSummaryCard />
                </View>

                <View>
                    <ProcessingCard />
                </View>

                {
                 activeName === 'Your Investment' ?
                        <View>
                            <View style={[Styles.paddingTop24, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                                <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.lineHeight24, Styles.colorBlack]}>
                                    My holdings
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.borderRadius16, Styles.backgroundColorLightViolet, Styles.paddingHorizontal10]}
                                    onPress={() => _handleHoldingModal(true)}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlue]}>
                                        {/* All */}
                                        {typeId == null ? 'All' : typeId == 1 ? 'Fund' : typeId == 2 ? 'Goal' : 'All'}
                                    </Text>
                                    <Icon name={'child-arrow'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>

                            </View>

                        {/* portfolio card 
                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                            <FlatList data={HOLDINGS}
                                bounces={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.flexOne, Styles.paddingBottom16]}>
                                            <PortfolioCard portfolio={item}
                                                onPress={_handleRedeem} />
                                        </View>
                                    )
                                }}
                            />
                        </View>
                        */}
                            {/* portfolio card */}
                            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                                <FlatList data={HOLDINGS}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    // ListEmptyComponent={() => {
                                    //     return (
                                    //         <EmptyScreen 
                                    //         image={require("../../../Assets/images/pending.png")}
                                    //         title={'No portfolio !'}
                                    //         message={'Lorem Ipsum has been the industry's standard dummy text ever since the 1500s'} />
                                    //     )
                                    // }}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <View style={[Styles.flexOne, Styles.paddingBottom16]}>
                                                <PortfolioCard portfolio={item} />
                                            </View>
                                        )
                                    }}
                                />
                            </View>
                        </View>

                        :
                        <View style={[Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                External funds
                            </Text>
                            <ExternalFundCard />
                        </View>
                }






                {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.row, Styles.center, Styles.marginVertical32]}>
                    <Icon name={'import'}
                        size={CONSTANTS.Width20}
                        color={COLOUR.BLUE} />
                    <View style={[Styles.paddingLeft8]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsMedium, Styles.colorDarkerBlue]}>
                            Import external fund
                        </Text>
                        < View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                    </View>
                </TouchableOpacity> */}

            </ScrollView>

            {
                holdingsModalVisible == true &&
                <HoldingsFilterModal show={holdingsModalVisible}
                    onClose={() => _closeModal(false)}
                    types={TYPES}
                    onChangeFilter={_handleChangeFilter} />
            }

            {
                portfolioModalVisible == true &&
                <PortfolioModal show={portfolioModalVisible}
                    data={PORTFOLIO_FILTER}
                    selectedId={selectedId}
                    onClose={() => _portfolioClose()}
                    onSelect={_handleSelection}
                // onPress={}
                />
            }
        </SafeAreaView>
    )
}