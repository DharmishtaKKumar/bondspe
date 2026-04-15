/*
    File: investment-summary.js
    Description: investment summary card component
    Author URL: https://evoqins.com
    Integration: react-native-encrypted-storage
    Version:V1.1
*/

import React, { Fragment, memo, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { _amountFormat, _amountInWords, _formatToRupees } from '../../../Helper';
import { useNavigation } from '@react-navigation/native';

export default memo(InvestmentSummaryCard);
function InvestmentSummaryCard(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variable
    const [data, setData] = useState('');
    const [isMasked, setIsMasked] = useState(props.isMasked ?? false);
    const [isInternal, setIsInternal] = useState(true);

    const _handleTag = () => {
        if (props.type == 1) {
            setIsInternal(!isInternal);
        } else {
            props.onPressTag && props.onPressTag()
        }
    }

    const _handleMask = async () => {
        setIsMasked(!isMasked);
        if (isMasked) {
            await EncryptedStorage.removeItem('@MASKED_STATUS');
        } else {
            await EncryptedStorage.setItem('@MASKED_STATUS', 'TRUE');
        }
    }

    // useEffect variable
    useEffect(() => {
        if (isInternal) {
            setData(props.data);
        } else {
            setData(props?.externalData);
        }
    }, [props.data, isInternal]);

    // Type 3 - PMS portfolio summary card
    if (props.type == 3) {
        return (
            <View style={[Styles.backgroundColorBlue, Styles.borderRadius24, Styles.padding4]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderRadius24, Styles.padding12]}>
                    <Text style={[Styles.interSemiBold, Styles.fontSize8, Styles.colorLiteLightGrey, Styles.marginBottom8]}>
                        Current portfolio value as of {props.data?.date_text}
                    </Text>

                    <View style={[Styles.rowCenter]}>
                        <Text style={[Styles.interSemiBold, Styles.fontSize20, Styles.lineHeight28, { color: '#1D1B20' }]}>
                            {isMasked ? props.data?.masked_current_portfolio_value : props.data?.current_portfolio_value_text}
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleMask()}
                            hitSlop={CONSTANTS.normalHitSlop}>
                            <Icon name={isMasked ? 'eye-slash' : 'eye'}
                                size={CONSTANTS.Width16}
                                color={'#414141'}
                                style={[Styles.marginLeft6]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.marginTop12, Styles.marginBottom12, Styles.fullWidth, { height: CONSTANTS.Width1, backgroundColor: '#E6E6E6' }]} />

                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                            Invested value
                        </Text>
                        <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, { color: '#1D1B20' }]}>
                            {isMasked ? props.data?.masked_invested_value : props.data?.invested_value_text}
                        </Text>
                    </View>

                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop6]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                            Total gain
                        </Text>
                        <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, { color: '#1D1B20' }]}>
                            {isMasked ? props.data?.masked_total_gain_amount : props.data?.total_gain_amount_text}
                        </Text>
                    </View>

                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop6]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                            XIRR
                        </Text>
                        <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, { color: '#1D1B20' }]}>
                            {isMasked ? props.data?.masked_xirr : props.data?.xirr_text}
                        </Text>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            disabled={props.type != 1}
            onPress={() => props.onPressCard && props.onPressCard()}
            style={[Styles.backgroundColorBlue, Styles.borderRadius24, Styles.padding4]}>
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
                            <Text style={[Styles.interSemiBold, Styles.fontSize20, Styles.lineHeight28, props.type == 2 ? { color: '#1D1B20' } : data?.returns_amount < 0 ? [Styles.colorTomatoRed] : [{ color: '#006048' }]]}>
                                {isMasked ? data?.masked_current_amount : '₹' + _amountFormat(data?.current_amount)}
                            </Text>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleMask()}
                                hitSlop={CONSTANTS.normalHitSlop}>
                                <Icon name={isMasked ? 'eye-slash' : 'eye'}
                                    size={CONSTANTS.Width16}
                                    color={'#414141'}
                                    style={[Styles.marginLeft6]} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleTag()}
                        style={[Styles.rowCenter, Styles.paddingHorizontal8, Styles.paddingVertical6, Styles.borderRadius20, Styles.borderWidth2, props.type == 1 ? { backgroundColor: '#EEF8FF', borderColor: '#D8EFFF' } : [{ borderColor: '#D9D9DB' }]]}>
                        <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight12, Styles.marginRight4, props.type == 1 ? Styles.colorBlue : { color: '#44475B' }]}>
                            {props.type == 1 ? isInternal ? 'Internal' : 'External' : 'portfolio-analysis'}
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
                            color={data?.one_day_returns < 0 ? COLORS.TOAST_RED : '#006048'}
                            style={data?.one_day_returns < 0 && Styles.transForm180} />
                        <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, data?.one_day_returns < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                            {data?.one_day_returns < 0 ? '' : '+'}{isMasked ? data?.masked_one_day_returns : data?.one_day_returns_text}<Text style={[Styles.interMedium, Styles.fontSize10]}>({isMasked ? data?.masked_one_day_returns_percentage : data?.one_day_returns_percentage})</Text>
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
                            color={data?.returns_amount < 0 ? COLORS.TOAST_RED : '#006048'}
                            style={data?.returns_amount < 0 && Styles.transForm180} />
                        <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.marginLeft4, data?.returns_amount < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                            {data?.returns_amount < 0 ? '' : '+'}{isMasked ? data?.masked_returns_amount : data?.returns_amount_text}<Text style={[Styles.interMedium, Styles.fontSize10]}>({isMasked ? data?.masked_returns_percentage : data?.returns_percentage_text})</Text>
                        </Text>
                    </View>
                </View>

                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                        Invested
                    </Text>
                    <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, { color: '#1D1B20' }]}>
                        {isMasked ? data?.masked_invested_amount : _amountFormat(data?.invested_amount)}
                    </Text>
                </View>

                {/* XIRR */}
                {
                    (isInternal) && (
                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                                XIRR
                            </Text>
                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, { color: '#1D1B20' }]}>
                                {isMasked ? data?.masked_xirr : data?.xirr_text}
                            </Text>
                        </View>
                    )
                }
            </View>
        </TouchableOpacity>
    )
}