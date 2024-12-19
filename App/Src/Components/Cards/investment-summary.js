/*
    File: investment-summary.js
    Description: investment summary card component
    Author URL: https://evoqins.com
    Integration: react-native-linear-gradient
    Version:V1.1
*/

import React, { Fragment, memo, useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { _formatToRupees } from '../../../Helper';
import COLOUR from '../../../Theme/colors';

export default memo(InvestmentSummaryCard);
function InvestmentSummaryCard(props) {

    // useState variable
    const [data, setData] = useState('');

    // useEffect variable
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <Fragment>

            <LinearGradient colors={['#1A2B75', '#1C359F']}
                style={[Styles.borderRadius16]}
                start={{ x: 0.1, y: 0.2 }}>
                <View style={[Styles.row, Styles.spaceBetween, Styles.padding24]}>

                    {/* invested amount */}
                    {
                        data?.invested_amount != null &&
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorWhite]}>
                                Invested amount
                            </Text>
                            <Text style={[Styles.interSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorWhite, Styles.textAlignCenter]}>
                                ₹{_formatToRupees(data.invested_amount)}
                            </Text>
                        </View>
                    }


                    {/* border */}
                    <View style={[Styles.width1, Styles.height34, Styles.backgroundColorWhite, Styles.alignSelfCenter]} />

                    {/* current value */}
                    <View>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorWhite]}>
                            Current value
                        </Text>
                        <Text style={[Styles.interSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorWhite, Styles.textAlignCenter]}>
                            ₹{_formatToRupees(data?.current_amount)}
                            {/* {props.data.current_amount_text} */}
                        </Text>
                    </View>
                </View>

                <View style={[Styles.borderRadius16, Styles.backgroundColorWhite, Styles.padding16, Styles.marginHorizontal8, Styles.marginBottom8]}>
                    {/* returns */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack,]}>
                                Returns
                            </Text>

                            {
                                (Number(data?.returns_percentage) == 0) ?
                                    null
                                    :
                                    (
                                        (Number(data?.returns_percentage) > 0) ?

                                            <Icon name={'returns-grow'}
                                                color={COLORS.GREEN}
                                                style={[Styles.fontSize24, Styles.paddingLeft2]} />
                                            :
                                            <Icon name={'returns-down'}
                                                color={COLOUR.TOMATO_RED}
                                                style={[Styles.fontSize24, Styles.paddingLeft2]} />
                                    )

                            }
                        </View>

                        <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.lineHeight24, { color: (data?.returns_amount >= 0) ? COLORS.GREEN : COLORS.TOMATO_RED }]}>
                            {data?.returns_amount_text}
                            <Text style={[(Number(data?.returns_percentage) >= 0) ? Styles.colorGreen : (Number(data?.returns_percentage) < 0) ? Styles.colorTomatoRed : Styles.colorBlack]}>
                                {` (${data?.returns_percentage_text})`}
                            </Text>
                        </Text>
                    </View>

                    {/* XIRR */}
                    {
                        props.portfolioType == 1 &&
                            <View style={[Styles.row, Styles.spaceBetween, Styles.textAlignCenter, Styles.marginTop16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack]}>
                                    XIRR
                                </Text>
                                <Text style={[Styles.interSemiBold, Styles.fontSize16, (data?.xirr >= 0) ? Styles.colorGreen : Styles.colorTomatoRed]}>
                                    {data?.xirr}%
                                </Text>
                            </View>
                    }
                </View>
            </LinearGradient>
        </Fragment>
    )
}