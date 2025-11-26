/* 
    File: portfolio-analysis.js
    Description: portfolio analysis page
    Author URI : https://evoqins.com
    Integration: @react-navigation/native, react-native-collapsible
    Version: V1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, TouchableOpacity, StatusBar, ActivityIndicator, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useIsFocused } from '@react-navigation/native';
import { SafeAreaView } from "react-native-safe-area-context";
import Accordion from 'react-native-collapsible/Accordion';
import { Chart, VerticalAxis, HorizontalAxis, Line } from 'react-native-responsive-linechart'

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { HoldingsCard } from "../../Components/Cards";
import { _formatToRupees } from "../../../Helper";

const DATA = [
    {
        name: 'Equity',
        distribution: 35,
        color: '#1C359F'
    },
    {
        name: 'Debt',
        distribution: 35,
        color: '#4A6FF3'
    },
    {
        name: 'Gold',
        distribution: 20,
        color: '#F4C542'
    },
    {
        name: 'Silver',
        distribution: 10,
        color: '#C0C5D2'
    },
];

const ASSET_ALLOCATION = [
    {
        name: 'Financial',
        color: '#2E8B57',
        allocation: 32
    },
    {
        name: 'Industrials',
        color: '#8A2BE2',
        allocation: 40
    },
    {
        name: 'Energy',
        color: '#FF7F50',
        allocation: 10
    },
    {
        name: 'Other sectors',
        color: '#708090',
        allocation: 20
    },
];

const HOLDINGS = [
    {
        image: require('../../../Assets/images/birla.png'),
        name: 'ICICI Prudential Nifty 50 Index Direct Plan Growth t Growth',
        invested_amount: 2400,
        current_amount: 2418,
        type: 'FUND',
        investment_type: 'SIP',
        is_external: false
    },
    {
        image: require('../../../Assets/images/birla.png'),
        name: 'ICICI Prudential Nifty 50 Index Direct Plan Growth t Growth',
        invested_amount: 2400,
        current_amount: 2418,
        type: 'FUND',
        investment_type: 'SIP',
        is_external: false
    },
];

const data1 = [
    { x: 0, y: 0 },
    { x: 25, y: 23 },
    { x: 40, y: 27 },
    { x: 75, y: 50 },
    { x: 100, y: 79 }
]

export default function PortfolioAnalysis(props) {

    //navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [pageLoading, setPageLoading] = useState(true);
    const [activeSection, setActiveSection] = useState([]);
    const [selectedTenure, setSelectedTenure] = useState('All');

    useEffect(() => {
        setTimeout(() => {
            setPageLoading(false);
        }, 400);
    }, []);

    // handling faq accordian
    const _handleDistribution = (index, is_active) => {
        if (is_active) {
            setActiveSection(activeSection.filter((item) => item != index));
        } else {
            setActiveSection(activeSection.concat(index));
        }
    }

    const handleTenure = (tenure) => {
        setSelectedTenure(tenure);
    }

    // Inline component - faq header
    function _renderHeader(section, index, isActive) {
        return (
            <View style={[Styles.paddingVertical12, (!isActive) && [Styles.borderBottomWidth1, { borderBottomColor: '#EBEBEB' }]]}>
                <TouchableOpacity style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleDistribution(index, isActive)}>
                    <View style={[Styles.rowCenter]}>
                        <View style={[Styles.heightWidth16, Styles.borderRadius4, Styles.marginRight8, { backgroundColor: section.color }]} />
                        <Text style={[Styles.interRegular, Styles.fontSize14, Styles.lineHeight24, Styles.width281, { color: '#000000' }]}>
                            {section.name}
                        </Text>
                    </View>

                    <Icon name={'chevron-down'}
                        size={CONSTANTS.Width16}
                        style={isActive ? Styles.transForm180 : []}
                        color={'#151515'} />
                </TouchableOpacity>
            </View>
        );
    };

    // Inline component - faq content
    const _renderContent = (section, index, isActive) => {
        return (
            <View style={[Styles.paddingTop2, (isActive) ? [Styles.borderBottomWidth1, { borderBottomColor: '#EBEBEB' }, Styles.paddingBottom8] : [Styles.marginBottom16]]}>

                <TouchableOpacity style={[Styles.rowCenter, Styles.justifyFlexEnd, Styles.marginBottom8]}
                    activeOpacity={CONSTANTS.activeOpacity}>
                    <Icon name={'chevron-down'}
                        size={CONSTANTS.Width12}
                        color={COLORS.BLUE}
                        style={[Styles.transForm90]} />
                    <Icon name={'chevron-down'}
                        size={CONSTANTS.Width12}
                        color={COLORS.BLUE}
                        style={[Styles.transForm270]} />

                    <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interMedium, Styles.colorBlue, Styles.marginLeft4]}>
                        Current(invested)
                    </Text>
                </TouchableOpacity>

                <FlatList data={HOLDINGS}
                    bounces={false}
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={({ item, index }) => {
                        return (
                            <HoldingsCard data={item}
                                cardStyle={[index != HOLDINGS.length - 1 ? [Styles.marginBottom16] : [Styles.marginBottom8]]} />
                        )
                    }} />
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <CustomHeader type={1}
                label={"Portfolio Analysis"} />

            {
                (pageLoading) ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                ) : (
                    <View style={[Styles.flexOne]}>
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            showsVerticalScrollIndicator={false}>
                            <View style={[Styles.paddingHorizontal16]}>

                                <View style={[Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginBottom16]}>
                                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom8, Styles.rowCenter, Styles.spaceBetween]}>
                                        <View>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                Portfolio value
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, { color: '#1D1B20' }]}>
                                                ₹{_formatToRupees(103336)}
                                            </Text>
                                        </View>

                                        <View>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                Invested value
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.textAlignRight, { color: '#1D1B20' }]}>
                                                ₹{_formatToRupees(102800)}
                                            </Text>
                                        </View>
                                    </View>

                                    <Chart style={{ height: CONSTANTS.Width210, width: '100%' }}
                                        xDomain={{ min: 0, max: 100 }}
                                        yDomain={{ min: 0, max: 100 }}>
                                        <Line data={data1} smoothing={'cubic-spline'} theme={{ stroke: { color: COLORS.BLUE, width: CONSTANTS.Width2 } }} />
                                    </Chart>

                                    <View style={[Styles.rowCenter, Styles.marginTop8, Styles.marginHorizontal32, Styles.spaceBetween, Styles.borderRadius16, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingVertical8]}>
                                        {
                                            ['1M', '6M', '1Y', 'All'].map((item, index) => {

                                                let is_selected = item == selectedTenure;
                                                return (
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => handleTenure(item)}
                                                        style={[Styles.paddingVertical4, Styles.paddingHorizontal6, is_selected && [Styles.borderRadius8, Styles.backgroundColorLightViolet]]}>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorOrngoonGreen, is_selected && [Styles.poppinsSemiBold, Styles.colorBlue]]}>
                                                            {item}
                                                        </Text>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                    </View>
                                </View>

                                <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }]}>
                                    Category distribution
                                </Text>

                                <View style={[Styles.rowCenter, Styles.height16, Styles.borderRadius4, Styles.width328, Styles.marginBottom8, Styles.marginTop10]}>
                                    {
                                        DATA.map((item, index) => <View key={index} style={[Styles.height16, index == 0 && [Styles.borderTopLeftRadius4, Styles.borderBottomLeftRadius4], index == DATA.length - 1 && [Styles.borderTopRightRadius4, Styles.borderBottomRightRadiu4], { width: CONSTANTS.Width328 * (item.distribution / 100), backgroundColor: item.color }]} />)
                                    }
                                </View>

                                <Accordion activeSections={activeSection}
                                    touchableComponent={View}
                                    sections={DATA}
                                    containerStyle={[Styles.marginBottom16]}
                                    renderHeader={_renderHeader}
                                    renderContent={_renderContent} />

                                <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }]}>
                                    Asset allocation
                                </Text>

                                <View style={[Styles.rowCenter, Styles.height16, Styles.borderRadius4, Styles.width328, Styles.marginBottom8, Styles.marginTop10]}>
                                    {
                                        ASSET_ALLOCATION.map((item, index) => <View key={index} style={[Styles.height16, index == 0 && [Styles.borderTopLeftRadius4, Styles.borderBottomLeftRadius4], index == DATA.length - 1 && [Styles.borderTopRightRadius4, Styles.borderBottomRightRadiu4], { width: CONSTANTS.Width328 * (item.allocation / 100), backgroundColor: item.color }]} />)
                                    }
                                </View>

                                {
                                    ASSET_ALLOCATION.map((item, index) => {
                                        return (
                                            <View key={index}
                                                style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical8, Styles.marginBottom8, Styles.borderBottomWidth1, { borderBottomColor: '#EBEBEB' }]}>
                                                <View style={[Styles.rowCenter]}>
                                                    <View style={[Styles.heightWidth16, Styles.borderRadius4, Styles.marginRight8, { backgroundColor: item.color }]} />
                                                    <Text style={[Styles.interRegular, Styles.fontSize14, Styles.lineHeight24, { color: '#000000' }]}>
                                                        {item.name}
                                                    </Text>
                                                </View>

                                                <Text style={[Styles.interRegular, Styles.fontSize14, Styles.lineHeight24, { color: '#000000' }]}>
                                                    {item.allocation}
                                                </Text>
                                            </View>
                                        )
                                    })
                                }
                            </View>
                        </ScrollView>
                    </View>
                )
            }
        </SafeAreaView>
    )
}