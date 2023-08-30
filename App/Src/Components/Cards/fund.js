
/* 
    File: fund.js
    Description: fund card 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

// manual import
import { Styles } from '../../../Theme';

export default function FundCard(props) {
    return (
        <View style={[Styles.width281, Styles.backgroundColorSkyBlue, Styles.borderRadius16,Styles.marginRight8]}>

            {/* company information */}
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingHorizontal16]}>

                {/* logo */}
                <Image source={require('../../../Assets/images/birla.png')}
                    style={[Styles.heightWidth32]} />

                {/* title */}
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.paddingLeft8, Styles.width203]}>
                    Aditya Birla Sun Life Digital India Fund Direct Growth
                    {props.data.id}
                </Text>
            </View>

            {/* equity and small cap button */}
            <View style={[Styles.row, Styles.center, Styles.marginTop8]}>
                <TouchableOpacity style={[Styles.borderWidth1, Styles.borderColorBlue, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingVertical4]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorBlue]}>
                        Equity
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={[Styles.borderWidth1, Styles.borderColorBlue, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingVertical4, Styles.marginLeft4]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorBlue]}>
                        Small cap
                    </Text>
                </TouchableOpacity>

            </View>

            {/* border */}
            <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop8]} />


            <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                <View>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                        AUM
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                        ₹4,755.89 Cr
                    </Text>
                </View>
                <View>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                        CHGR
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.colorGreen, Styles.marginTop4]}>
                        36.19%
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                            (3Y)
                        </Text>
                    </Text>
                </View>
                <View>
                    <Image
                        source={require('../../../Assets/images/high_risk.png')}
                        style={[Styles.height20, Styles.Width40, Styles.marginLeft2]}
                        resizeMode='cover' />
                    <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight20, Styles.colorLightRed]}>
                        Risk High
                    </Text>
                </View>
            </View>
        </View>
    )
}
