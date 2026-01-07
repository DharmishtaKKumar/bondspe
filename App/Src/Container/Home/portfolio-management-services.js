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

import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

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

    useEffect(() => {
        setTimeout(() => {
            setPageLoading(false);
        }, 1000);
    }, []);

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

                                <View style={[Styles.padding4, Styles.borderRadius24, Styles.backgroundColorBlue]}>
                                    <View style={[Styles.padding12, Styles.backgroundColorWhite, Styles.borderRadius24]}>
                                        <Text style={[Styles.interSemiBold, Styles.fontSize8, Styles.colorLiteLightGrey, Styles.marginBottom8]}>
                                            Current portfolio value as of 28 Aug 2025
                                        </Text>

                                        <Text style={[Styles.interSemiBold, Styles.fontSize20, Styles.lineHeight28, { color: '#1D1B20' }]}>
                                            ₹2.71Cr
                                        </Text>

                                        <View style={[Styles.marginTop12, Styles.marginBottom12, Styles.fullWidth, { height: CONSTANTS.Width1, backgroundColor: '#E6E6E6' }]} />

                                        <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                Invested value
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, { color: '#1D1B20' }]}>
                                                ₹2.65 Cr
                                            </Text>
                                        </View>

                                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop6]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                Total gain
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, { color: '#1D1B20' }]}>
                                                ₹6 Lac
                                            </Text>
                                        </View>

                                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop6]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                XIRR
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, { color: '#1D1B20' }]}>
                                                12.4%
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </ScrollView>
                    </View>
                )
            }
        </SafeAreaView>
    )
}