/* 
    File : portfolio-management-services.js
    * Description : portfolio management services page
    *  Author URI : https://evoqins.com
    * Integrations :
    * Version : v1.1
*/

import React, { useEffect, useState, Fragment, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, ScrollView } from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import EncryptedStorage from 'react-native-encrypted-storage';

import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { InvestmentSummaryCard, PMSTransactionCard } from "../../Components/Cards";

const TABS = [
    {
        id: 1,
        label: 'Overview'
    },
    {
        id: 2,
        label: 'Investments'
    },
];

export default function PortfolioManagementServices(props) {

    // navigation variables
    const isFocused = useIsFocused();
    const navigation = useNavigation();

    // useState variable
    const [pageLoading, setPageLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(1);
    const [performanceStatus, setPerformanceStatus] = useState(false);
    const [overviewData, setOverviewData] = useState(null);
    const [investmentsData, setInvestmentsData] = useState([]);
    const [transactionCardType, setTransactionCardType] = useState(1);
    const [isMasked, setIsMasked] = useState(false);

    useEffect(() => {
        if (selectedTab == 1) {
            _getPortfolioOverview();
        } else {
            _getPortfolioInvestments();
        }
    }, [selectedTab]);

    // API - get overview data
    const _getPortfolioOverview = async () => {
        setPageLoading(true);
        let api = 'portfolio/overview';
        let is_get = true;
        let params = null;

        try {
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setOverviewData(response.data);
                let masked_status = await EncryptedStorage.getItem('@MASKED_STATUS');
                if (masked_status === 'TRUE') {
                    setIsMasked(true);
                } else {
                    setIsMasked(false);
                }
            }

            setPageLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - get investments data
    const _getPortfolioInvestments = async () => {
        setPageLoading(true);
        let api = 'portfolio/transactions';
        let is_get = true;
        let params = null;

        try {
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setInvestmentsData(response.data?.transactions);
            }

            setPageLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <View style={[Styles.rowCenter, Styles.alignItemsCenter, Styles.padding16]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => navigation.goBack()}>
                    <Icon name={'chevron-down'}
                        size={CONSTANTS.Width20}
                        color={COLORS.BLACK}
                        style={Styles.transForm90} />
                </TouchableOpacity>
                <Text style={[Styles.poppinsRegular, Styles.marginLeft4, Styles.fontSize14, Styles.colorOrngoonGreen]}>
                    Portfolio management services
                </Text>
            </View>

            <View style={[Styles.rowCenter]}>
                {
                    TABS.map((item, index) => {

                        let is_selected = item.id == selectedTab;
                        return (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.flexOne]}
                                key={index}
                                disabled={pageLoading}
                                onPress={() => setSelectedTab(item.id)}>
                                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.textAlignCenter, (is_selected == true) ? [Styles.colorBlue, Styles.poppinsSemiBold] : [Styles.colorDarkishGrey, Styles.poppinsMedium]]}>
                                    {item.label}
                                </Text>

                                <View style={[Styles.height2, (is_selected) && [Styles.backgroundColorBlue]]} />
                            </TouchableOpacity>
                        )
                    })
                }
            </View>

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
                            <View style={[Styles.padding16]}>

                                {
                                    (selectedTab == 1) ? (
                                        <View style={[Styles.flexOne]}>
                                            <InvestmentSummaryCard isMasked={isMasked}
                                                data={overviewData?.portfolio}
                                                type={3} />

                                            <View style={[Styles.padding12, Styles.borderRadius16, Styles.marginTop16, { backgroundColor: '#F9F9F9' }]}>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => setPerformanceStatus(!performanceStatus)}
                                                    hitSlop={CONSTANTS.normalHitSlop}
                                                    style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                                                    <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }]}>
                                                        Portfolio performance
                                                    </Text>

                                                    <Icon name={'chevron-down'}
                                                        size={CONSTANTS.Width16}
                                                        color={COLORS.BLACK}
                                                        style={performanceStatus && [Styles.transForm180]} />
                                                </TouchableOpacity>

                                                {
                                                    (!performanceStatus) && (
                                                        <Fragment>
                                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop16]}>
                                                                <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight24, { color: '#191919' }]}>
                                                                    Period
                                                                </Text>
                                                                <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight24, { color: '#191919' }]}>
                                                                    Portfolio
                                                                </Text>
                                                            </View>

                                                            {
                                                                overviewData?.performance?.map((item, index) => {
                                                                    return (
                                                                        <View key={index}
                                                                            style={[Styles.rowCenter, Styles.spaceBetween, Styles.borderTopWidth2, { borderTopColor: '#F1F1F1' }]}>
                                                                            <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight24, { color: '#191919' }]}>
                                                                                {item.period}
                                                                            </Text>
                                                                            <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight24, { color: '#191919' }]}>
                                                                                {item.percentage_text}
                                                                            </Text>
                                                                        </View>
                                                                    )
                                                                })
                                                            }

                                                            <Text style={[Styles.ItalicRegular, Styles.fontSize10, Styles.lineHeight14, Styles.marginTop8, { color: '#7E7E7E' }]}>
                                                                *Returns over 1 year period are annualized. Returns are adjusted for inflows/outflows.
                                                            </Text>
                                                        </Fragment>
                                                    )
                                                }
                                            </View>

                                            <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, Styles.marginVertical16, { color: '#1D1B20' }]}>
                                                Portfolio allocation
                                            </Text>

                                            {
                                                overviewData?.asset_allocation?.map((item, index) => {
                                                    return (
                                                        <View key={index}
                                                            style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.borderRadius16, Styles.marginBottom8, { backgroundColor: '#F9F9F9' }]}>
                                                            <View style={[Styles.rowCenter]}>
                                                                <View style={[Styles.heightWeight8, { borderRadius: CONSTANTS.Width2, backgroundColor: item.type == 'equity' ? '#525388' : '#A2A3AC' }]} />

                                                                <View style={[Styles.marginLeft8]}>
                                                                    <Text style={[Styles.interMedium, Styles.fontSize14, Styles.lineHeight24, Styles.marginBottom2, { color: '#000000' }]}>
                                                                        {item?.type}
                                                                    </Text>
                                                                    <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#424242' }]}>
                                                                        {item?.percentage_text}
                                                                    </Text>
                                                                </View>
                                                            </View>

                                                            <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight24, { color: '#000000' }]}>
                                                                {item?.amount_text}
                                                            </Text>
                                                        </View>
                                                    )
                                                })
                                            }
                                        </View>
                                    ) : (
                                        <View style={[Styles.flexOne]}>

                                            <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                                <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, Styles.marginVertical16, { color: '#1D1B20' }]}>
                                                    Transactions
                                                </Text>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => setTransactionCardType(transactionCardType == 1 ? 2 : 1)}>
                                                    <Icon name={transactionCardType == 1 ? 'row-vertical' : 'grids'}
                                                        size={CONSTANTS.Width16}
                                                        color={COLORS.BLACK} />
                                                </TouchableOpacity>
                                            </View>

                                            {
                                                investmentsData?.map((item, index) => {
                                                    return (
                                                        <PMSTransactionCard key={index}
                                                            type={transactionCardType}
                                                            data={item}
                                                            onPress={() => navigation.navigate('pms-transaction-detail', { data: item })} />
                                                    )
                                                })
                                            }
                                        </View>
                                    )
                                }
                            </View>
                        </ScrollView>
                    </View>
                )
            }
        </SafeAreaView>
    )
}