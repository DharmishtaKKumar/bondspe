/*
    File: holdings.js
    Description: holdings card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";

//manual imports
import { Styles } from "../../../Theme";
import { _formatToRupees } from "../../../Helper";

export default function HoldingsCard(props) {

    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <View style={[Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, Styles.row, Styles.spaceBetween, Styles.alignItemsFlexStart, { borderColor: '#BFD8FE', backgroundColor: '#EFF5FF' }, props.cardStyle && props.cardStyle]}>
            <View style={[Styles.row, Styles.alignItemsFlexStart]}>
                <View style={[Styles.heightWidth32, Styles.borderRadius8, Styles.backgroundColorWhite, Styles.center]}>
                    <Image source={{ uri: data.icon }}
                        style={[Styles.heightWidth32]}
                        resizeMode='contain' />
                </View>
                <View style={[Styles.paddingLeft8]}>
                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack, Styles.width210]}>
                        {data?.name}
                    </Text>

                    {/* <View style={[Styles.marginTop4, Styles.borderRadius4, Styles.paddingHorizontal4, Styles.paddingVertical2, Styles.alignSelfFlexStart, { backgroundColor: '#DBE6F9' }]}>
                        <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interRegular, { color: '#4A4F59'}]}>
                            SIP
                        </Text>
                    </View> */}
                </View>
            </View>

            <View>
                <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.interMedium, Styles.textAlignRight, data?.current_amount < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                    ₹{_formatToRupees(data?.current_amount)}
                </Text>
                <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interRegular, Styles.textAlignRight, data?.current_amount < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                    ({data?.returns_percentage < 0 ? '' : '+'}{data?.returns_percentage}%)
                </Text>
            </View>
        </View>
    )
}