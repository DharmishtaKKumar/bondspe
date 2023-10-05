
/*
 * File: ticket-card.js
 * Description:  ticket card
 * Author URL: https://evoqins.com
 * Integration: NA
 * Version:V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function TicketCard(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data)
    }, []);


    return (
        <View style={[Styles.paddingVertical16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginHorizontal16, Styles.marginBottom16]}>
            <View style={[Styles.paddingHorizontal16]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                    {props.data.title}
                </Text>
            </View>

            < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

            <View style={[Styles.paddingTop16, Styles.row, Styles.paddingHorizontal16]}>
                <View style={[Styles.column]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        ID
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        {props.data.id}
                    </Text>
                </View>
                <View style={[Styles.column, Styles.paddingLeft48]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Status
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsSemiBold, props.data.status == 'Open' ? [Styles.colorDarkGreen] : [Styles.colorTomatoRed]]}>
                        {props.data.status}
                    </Text>
                </View>
            </View>
        </View>
    )
}