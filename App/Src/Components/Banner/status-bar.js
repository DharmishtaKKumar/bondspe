/* 
    File: status-bar.js
    Description:  status bar component
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from "react";
import { StatusBar } from "react-native";

// manual import 
import { COLORS } from "../../../Theme";

export default function Statusbar(props) {
    return (
        <StatusBar barStyle={'dark-content'}
            backgroundColor={props.type == 1 ? COLORS.MODAL : COLORS.LAVENDER_MIST} />
    )
}