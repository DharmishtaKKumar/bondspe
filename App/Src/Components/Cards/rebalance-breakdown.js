/*
 *   File : rebalance-breakdown.js
 *   Description : Rebalance breakdown card for portfolio rebalance
 *   Author URI : https://evoqins.com
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { memo } from 'react';
import { View, Text, Image } from 'react-native';

// manual import
import { Styles } from '../../../Theme';

export default memo(RebalanceBreakdownCard);
function RebalanceBreakdownCard(props) {
    const {
        title,
        description,
        outFund = {},
        inFund = {},
    } = props.data || props;

    const FundRow = ({ fund }) => (
        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginVertical8]}>
            <View style={[
                Styles.heightWidth40,
                Styles.borderRadius8,
                Styles.center,
            ]}>
                <Image
                    source={require('../../../Assets/images/birla.png')}
                    style={[Styles.heightWidth24]}
                    resizeMode="cover"
                />
            </View>
            <Text
                style={[
                    Styles.interMedium,
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    {color: '#151515'},
                    Styles.flexOne,
                    Styles.marginLeft12
                ]}
                numberOfLines={2}
            >
                {fund?.name || '-'}
            </Text>
            <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight20, {color: '#151515'}]}>
                {fund?.percentage != null ? `${fund.percentage}%` : '-'}
            </Text>
        </View>
    );

    return (
        <View style={[
            Styles.marginBottom16,
            Styles.backgroundColorWhite,
            Styles.borderRadius16,
            Styles.padding16,
            Styles.cardShadowLite
        ]}>
            <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight22, {color:'#151515'}, Styles.marginBottom4]}>
                {title}
            </Text>
            <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight18, {color: '#666666'}, Styles.marginBottom12]}>
                {description}
            </Text>


             <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight18, {color: '#666666'}]}>
                Out
            </Text>
            <FundRow fund={outFund}/>

            <View style={[Styles.paddingVertical10, Styles.paddingHorizontal10]}>
               <Image source={require('../../../Assets/images/in_out.png')}
                    style={[Styles.heightWidth16]}
                    resizeMode="contain"
                />
            </View>

             <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight18, {color: '#666666'}]}>
                In
            </Text>
            <FundRow fund={inFund}/>
        </View>
    );
}
