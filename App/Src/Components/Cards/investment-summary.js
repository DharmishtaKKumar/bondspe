


/*
    File: investment-summary.js
    Description: investment summary card component
    Auther URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment } from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { COLORS, Styles } from '../../../Theme';


export default function InvestmentSummaryCard(props) {

    // handle navigation 
    function _handleNavigation(data) {
        console.log("navigation goal ::=>", data);
    }

    return (
        <Fragment>
            <LinearGradient colors={['#1C359F', '#1A2B75']}
                style={[Styles.width328, Styles.borderRadius16]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.padding24]}>
                        {/* invested amount */}
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorWhite]}>
                                Invested amount
                            </Text>
                            <Text style={[Styles.interSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorWhite, Styles.textAlignCenter]}>
                                ₹1,48,000
                            </Text>
                        </View>

                        {/* border */}
                        <View style={[Styles.width1,Styles.height34,Styles.backgroundColorWhite,{alignSelf:'center'}]} />

                        {/* current value */}
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorWhite]}>
                                Current value
                            </Text>
                            <Text style={[Styles.interSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorWhite, Styles.textAlignCenter]}>
                                ₹1,48,000
                            </Text>
                        </View>
                    </View>
                    
                    <View style={[Styles.width312, Styles.borderRadius16, Styles.backgroundColorWhite, Styles.padding16, Styles.marginHorizontal8, Styles.marginBottom8]}>
                        {/* returns */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                            <View style={[Styles.row,]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack,]}>
                                    Returns
                                </Text>
                                <Icon name={'returns-grow'}
                                    color={COLORS.GREEN}
                                    style={[Styles.fontSize24, Styles.paddingLeft2]} />
                            </View>

                            <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                ₹32,000
                                <Text style={[Styles.colorGreen]}>
                                    (16.03%)
                                </Text>
                            </Text>
                        </View>

                        {/* XIRR */}
                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop16]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack]}>
                                XIRR
                            </Text>
                            <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                11%
                            </Text>
                        </View>
                    </View>
            </LinearGradient>
        </Fragment>

    )
}