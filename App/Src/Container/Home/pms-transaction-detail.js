/*
    File : pms-transaction-detail.js
    * Description : PMS transaction detail page
    *  Author URI : https://evoqins.com
    * Integrations :
    * Version : v1.1
*/

import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Styles, CONSTANTS, COLORS } from "../../../Theme";

const LabelValueItem = ({ label, value, type }) => {
    return (
        <View style={[Styles.marginBottom8, { width: '50%' }]}>
            <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight14, Styles.marginBottom2, { color: '#424242' }, (type == 2) && [Styles.textAlignRight]]}>
                {label}
            </Text>
            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight16, { color: '#000000' }, (type == 2) && [Styles.textAlignRight]]}>
                {value}
            </Text>
        </View>
    )
}

export default function PMSTransactionDetail(props) {

    // navigation variables
    const navigation = useNavigation();
    const route = useRoute();
    const data = route.params?.data;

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
                    Transaction detail
                </Text>
            </View>

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}>
                <View style={[Styles.padding16]}>

                    <View style={[Styles.flexOne, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween, Styles.marginBottom24]}>
                        <Text style={[Styles.flexOne, Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight16, Styles.marginRight4, { color: '#000000' }]}>
                            {data?.security}
                        </Text>

                        <View style={[Styles.paddingVertical4, Styles.paddingHorizontal10, Styles.borderRadius10, { backgroundColor: '#E9E9EB' }]}>
                            <Text style={[Styles.interMedium, Styles.fontSize10, Styles.lineHeight16, { color: '#000000' }]}>
                                {data?.sector}
                            </Text>
                        </View>
                    </View>

                    <View style={[Styles.rowCenter, Styles.flexWrap]}>
                        <LabelValueItem label={'Market value'}
                            value={data?.market_value_text}
                            type={1} />
                        <LabelValueItem label={'% of assets'}
                            value={data?.asset_pct_text}
                            type={2} />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
