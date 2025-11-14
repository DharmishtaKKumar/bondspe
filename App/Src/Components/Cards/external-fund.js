/*
    File: external-fund.js
    Description: external fund card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React from "react";
import { View, Text, Image } from "react-native";

//manual imports
import { Styles } from "../../../Theme";

export default function ExternalFundCard(props) {

    //INLINE-COMPONENT 
    const Details = (props) => {
        return (
            <View style={[Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize14, Styles.lineHeight19, Styles.interMedium, Styles.colorBlack]}>
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, (props.type == 1) ? [Styles.colorDarkGreen] : [Styles.colorBlack]]}>
                        {props.value}
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <View style={[Styles.backgroundColorSmokeWhite, Styles.padding16, Styles.marginTop16, Styles.borderRadius16]}>
            <View style={[Styles.row, Styles.alignItemsCenter]}>
                <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                    <Image source={{ uri: props.portfolio.icon }}
                        style={[Styles.heightWidth32]}
                        resizeMode='contain' />
                </View>
                <View style={[Styles.paddingLeft8, Styles.marginRight32]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        {props.portfolio.name}
                    </Text>
                </View>
            </View>

            <View style={[Styles.row, Styles.marginTop16, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                <Details title={'Current'}
                    value={props.portfolio.current_amount_text} />
                <Details title={'Invested'}
                    value={props.portfolio.invested_amount_text} />
            </View>

            <View style={[Styles.row, Styles.marginTop16, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                {/* returns */}
                <View style={[Styles.column]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>Returns</Text>
                    <View style={[Styles.row]}>
                        <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.interSemiBold, (props.portfolio.returns_percentage >= 0) ? [Styles.colorDarkGreen] : [Styles.colorTomatoRed]]}>
                            {props.portfolio.returns_amount_text} {' '}({props.portfolio.returns_percentage_text})
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    )
}