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
            Styles.backgroundColorMilkWhite, Styles.alignItemsCenter, Styles.justifyCenter, props.btnStyle && props.btnStyle]}
            onPress={() => props.onPress()}
            disabled={props.isDisabled}>
            {(props.loading) ?
                <View>
                    <ActivityIndicator color={props.loaderColor ? props.loaderColor : COLORS.WHITE} size={'small'} />
                </View>
                :
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => props.onPress()}
                    disabled={props.isDisabled}>
                    <Text style={[Styles.textAlignCenter, Styles.colorBlack, Styles.poppinsSemiBold, (props.type == 1) ? [Styles.fontSize14, Styles.lineHeight18] : [Styles.lineHeight20, Styles.fontSize16], props.btnTextStyle && props.btnTextStyle]}>
                        {props.label}
                    </Text>
                    {/* type =1 for order and sip card  */}
                </TouchableOpacity>
            }
        </TouchableOpacity>
    )
}


