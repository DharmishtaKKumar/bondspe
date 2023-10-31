
/*
    File: executed-sip.js
    Description: executed sip card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Image } from "react-native";

//manual imports 
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default function ExecutedSIPCard(props) {

    //useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data)
    }, [props.data]);

    // console.log('data', data)

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={[Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.interMedium, Styles.colorBlack]}>
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight26, Styles.colorBlack,
                                (props.value == 'Failed') ? [Styles.colorTomatoRed] : 
                                ((props.value == 'Processing') || (props.status == 'Partially Success')) ? [Styles.colorOrangeYellow] : 
                                (props.value == 'Success') ? [Styles.colorGreen] : Styles.colorBlack,
                            ]}>
                        {props.value}
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <View style={[Styles.marginTop8, Styles.marginHorizontal16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.row]}>
                <Image source={{uri: `${data.icon}`}}
                    style={[Styles.heightWidth44]} 
                    resizeMode={'contain'}/>

                <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                    <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                        {data.name}
                    </Text>
                </View>
            </View>
            < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />
            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingVertical16, Styles.paddingHorizontal16]}>
                <Details
                    title={'Amount'}
                    symbol={`₹`}
                    value={data.amount} />
                <Details
                    title={'Date'}
                    value={data.executed_date} />
                <Details
                    title={'Status'}
                    value={data.status} />
            </View>
            {
                (data.status == 'Failed') &&
                    <View style={[Styles.paddingHorizontal16, Styles.backgroundColorPeach, Styles.borderRadius24, Styles.marginHorizontal16, Styles.paddingVertical4, Styles.marginBottom16]}>
                        <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorTomatoRed]}>
                            {data.failure_reason}
                        </Text>
                    </View>
            }
        </View>
    )
}