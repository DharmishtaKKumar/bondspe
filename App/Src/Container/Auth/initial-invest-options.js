/*
    File: initial-invest-options.js
    Description: initial invest options screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { Chart, VerticalAxis, HorizontalAxis, Line, Area } from 'react-native-responsive-linechart';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";

const OPTIONS = [
    {
        id: 3,
        image: require('../../../Assets/images/equity.png'),
        name: 'Equity',
        description: 'Earn upto 15%',
        fund_chart_data: [{ x: -2, y: 15 }, { x: -1, y: 10 }, { x: 0, y: 12 }, { x: 5, y: 8 }, { x: 6, y: 12 }, { x: 7, y: 14 }, { x: 8, y: 12 }, { x: 9, y: 13.5 }, { x: 10, y: 18 }],
        benchmark_chart_data: [{ x: -2, y: 6 }, { x: -1, y: 8 }, { x: 0, y: 8 }, { x: 5, y: 8 }, { x: 6, y: 10 }, { x: 7, y: 10 }, { x: 8, y: 12 }, { x: 9, y: 13.5 }, { x: 10, y: 15 }]
    },
     {
        id: 2,
        image: require('../../../Assets/images/debt.png'),
        name: 'Debt',
        description: 'Earn upto 8.5% fixed income',
        fund_chart_data: [{ x: -2, y: 15 }, { x: -1, y: 10 }, { x: 0, y: 12 }, { x: 5, y: 8 }, { x: 6, y: 12 }, { x: 7, y: 14 }, { x: 8, y: 12 }, { x: 9, y: 13.5 }, { x: 10, y: 18 }],
        benchmark_chart_data: [{ x: -2, y: 6 }, { x: -1, y: 8 }, { x: 0, y: 8 }, { x: 5, y: 8 }, { x: 6, y: 10 }, { x: 7, y: 10 }, { x: 8, y: 12 }, { x: 9, y: 13.5 }, { x: 10, y: 15 }]
    },
    {
        id: 4,
        image: require('../../../Assets/images/bonds.png'),
        name: 'Explore',
        description: 'Explore our fund offerings',
        fund_chart_data: [{ x: -2, y: 15 }, { x: -1, y: 10 }, { x: 0, y: 12 }, { x: 5, y: 8 }, { x: 6, y: 12 }, { x: 7, y: 14 }, { x: 8, y: 12 }, { x: 9, y: 13.5 }, { x: 10, y: 18 }],
        benchmark_chart_data: [{ x: -2, y: 6 }, { x: -1, y: 8 }, { x: 0, y: 8 }, { x: 5, y: 8 }, { x: 6, y: 10 }, { x: 7, y: 10 }, { x: 8, y: 12 }, { x: 9, y: 13.5 }, { x: 10, y: 15 }]
    },
    {
        id: 1,
        image: require('../../../Assets/images/gold-silver.png'),
        name: 'Gold/Silver',
        description: 'Invest in essential assets',
        fund_chart_data: [{ x: -2, y: 15 }, { x: -1, y: 10 }, { x: 0, y: 12 }, { x: 5, y: 8 }, { x: 6, y: 12 }, { x: 7, y: 14 }, { x: 8, y: 12 }, { x: 9, y: 13.5 }, { x: 10, y: 18 }],
        benchmark_chart_data: [{ x: -2, y: 6 }, { x: -1, y: 8 }, { x: 0, y: 8 }, { x: 5, y: 8 }, { x: 6, y: 10 }, { x: 7, y: 10 }, { x: 8, y: 12 }, { x: 9, y: 13.5 }, { x: 10, y: 15 }]
    },
];

export default function InitialInvestOptions(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [apiLoading, setApiLoading] = useState(true);
    const [funds, setFunds] = useState([]);
    const [scheme, setScheme] = useState([]);

    // handling invest now
    const _handleInvestNow = (id, name) => {
        setSelectedCategory(id);
        setFunds([]);
        _getExploreFundList(name);
    }

    const _handleInvest = (item) =>{
        // navigation.navigate("startInvestment", {fundData: item});
         navigation.navigate('investmentSummaryAuth', {
            mf_id: item.mf_id,
            type: 'MF',
            is_invest_more: false,
            authFlow: true
        });
    }


    // API : List funds
    async function _getExploreFundList(name) {
        setApiLoading(true);
        let is_get = false;
        let api = 'scheme/list';
        let params = {
            page_num: 1,
            page_size: 10,
            scheme_name: '',
            amc_code: null,  
            sort: 1,        // 1=> AUM , 2=> sort by returns
            scheme_category: [name],     // Array of category ["Debt", "Hybrid"]
        };


        try {
            let response = await Service(is_get, api, params);

            //console.log('response', params, JSON.stringify(response));

            if (response.status_code == 200) {
                setFunds(response?.data?.funds ?? [])
            } else if (response.status_code == 400) {
                setFunds([]);
            }
            setApiLoading(false);
        } catch (error) {
            console.log('api error', error)
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {
                    (selectedCategory == null) ? (
                        <View style={[Styles.flexOne, Styles.marginTop24, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorOrngoonGreen]}>
                                Start your first investment
                            </Text>
                            <View style={[Styles.marginTop2]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, { color: '#151515' }]}>
                                    Pick an option that suits your goals. See how each performs compared to its benchmark.
                                </Text>
                            </View>

                            <View style={[Styles.flexOne, Styles.row, Styles.flexWrap, Styles.marginTop16]}>
                                {
                                    OPTIONS.map((item, index) => {
                                        return (
                                            <View key={index}
                                                style={[Styles.padding12, Styles.borderRadius16, Styles.marginBottom16, Styles.Width138, { backgroundColor: '#E5E5FE66' }, (index % 2 === 0) && [Styles.marginRight16]]}>
                                                <Image source={item.image}
                                                    resizeMode={'cover'}
                                                    style={[Styles.heightWidth56, Styles.alignSelfCenter]} />

                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorOrngoonGreen, Styles.textAlignCenter]}>
                                                    {item.name}
                                                </Text>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight20, Styles.colorDarkGreen, Styles.textAlignCenter]}>
                                                    {item.description}
                                                </Text>

                                                <Chart style={{ height: CONSTANTS.Width57, width: CONSTANTS.Width132 }}
                                                    data={item.fund_chart_data}
                                                    xDomain={{ min: 0, max: 10 }}
                                                    yDomain={{ min: 0, max: 20 }}>
                                                    <Area theme={{ gradient: { from: { color: '#1C359F5C' }, to: { color: '#1C359F5C', opacity: 0.01 } } }} />
                                                    <Line theme={{ stroke: { color: '#1C359F', width: 1 } }} />
                                                    <Line data={item.benchmark_chart_data} theme={{ stroke: { color: '#E1E3E8', width: 1 } }} />
                                                </Chart>

                                                <View style={[Styles.marginTop4, Styles.marginBottom12, Styles.rowCenter, Styles.spaceBetween]}>
                                                    <View style={[Styles.rowCenter]}>
                                                        <View style={[Styles.height6, Styles.width6, Styles.borderRadius10, Styles.backgroundColorBlue, Styles.marginRight4]} />
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                            Fund
                                                        </Text>
                                                    </View>
                                                    <View style={[Styles.rowCenter]}>
                                                        <View style={[Styles.height6, Styles.width6, Styles.borderRadius10, { backgroundColor: '#E1E3E8' }, Styles.marginRight4]} />
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                            Benchmark
                                                        </Text>
                                                    </View>
                                                </View>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _handleInvestNow(item.id, item.name)}
                                                    style={[Styles.fullWidth, Styles.height32, Styles.backgroundColorBlue, Styles.borderRadius10, Styles.center]}>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorWhite]}>
                                                        Invest Now
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                        )
                                    })
                                }
                            </View>

                        </View>
                    ) : (
                        <View style={[Styles.flexOne]}>

                            <CustomHeader type={1}
                                isV2={true}
                                onBack={() => setSelectedCategory(null)}
                                label={"Select Fund"} />

                            <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>

                                {/* categories */}
                                <View style={[Styles.row]}>
                                    <ScrollView bounces={false}
                                        overScrollMode={'never'}
                                        horizontal={true}
                                        showsHorizontalScrollIndicator={false}>
                                        {
                                            OPTIONS.map((item, index) => {

                                                let is_selected = item.id == selectedCategory;
                                                return (
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => -_handleInvestNow(item.id, item.name)}
                                                        key={index}
                                                        style={[Styles.paddingHorizontal12, Styles.paddingVertical6, Styles.borderRadius24, Styles.marginRight8, is_selected ? [Styles.backgroundColorBlue] : [{ backgroundColor: '#EBEFFF' }]]}>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, is_selected ? [Styles.colorWhite] : [{ color: '#262626' }]]}>
                                                            {item.name}
                                                        </Text>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                    </ScrollView>
                                </View>

                                {/* funds list */}
                                {
                                    (apiLoading) ?
                                        <View style= {[Styles.flexOne, Styles.center]}>
                                            <ActivityIndicator color= {COLORS.PRIMARY_COLOR} size={'small'}/>
                                        </View>
                                    :
                                        <View style={[Styles.flexOne]}>
                                            <FlatList data={funds}
                                                bounces={false}
                                                showsVerticalScrollIndicator={false}
                                                horizontal={false}
                                                overScrollMode={'never'}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                contentContainerStyle={[Styles.marginTop24]}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={()=> _handleInvest(item)}
                                                            style={[Styles.flexOne, Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, Styles.marginBottom16, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween, { borderColor: COLORS.SKY_BLUE }]}>
                                                            <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.flexOne]}>
                                                                <Image source={{uri: item.image}}
                                                                    resizeMode={'cover'}
                                                                    style={[Styles.heightWidth32]} />
                                                                <View style={[Styles.marginLeft8, Styles.flexOne]}>
                                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.flexOne, { color: '#151515' }]}>
                                                                        {item.scheme_name}
                                                                    </Text>

                                                                    <View style={[Styles.rowCenter, Styles.marginTop8]}>
                                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                                            {item.asset_category}
                                                                        </Text>
                                                                        <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.borderRadius10, Styles.backgroundColorLiteLightGrey]} />
                                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                                            {item.option_name}
                                                                        </Text>
                                                                        <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.borderRadius10, {backgroundColor: (item.risk == 'Risk High') ? 'rgba(207, 68, 68, 1)' : 'rgba(55, 214, 96, 1)'}]} />
                                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, (item.risk == 'Risk High') ? {color: 'rgba(207, 68, 68, 1)'} : Styles.colorDarkGreen]}>
                                                                            {item.risk}
                                                                        </Text>
                                                                    </View>
                                                                </View>
                                                            </View>

                                                            <View>
                                                                <View style={[Styles.rowCenter, Styles.marginBottom8]}>
                                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkGreen]}>
                                                                        {item?.returns?.returns_percentage_text ?? ''}
                                                                    </Text>
                                                                    <Icon name={'right-arrow'}
                                                                        size={CONSTANTS.Width16}
                                                                        color={COLORS.DARK_GREEN}
                                                                        style={Styles.transForm270} />
                                                                </View>
                                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, { color: '#666666' }]}>
                                                                {item?.returns?.tenure_text ?? ''}
                                                                </Text>
                                                            </View>
                                                        </TouchableOpacity>
                                                    )
                                                }} />
                                        </View>
                                }
                            </View>
                        </View>
                    )
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}