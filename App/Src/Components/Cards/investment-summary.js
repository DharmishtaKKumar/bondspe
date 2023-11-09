
/*
    File: investment-summary.js
    Description: investment summary card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment, memo, useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { _formatToRupees } from '../../../Helper';

export default memo(InvestmentSummaryCard);
function InvestmentSummaryCard(props) {

    // useState variable
    const [data, setData] = useState('');

    // useEffect variable
    useEffect(() => {
        setData(props.data);
        // console.log('gggdjcndjnc ||', JSON.stringify(data));
        // console.log('props.data', props.data);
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
                                ₹ {_formatToRupees(data.invested_amount)}
                                {/* {props.data.invested_amount_text} */}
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
                            ₹ {_formatToRupees(data?.current_amount)}
                            {/* {props.data.current_amount_text} */}
                        </Text>
                    </View>
                </View>

                <View style={[Styles.borderRadius16, Styles.backgroundColorWhite, Styles.padding16, Styles.marginHorizontal8, Styles.marginBottom8]}>
                    {/* returns */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                        <View style={[Styles.row]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack,]}>
                                Returns
                            </Text>
                            <Icon name={'returns-grow'}
                                // color={props.data != null && (Number( props.data?.returns_percentage) > 0) ? COLORS.GREEN : (Number(props.data?.returns_percentage) < 0) ? COLORS.TOMATO_RED : COLORS.BLACK}
                                // style={[Styles.fontSize24, Styles.paddingLeft2]} />
                                color={(Number(data?.returns_percentage) > 0) ? COLORS.GREEN : (Number(data?.returns_percentage) < 0) ? COLORS.TOMATO_RED : COLORS.BLACK}
                                style={[Styles.fontSize24, Styles.paddingLeft2]} />
                        </View>

                        <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                            ₹{data?.returns_amount}
                            {/* <Text style={[Styles.colorGreen]}>
                                ({data.returns_percentage}%)
                            {props.data.returns_amount_text} */}
                            <Text style={[(Number(data?.returns_percentage) > 0) ? Styles.colorGreen : (Number(data?.returns_percentage) < 0) ? Styles.colorTomatoRed : Styles.colorBlack]}>
                                {`(${data?.returns_percentage_text})`}
                            </Text>
                        </Text>
                    </View>

                    {/* XIRR */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.textAlignCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack]}>
                            XIRR
                        </Text>
                        <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.colorBlack]}>
                            {data?.xirr}%
                            {/* {props.data.xirr_text} */}
                        </Text>
                    </View>
                </View>
            </LinearGradient>
        </Fragment>
    )
}