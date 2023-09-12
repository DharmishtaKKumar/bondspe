
/* 
    File: secondary.js
    Description:  secondary button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

//manual imports
import { CONSTANTS, Styles } from "../../../Theme";


export default function SecondaryButton(props) {
    return (
        <View style={[Styles.height48, Styles.borderRadius24,Styles.borderWidth1,Styles.borderColorTealishBlue, Styles.backgroundColorMilkWhite, Styles.alignItemsCenter, Styles.justifyCenter]}>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                // style={[Styles.borderWidth1, Styles.borderColorTealishBlue, Styles.borderRadius24, Styles.paddingVertical16, props.type == 1 ? [Styles.paddingHorizontal18] : [Styles.marginHorizontal16]]}
                onPress={() => props.onPress()}>
                <Text style={[Styles.poppinsSemiBold, Styles.lineHeight24, Styles.textAlignCenter, Styles.fontSize16, Styles.colorBlack]}>
                    {props.label}
                </Text>
            </TouchableOpacity>
        </View>
    )
}


