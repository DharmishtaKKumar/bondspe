
/*
    File: executed-sip.js
    Description: executed sip card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState } from "react";
import { View, Text, Image } from "react-native";

//manual imports 
import { Styles } from "../../../Theme";

export default function ExecutedSIPCard(props) {

    //useState variables
    const [data, setData] = useState(props.data);


    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={[Styles.width98]}>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <Text style={[Styles.fontSize16, (props.title == "Amount") ? Styles.interSemiBold : Styles.poppinsSemiBold, Styles.lineHeight26, Styles.colorBlack,
                (props.value == 'Failed') ? [Styles.colorTomatoRed] :
                    ((props.value == 'Processing') || (props.value == 'Pending')) ? [Styles.colorOrangeYellow] :
                        (props.value == 'Success') ? [Styles.colorGreen] : (props.value == 'Partially Success') ? Styles.colorWheel : Styles.colorBlack]}>
                    {props.value}
                </Text>
            </View>
        )
    }

    return (
        <View style={[Styles.marginHorizontal16, Styles.borderRadius16, Styles.marginBottom8, Styles.backgroundColorSmokeWhite]}>

            <View style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, (data.name.length < 35) ? Styles.alignItemsCenter : null]}>
                {/* fund or goal image */}
                <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                    <Image source={{ uri: data.icon }}
                        style={[Styles.heightWidth30]}
                        resizeMode={'contain'} />
                </View>

                {/* fund or goal name */}
                <Text style={[Styles.flexOne, Styles.paddingLeft8, Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                    {data.name}
                </Text>

            </View>

            < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingVertical16, Styles.paddingHorizontal16]}>
                <Details
                    title={'Amount'}
                    value={data.amount_text} />
                <Details
                    title={'Date'}
                    value={data.executed_date} />
                <Details
                    title={'Status'}
                    value={data.status} />
            </View>
            {
                (data.status == 'Failed' && data.failure_reason != null) &&
                <View style={[Styles.paddingHorizontal16, Styles.backgroundColorPeach, Styles.borderRadius24, Styles.marginHorizontal16, Styles.paddingVertical4, Styles.marginBottom16]}>
                    <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorTomatoRed]}>
                        {data.failure_reason}
                    </Text>
                </View>
            }
        </View>
    )
}