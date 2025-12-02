/* 
    File: primary.js
    Description:  primary button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { memo } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default memo(PrimaryButton);
function PrimaryButton(props) {
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.height48, Styles.borderRadius24, Styles.backgroundColorBlue, Styles.alignItemsCenter, Styles.justifyCenter, props.btnStyle && props.btnStyle, props.isDisabled && {opacity: 0.5}]}
            onPress={() => props.onPress()}
            disabled={props.isDisabled || props.loading}>
            {(props.loading) ?
                <View>
                    <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                </View>
                :
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => props.onPress()}
                    disabled={props.isDisabled}>
                    <Text style={[Styles.poppinsSemiBold, Styles.textAlignCenter, Styles.colorWhite, (props.type == 1) ? [Styles.fontSize14, Styles.lineHeight18,] : [Styles.fontSize16, Styles.lineHeight20]]}>
                        {props.label}
                    </Text>
                    {/* type =1 for order and sip card  */}
                </TouchableOpacity>
            }
        </TouchableOpacity>
    )
}

// default prop handle
PrimaryButton.defaultProps = {
    isDisabled: false
}
