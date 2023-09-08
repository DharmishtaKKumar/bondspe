/*
 *   File : radio-group.js
 *   Author URI : https://evoqins.com
 *   Description : radio group component
 *   Integrations : NA
 *   Version : v1.1
 */

import React from "react";
import { View, Image, Text } from 'react-native'


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { TouchableOpacity } from "react-native-gesture-handler";


export default function RadioGroup(props) {

    // handle radio button selection

    function _handleSelection(id) {
        props.onSelectItem(id);
    }

    return (
        <View style={[Styles.marginTop16,Styles.paddingHorizontal16]}>
            {
                (props.label) &&
                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                    {props.label}
                </Text>
            }
            <View style={[Styles.row]}>
                {
                    props.data.map((item, index) => {
                        return (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => { _handleSelection(item.id) }}
                                style={[Styles.row, Styles.alignItemsCenter,Styles.marginRight16]}>
                                <Icon name={(props.selectedItem == item.id) ? 'radio-check' : 'radio-uncheck'}
                                    color={(props.selectedItem == item.id) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                    size={CONSTANTS.Width18} />
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.marginLeft6,(props.selectedItem == item.id) ? Styles.colorBlue : Styles.colorLiteLightGrey]}>
                                    {item.label}
                                </Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>

        </View>
    )
}