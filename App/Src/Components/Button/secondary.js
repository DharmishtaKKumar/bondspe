
/* 
    File: secondary.js
    Description:  secondary button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from "react";
import { View, Text } from "react-native";

//manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { TouchableOpacity } from "react-native-gesture-handler";


export default function SecondaryButton(props) {
    return (
        <View style={[Styles.paddingHorizontal16, Styles.height48]}>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.borderWidth1, Styles.borderColorTealishBlue, Styles.backgroundColorMilkWhite, Styles.borderRadius24, Styles.paddingVertical16]}
                onPress={() => props.onPress()}>


                <Text style={[Styles.poppinsSemiBold, Styles.lineHeight16, Styles.paddingVertical2, Styles.textAlignCenter, Styles.fontSize16, Styles.colorBlack]}>
                    {props.label}
                </Text>
            </TouchableOpacity>
        </View>
    )
}


