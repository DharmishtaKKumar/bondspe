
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
        // console.log('data????????????', data);
    }, [props.data]);


    return (
        <View style={[Styles.paddingVertical16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginHorizontal16, Styles.marginBottom16]}>
            <View style={[Styles.paddingHorizontal16]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                    {data.description}
                </Text>
            </View>

            < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

            <View style={[Styles.paddingTop16, Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                <View style={[Styles.column, Styles.flexOne]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        ID
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        {data.ticket_id}
                    </Text>
                </View>
                <View style={[Styles.column, Styles.paddingLeft48, Styles.flexOne]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Status
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsSemiBold, data.status == 'Open' ? [Styles.colorDarkGreen] : [Styles.colorTomatoRed]]}>
                        {data.status}
                    </Text>
                </View>
            </View>
        </View>
    )
}