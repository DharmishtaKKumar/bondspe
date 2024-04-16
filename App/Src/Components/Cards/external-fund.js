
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
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsSemiBold, (props.type == 1) ? [Styles.colorDarkGreen] : [Styles.colorBlack]]}>
                        {props.value}
                    </Text>
                </View>
            </View>
        )
    }
    return (
        <View style={[Styles.backgroundColorSmokeWhite, Styles.padding16, Styles.marginTop16, Styles.borderRadius16]}>
            <View style={[Styles.row]}>
                <Image source={require("../../../Assets/images/external_fund.png")}
                    style={[Styles.heightWidth38]} />
                <View style={[Styles.paddingLeft8, Styles.marginRight32]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        Aditya Birla Sun Life Digital India Fund Direct Growth
                    </Text>
                </View>
            </View>

            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop16]}>
                <Details title={'Current'}
                    symbol={`₹`}
                    value={'26,000'} />
                <Details title={'Invested'}
                    symbol={`₹`}
                    value={'12,000'} />
                <Details title={'Returns'}
                    type={1}
                    value={'53.02 +0.9%'} />
            </View>


        </View>
    )
}