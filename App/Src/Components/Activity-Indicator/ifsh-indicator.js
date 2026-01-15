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
        <View style={[Styles.flexOne, Styles.center, Styles.fullWidth]}>
            <View style={[Styles.height258, Styles.Width162, Styles.center, props.type == 2 ? [Styles.backgroundColorMilkWhite] : [Styles.backgroundColorWhite]]}>
                <Image source={props.type == 2 ? require('../../../Assets/images/ifsh-loading-milk-white.gif') : require('../../../Assets/images/ifsh-loading.gif')}
                    resizeMode={'cover'}
                    style={[Styles.height153, Styles.Width153]} />
                <View style={[Styles.width100, Styles.height80, Styles.position, Styles.right0, Styles.bottom0, props.type == 2 ? [Styles.backgroundColorMilkWhite] : [Styles.backgroundColorWhite]]} />
            </View>
        </View>
    )
}