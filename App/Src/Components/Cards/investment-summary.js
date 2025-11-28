/*
    File: investment-summary.js
    Description: investment summary card component
    Author URL: https://evoqins.com
    Integration: react-native-linear-gradient
    Version:V1.1
*/

import React, { Fragment, memo, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { _formatToRupees } from '../../../Helper';
import COLOUR from '../../../Theme/colors';
import { useNavigation } from '@react-navigation/native';

export default memo(InvestmentSummaryCard);
function InvestmentSummaryCard(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variable
    const [data, setData] = useState('');

    // useEffect variable
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <View style={[Styles.backgroundColorBlue, Styles.borderRadius24, Styles.padding4]}>
            <View style={[Styles.backgroundColorWhite, Styles.borderRadius24, Styles.padding12]}>
                <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>

                    <View>
                        <Text style={[Styles.interSemiBold, Styles.fontSize8, Styles.colorLiteLightGrey, Styles.marginBottom8]}>
                            {props.type == 1 ? 'Your portfolio summary' : 'Current value'}
                        </Text>
                        {
                            (props.type == 1) && (
                                <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#1D1B20' }, Styles.marginBottom2]}>
                                    Current investment
                                </Text>
                            )
                        }

                        <View style={[Styles.rowCenter]}>
                            <Text style={[Styles.interSemiBold, Styles.fontSize20, Styles.lineHeight28, props.type == 2 ? { color: '#1D1B20' } : data?.current_amount < 0 ? [Styles.colorTomatoRed] : [{ color: '#006048' }]]}>
                                ₹{_formatToRupees(data?.current_amount)}
                            </Text>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => null}>
                                <Icon name={'eye'}
                                    size={CONSTANTS.Width16}
                                    color={'#414141'}
                                    style={[Styles.marginLeft6]} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => props.onPressTag && props.onPressTag()}
                        style={[Styles.rowCenter, Styles.paddingHorizontal8, Styles.paddingVertical6, Styles.borderRadius20, Styles.borderWidth2, props.type == 1 ? { backgroundColor: '#EEF8FF', borderColor: '#D8EFFF' } : [{ borderColor: '#D9D9DB' }]]}>
                        <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight12, Styles.marginRight4, props.type == 1 ? Styles.colorBlue : { color: '#44475B' }]}>
                            {props.type == 1 ? 'Internal' : 'portfolio-analysis'}
                        </Text>
                        <Icon name={props.type == 1 ? 'arrow-swap' : 'analysis'}
                            size={CONSTANTS.Width12}
                            color={props.type == 1 ? COLORS.BLUE : '#44475B'} />
                    </TouchableOpacity>
                </View>

                <View style={[Styles.marginTop16, Styles.marginBottom16, Styles.fullWidth, { height: CONSTANTS.Width1, backgroundColor: '#E6E6E6' }]} />

                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                        1 D returns
                    </Text>
                    <View style={[Styles.rowCenter]}>
                        <Icon name={'arrow-up'}
                            size={CONSTANTS.Width16}
                            color={data?.returns_amount_text < 0 ? COLORS.TOAST_RED : '#006048'} />
                        <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, data?.returns_amount_text < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                            {data?.returns_amount_text < 0 ? '' : '+'}{data?.returns_amount_text}<Text style={[Styles.interMedium, Styles.fontSize10]}>({data?.returns_percentage_text})</Text>
                        </Text>
                    </View>
                </View>

                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                        Total Returns
                    </Text>
                    <View style={[Styles.rowCenter]}>
                        <Icon name={'arrow-up'}
                            size={CONSTANTS.Width16}
                            color={data?.returns_amount_text < 0 ? COLORS.TOAST_RED : '#006048'} />
                        <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, data?.returns_amount_text < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                            {data?.returns_amount_text < 0 ? '' : '+'}{data?.returns_amount_text}<Text style={[Styles.interMedium, Styles.fontSize10]}>({data?.returns_percentage_text})</Text>
                        </Text>
                    </View>
                </View>

                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                        Invested
                    </Text>
                    <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, { color: '#1D1B20' }]}>
                        ₹{_formatToRupees(data?.invested_amount)}
                    </Text>
                </View>

                {/* XIRR */}
                <View style={[Styles.row, Styles.spaceBetween]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                        XIRR
                    </Text>
                    <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, { color: '#1D1B20' }]}>
                        {data?.xirr}%
                    </Text>
                </View>
            </View>
        </View>
    )
}