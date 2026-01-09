/*
 *   File : ifsh-indicator.js
 *   Author URI : https://evoqins.com
 *   Description : logo loading indicator component
 *   Integrations : react-native-collapsible/Accordion
 *   Version : v1.1
 */

import React from "react";
import { View, Image } from "react-native";

//manual imports
import { COLORS, Styles } from "../../../Theme";

export default function IFSHIndicator(props) {
    return (
        <View style={[Styles.flexOne, Styles.center]}>
            <View style={[Styles.height316, Styles.width160, Styles.center, Styles.backgroundColorWhite, props.viewStyle && props.viewStyle]}>
                <Image source={require('../../../Assets/images/ifsh-loading.gif')}
                    resizeMode={'cover'}
                    style={[Styles.height316, Styles.width100]} />
                <View style={[Styles.backgroundColorWhite, Styles.width100, Styles.height100, Styles.position, Styles.right0, Styles.bottom0]} />
            </View>
        </View>
    )
}