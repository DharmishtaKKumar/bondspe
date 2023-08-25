

/* 
    File: primary.js
    Description:  primary button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default function PrimaryButton(props) {
    return (
        <View style={[Styles.borderRadius24, Styles.backgroundColorBlue, Styles.marginHorizontal16]}>
            {(props.loading) ?
                <View>
                    <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                </View>
                :
                <TouchableOpacity onPress={() => props.onPress()} activeOpacity={CONSTANTS.activeOpacity}
                    disabled={props.isDisabled}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight14, Styles.colorWhite,
                    Styles.textAlignCenter, Styles.paddingVertical16]}>{props.lable}
                    </Text>
                </TouchableOpacity>
            }
        </View>
    )
}

