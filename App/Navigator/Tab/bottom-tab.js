
/*
 *   File : bottom-tab.js
 *   Author URI : https://evoqins.com
 *   Description : bottom tab file for app
 *   Integrations :
 *   Version : v1.1
 */

import React from 'react';
import { View, Text } from 'react-native';


// manual import
import { COLORS, CONSTANTS, Styles } from '../../Theme';
const ICONS = ['home', 'ranking', 'search-favorite', 'link-circle'];
const LABELS = ['Home', 'Life goals', 'Explore fund', 'Portfolio'];

export default function TabElement(props) {
    return (
        <View style={[Styles.alignItemsCenter,Styles.Width75,(props.isFocused) && Styles.borderTopWidth2, Styles.borderColorBlue]}>
            <Icon name={ICONS[props.index]}
                size={CONSTANTS.Width24}
                color={(props.isFocused) ? COLORS.BLUE : COLORS.BLACK}
                style={[Styles.marginTop14]} />

            {/* name */}

            <View style={[Styles.marginTop4]} >
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, (props.isFocused) ? Styles.colorBlue : Styles.colorLightBlack]}>
                    {LABELS[props.index]}
                </Text>
                {/* active dot */}
            </View>
        </View>

    )
}