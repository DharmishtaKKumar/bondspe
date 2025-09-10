/*
    File: chip.js
    Description: chip component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React from "react";
import { Text, TouchableOpacity } from 'react-native';

// manual import
import { CONSTANTS, Styles } from "../../../Theme";

export default function Chip(props) {
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            disabled={props.disabled}
            style={[Styles.borderWidth2, Styles.borderColorBlue, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingVertical4, props.viewStyle && props.viewStyle]}>
            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorBlue]}>
                {props.name}
            </Text>
        </TouchableOpacity>

    )
}