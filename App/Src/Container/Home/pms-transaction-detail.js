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
            <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight14, { color: '#000000' }, (type == 2) && [Styles.textAlignRight]]}>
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

                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween, Styles.marginBottom8]}>
                        <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.width224, { color: '#000000' }]}>
                            {data?.fund_name}
                        </Text>

                        <View style={[Styles.rowCenter]}>
                            <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginRight4, { backgroundColor: data?.is_purchase ? '#04B488' : '#D65538' }]} />

                            <Text style={[Styles.interMedium, Styles.fontSize10, Styles.lineHeight16, { color: '#000000' }]}>
                                {data?.transaction_type}
                            </Text>
                        </View>
                    </View>

                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom12]}>
                        <Text style={[Styles.interMedium, Styles.fontSize8, Styles.lineHeight10, Styles.colorLiteLightGrey]}>
                            Transaction date {data?.transaction_date}
                        </Text>
                        <Text style={[Styles.interMedium, Styles.fontSize8, Styles.lineHeight10, Styles.colorLiteLightGrey]}>
                            Settlement date {data?.settlement_date}
                        </Text>
                    </View>

                    <View style={[Styles.rowCenter, Styles.flexWrap]}>
                        <LabelValueItem label={'Quantity'}
                            value={data?.quantity_text}
                            type={1} />
                        <LabelValueItem label={'Unit Price'}
                            value={data?.unit_price_text}
                            type={2} />
                        <LabelValueItem label={'Brkg'}
                            value={data?.brokerage_text}
                            type={1} />
                        <LabelValueItem label={'STT'}
                            value={data?.stt_text}
                            type={2} />
                        <LabelValueItem label={'Settlement amount'}
                            value={data?.settlement_amount_text}
                            type={1} />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
