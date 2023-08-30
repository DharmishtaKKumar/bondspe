

/*
 *   File : header.js
 *   Author URI : https://evoqins.com
 *   Description : tab header file for app
 *   Integrations :
 *   Version : v1.1
 */

import React from 'react';
import { View, Text } from 'react-native';
import { COLORS, CONSTANTS, Styles } from '../../Theme';
const ICONS = ['home', 'wallet_new', 'graph', 'user'];
const ICONS_FILL = ['home-fill', 'wallet-fill', 'graph-fill', 'user-fill',];
const LABELS = ['Home', 'Life goals', 'Explore fund', 'Portfolio'];

export default function TabElement(props) {
    return (
        <View >
            {
                <View style={[Styles.alignItemsCenter, (props.isFocused) && Styles.borderTopWidth2, Styles.borderColorBlue]}>
                    <Icon name={ICONS_FILL[props.index]}
                        size={CONSTANTS.Width24}
                        color={COLORS.BLACK} 
                        style={[Styles.marginTop14]}/>

                    {/* name */}

                    <View style={[Styles.marginTop4]} >
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, (props.isFocused) ? Styles.colorBlue : Styles.colorLightBlack]}>
                            {LABELS[props.index]}
                        </Text>
                        {/* active dot */}
                    </View>
                </View>
            }
        </View>
    )
}