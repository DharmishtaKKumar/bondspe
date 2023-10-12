/*
 *   File : radio-group.js
 *   Author URI : https://evoqins.com
 *   Description : radio group component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, FlatList } from 'react-native'


// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";


export default function RadioGroup(props) {

    // useState variable
    const [type, setType] = useState(props.type);

    useEffect(() => {
        setType(props.type);
    }, [props.type])

    // handle radio button selection
    function _handleSelection(id) {
        props.onSelectItem(id, type);
    }

    return (
        // <View style={[Styles.paddingHorizontal16,Styles.marginBottom16]}>
        <View style={[Styles.paddingHorizontal16, Styles.marginTop16, [props.wrapperStyle && props.wrapperStyle], (props.hasPrefix) && Styles.row]}>

            {   // for showing prefix value for label
                (props.hasPrefix) &&
                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                    {props.prefixValue}
                </Text>
            }

            <View style={[Styles.flexOne]}>
                {
                    (props.label) &&
                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, (props.addMargin) && Styles.marginBottom8]}>
                        {props.label}
                    </Text>
                }
                {/* <View style={[Styles.row]}> */}
                <FlatList data={props.data}
                    keyExtractor={(item, index) => `radio-${index}`}
                    horizontal={!props.numColumns}
                    numColumns={props.numColumns && props.numColumns}
                    keyboardShouldPersistTaps= {'always'}
                    contentContainerStyle={[props.containerStyle && props.containerStyle]}
                    renderItem={({ item }) => {
                        return (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.alignItemsCenter, Styles.marginRight16, [props.itemStyle && props.itemStyle]]}
                                onPress={() => { _handleSelection((props.itemLabel) ? item : item.id) }}>
                                    <Icon name={(props.selectedItem == [props.itemid ? item[props.itemid] : item.id]) ? 'active-radio' : 'radio'}
                                        color={(props.selectedItem == [props.itemid ? item[props.itemid] : item.id]) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                        size={CONSTANTS.Width18} />
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight19, Styles.marginLeft6, [props.textStyle && props.textStyle], (props.selectedItem == [props.itemid ? item[props.itemid] : item.id]) ? Styles.colorBlue : Styles.colorLiteLightGrey]}>
                                        {props.itemLabel ? item[props.itemLabel] : item.label}
                                    </Text>
                            </TouchableOpacity>
                        )
                    }} />
            </View>

        </View>
    )
}