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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const ICONS = ['home', 'life-goals', 'explore-funds', 'portfolio'];
const LABELS = ['Home', 'Life goals', 'Explore fund', 'Portfolio'];

export default function TabElement(props) {
    const insets = useSafeAreaInsets();
    return (
        <View style={[Styles.alignItemsCenter,  { width: '100%', height: CONSTANTS.Width70, position: 'absolute', bottom:  - insets.bottom}]}>
            <View style={[Styles.height2, {width: '85%'}, Styles.backgroundColorBlue,(props.isFocused) ? Styles.opacity100 : Styles.opacity0]} />

            <Icon name={ICONS[props.index]}
                size={CONSTANTS.Width24}
                color={(props.isFocused) ? COLORS.BLUE : COLORS.BLACK}
                style={[Styles.marginTop12]} />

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