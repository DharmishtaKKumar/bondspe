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
    { x: 5, y: 5 },
    { x: 10, y: 10 },
    { x: 15, y: 15 },
    { x: 20, y: 20 },
    { x: 25, y: 25 },
    { x: 30, y: 30 },
    { x: 35, y: 35 },
    { x: 40, y: 40 },
    { x: 45, y: 45 },
    { x: 50, y: 50 },
    { x: 55, y: 55 },
    { x: 60, y: 60 },
    { x: 65, y: 65 },
    { x: 70, y: 70 },
    { x: 75, y: 75 },
    { x: 80, y: 80 },
    { x: 85, y: 85 },
    { x: 90, y: 90 },
    { x: 95, y: 95 },
    { x: 100, y: 100 },
];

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

    //the touching point on the graph
    const CustomToolTip = (tooltip_props) => {
        console.log('tooltip_props |', tooltip_props);

        let x = tooltip_props?.position?.x ?? 0;
        let y = tooltip_props?.position?.y ?? 0;
        let nav = tooltip_props?.value?.y;

        return (
            <View>
                <View style={[Styles.position, {
                    top: CONSTANTS.Width4,
                    left: (x) > CONSTANTS.Width154 ? x - CONSTANTS.Width150 : x + 10
                }]}>
                    <Text style={[Styles.interMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#586274' }]}>
                        Return <Text style={[true ? [{ color: '#04B488' }] : [{ color: COLORS.TOAST_RED }]]}>+100</Text> | on 13 Oct 2025
                    </Text>
                </View>

                <View style={[{ width: CONSTANTS.Width1, height: CONSTANTS.Width210, backgroundColor: '#E3E9FF', left: x }, Styles.position]} />
                <Image source={require('../../../Assets/images/graph_point.png')}
                    style={[Styles.heightWidth16, Styles.position, { top: y - CONSTANTS.Width8, left: x - CONSTANTS.Width8 }]} />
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

                                    <Chart style={{ height: CONSTANTS.Width210, marginHorizontal: CONSTANTS.Width8 }}
                                        xDomain={{ min: 0, max: 100 }}
                                        yDomain={{ min: 0, max: 100 }}>

                                        <VerticalAxis theme={{ axis: { stroke: { color: '#E3E9FF', width: CONSTANTS.Width1 } } }} />
                                        <HorizontalAxis theme={{ axis: { stroke: { color: '#E3E9FF', width: CONSTANTS.Width1 } } }} />

                                        <Line data={data1}
                                            smoothing={'cubic-spline'}
                                            theme={{ stroke: { color: COLORS.BLUE, width: CONSTANTS.Width2 } }}
                                            tooltipComponent={<CustomToolTip />} />
                                    </Chart>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop2]}>
                                        <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight12, { color: '#000000' }]}>
                                            Jun,2024
                                        </Text>
                                        <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight12, { color: '#000000' }]}>
                                            Nov,2025
                                        </Text>
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.marginTop12, Styles.marginHorizontal32, Styles.spaceBetween, Styles.borderRadius16, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingVertical8]}>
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
                            </View>
                        </ScrollView>
                    </View>
                )
            }
        </SafeAreaView>
    )
}