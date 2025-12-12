/*
    File: holdings.js
    Description: holdings card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

//manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { _amountInWords, _formatToRupees } from "../../../Helper";

export default function HoldingsCard(props) {

    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    
    // handle fund card
    function _handlePortfolioCard(type, data) {
        // (data.current_amount != 0) &&
        props.onPress(type, data);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => _handlePortfolioCard(1, data)}
            style={[Styles.flexOne, Styles.padding12, Styles.borderRadius16, Styles.row, Styles.spaceBetween, Styles.alignItemsFlexStart, { backgroundColor: '#F4F6F9' }, props.cardStyle && props.cardStyle]}>
            <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.flexOne]}>
                <View style={[Styles.heightWidth32, Styles.borderRadius8, Styles.backgroundColorWhite, Styles.center]}>
                    <Image source={{ uri: data.icon }}
                        style={[Styles.heightWidth32]}
                        resizeMode='contain' />
                </View>
                <View style={[Styles.paddingLeft8, Styles.flexOne]}>
                    <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorBlack, Styles.flexOne]}>
                        {data?.name}
                    </Text>

                    {
                        (data?.tags?.length > 0) && (
                            <View style={[Styles.rowCenter, Styles.marginTop6]}>
                                {
                                    data?.tags?.map((item, index) => {
                                        return (
                                            <View key={index}
                                                style={[Styles.marginRight8, Styles.borderRadius20, Styles.paddingHorizontal8, { backgroundColor: '#E9E9EB' }]}>
                                                <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.interRegular, { color: '#7C7E8C' }]}>
                                                    {item}
                                                </Text>
                                            </View>
                                        )
                                    })
                                }
                            </View>
                        )
                    }
                </View>
            </View>

            <View>
                <View style={[Styles.rowCenter, Styles.justifyFlexEnd, Styles.marginBottom6]}>
                    {
                        (data?.is_sip == true) && (
                            <View style={[Styles.borderWidth2, Styles.borderColorBlue, Styles.marginRight8, Styles.marginLeft16, Styles.borderRadius4, Styles.paddingHorizontal4, Styles.paddingVertical2, { backgroundColor: '#E4E9FF' }]}>
                                <Text style={[Styles.fontSize9, Styles.lineHeight12, Styles.interMedium, Styles.colorBlack]}>
                                    SIP
                                </Text>
                            </View>
                        )
                    }

                    <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interSemiBold, Styles.textAlignRight, data?.returns_amount < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                        ₹{_amountInWords(data?.current_amount)}
                    </Text>
                </View>
                <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interRegular, Styles.textAlignRight, data?.returns_amount < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                    ({data?.returns_percentage < 0 ? '' : '+'}{data?.returns_percentage}%)
                </Text>
            </View>
        </TouchableOpacity>
    )
}