
/* 
    File: secondary.js
    Description:  Secondary button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

//manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";


export default function SecondaryButton(props) {
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.height48, Styles.borderRadius24, Styles.borderWidth2, Styles.borderColorTealishBlue,
            Styles.backgroundColorMilkWhite, Styles.alignItemsCenter, Styles.justifyCenter]}
            onPress={() => props.onPress()}
            disabled={props.isDisabled}>
            {(props.loading) ?
                <View>
                    <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                </View>
                :
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => props.onPress()}
                    disabled={props.isDisabled}>
                    <Text style={[Styles.poppinsSemiBold, Styles.lineHeight20, Styles.textAlignCenter, Styles.fontSize16, Styles.colorBlack]}>
                        {props.label}
                    </Text>
                </TouchableOpacity>
            }
        </TouchableOpacity>
    )
}


