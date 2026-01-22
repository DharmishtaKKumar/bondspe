/* 
    File: fund.js
    Description: fund card 
    Author URI : https://evoqins.com
    Integration: @react-navigation/native
    Version: V1.1
*/

import React, { useState, useEffect, Fragment, memo } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual import
import { CONSTANTS, Styles, COLORS } from '../../../Theme';
import { Chip } from '../Chip';
import { _formatToRupees } from '../../../Helper';

export default memo(FundCardV2);
function FundCardV2(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);

    // set initial data
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    //navigating to fund detail
    const _handleNavigation = (id) => {
        navigation.navigate('fundDetail', { fundId: id });
    }

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View>
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                    {props.label}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize12, Styles.paddingTop2, Styles.lineHeight20, Styles.interMedium, Styles.colorBlack]} >
                            {props.symbol}
                        </Text>
                    }
                    {
                        props.label == 'CAGR' && (
                            <View style={[Styles.rowCenter]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, [(props.cagr <= 0) ? [Styles.colorRed] : [Styles.colorGreen]]]}>
                                    {props.cagr ? props.cagr : '-'}
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                                    {' '}{props.year ? props.year : '-'}
                                </Text>
                            </View>
                        )
                    }
                    {
                        props.label == 'AUM' && (
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, Styles.colorBlack]}>
                                {props.amount ? props.amount : '-'}
                            </Text>
                        )
                    }
                </View>
            </View>
        )
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => _handleNavigation(data.mf_id)}
            style={[Styles.flexOne, Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, Styles.marginBottom16, { borderColor: '#BFD8FE', backgroundColor: '#EFF5FF' }, props.cardStyle && props.cardStyle]}>
            <View style={[Styles.flexOne, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                <View style={[Styles.flexOne, Styles.rowCenter, Styles.paddingBottom8, Styles.borderBottomWidth1, { borderBottomColor: '#BFD8FE' }]}>
                    {
                        (data?.logo || data?.image) &&
                            <Image source={{ uri: (data.logo) ? data.logo : `${data.image}` }}
                                resizeMode={'cover'}
                                style={[Styles.heightWidth32]} />
                    }

                    <View style={[Styles.flexOne, Styles.marginLeft8]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}
                            numberOfLines={1}
                            ellipsizeMode={'tail'}>
                            {data?.scheme_name}
                        </Text>

                        <View style={[Styles.rowCenter]}>
                            {/* <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                Commodities
                            </Text>
                            <View style={[Styles.height2, Styles.borderRadius10, Styles.marginHorizontal4, { width: CONSTANTS.Width2, backgroundColor: '#93B5E9' }]} /> */}
                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                {data?.asset_category}
                            </Text>
                        </View>
                    </View>

                    <Icon name={'chevron-down'}
                        size={CONSTANTS.Width16}
                        color={COLORS.BLUE}
                        style={Styles.transForm270} />
                </View>
            </View>

            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop12]}>
                <View>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                        Last {data?.returns?.tenure_text ?? ''}
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                        {data?.returns?.returns_percentage_text ?? ''}
                    </Text>
                </View>

                <View>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                        Min invest
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                        {data?.min_investment?.lumpsum ? _formatToRupees(data?.min_investment?.lumpsum) : '-'}
                    </Text>
                </View>

                <View>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                        Fund size
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                        {data?.fund_size ?? ''}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}