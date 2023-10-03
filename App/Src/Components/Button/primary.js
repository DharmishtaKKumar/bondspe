

/* 
    File: primary.js
    Description:  primary button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default function PrimaryButton(props) {
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.height48, Styles.borderRadius24, (props.type == 2) ? [Styles.backgroundColorWhite, Styles.borderWidth2, Styles.borderColorTealishBlue] : Styles.backgroundColorBlue, Styles.alignItemsCenter, Styles.justifyCenter]}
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
                    <Text style={[Styles.poppinsSemiBold, Styles.textAlignCenter, Styles.fontSize16, Styles.lineHeight24, (props.type == 2) ? Styles.colorBlack : Styles.colorWhite]}>
                        {props.label}
                    </Text>
                </TouchableOpacity>
            }
        </TouchableOpacity>
    )
}


// default prop handel
PrimaryButton.defaultProps = {
    isDisabled: false
}
