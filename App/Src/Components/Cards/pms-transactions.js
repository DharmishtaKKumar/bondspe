/*
    File: pms-transactions.js
    Description: PMS transaction card component
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { memo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { CONSTANTS, Styles } from '../../../Theme';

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

export default memo(PMSTransactionCard);
function PMSTransactionCard(props) {

    const { data, type = 1 } = props;

    if (type == 2) {
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => props.onPress && props.onPress()}
                style={[Styles.padding12, Styles.borderRadius16, Styles.marginBottom16, Styles.rowCenter, Styles.spaceBetween, { backgroundColor: '#F9F9F9' }]}>
                <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.flexOne, Styles.marginRight8, { color: '#000000' }]}>
                    {data?.fund_name}
                </Text>

                <View style={[Styles.rowCenter]}>
                    <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginRight4, { backgroundColor: data?.is_purchase ? '#04B488' : '#D65538' }]} />

                    <Text style={[Styles.interMedium, Styles.fontSize10, Styles.lineHeight16, { color: '#000000' }]}>
                        {data?.transaction_type}
                    </Text>
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress && props.onPress()}
            style={[Styles.padding12, Styles.borderRadius16, Styles.marginBottom16, { backgroundColor: '#F9F9F9' }]}>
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
        </TouchableOpacity>
    )
}
