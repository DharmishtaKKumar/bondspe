/*
 *   File : activity-indicator.js
 *   Author URI : https://evoqins.com
 *   Description : Activity indicator component
 *   Integrations : react-native-collapsible/Accordion
 *   Version : v1.1
 */

import React from "react";
import { View, ActivityIndicator } from "react-native";

//manual imports
import { COLORS, Styles } from "../../../Theme";

export default function ActivityIndicators(props) {
    return (
        <View style={[Styles.flexOne, Styles.center, Styles.fullWidth]}>
            <ActivityIndicator size={'small'} color={COLORS.BLUE} />
        </View>
    )
}