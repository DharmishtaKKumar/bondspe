/*
 *   File : nominee-radio-group.js
 *   Author URI : https://evoqins.com
 *   Description : nominee-radio group component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TouchableOpacity, FlatList } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(NomineeRadioGroup);
function NomineeRadioGroup(props) {

    // useState variable
    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);

    // initial set data
    useEffect(() => {

        console.log("props.selectedItem", props.selectedItem, props.data)
        setType(props.type);
        setData(props.data);
    }, [props.data, props.type]);

    // handle radio button selection
    function _handleSelection(id) {
        props.onSelectItem(id, type);
    }

    return (
        // <View style={[Styles.paddingHorizontal16,Styles.marginBottom16]}>
        <View style={[Styles.paddingHorizontal16,
            (props.addMargin == undefined) && Styles.marginTop16,
            [props.wrapperStyle && props.wrapperStyle], (props.hasPrefix) && Styles.row]}>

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
                <FlatList data={data}
                    keyExtractor={(item, index) => `radio-${index}`}
                    // horizontal={!props.numColumns}
                    bounces={false}
                    scrollEnabled={false} 
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    numColumns={props.numColumns && props.numColumns}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={[props.containerStyle && props.containerStyle]}
                    renderItem={({ item }) => {
                        let item_name = (props.itemLabel) ? item[props.itemLabel]    // (if) Label-name mentioned in'props.itemLabel' item-name will be item[props.itemLabel
                            : (item.display_name) ? item.display_name  // (else-if) "item" have 'display_name' then item-name will be "item.display_name"
                                : item.label;     // (else) "item.label"
                        let item_detail = (props.itemLabel) ? item : item.id;
                        let item_id = (props.itemid) ? item[props.itemid] : item.id;

                        return (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.alignItemsCenter, Styles.marginRight16, [props.itemStyle && props.itemStyle]]}
                                onPress={() => { _handleSelection(item_detail) }}>
                                <Icon name={((props.selectedItem == item_id) || (props.selectedItem == item.id)) ? 'active-radio' : 'radio'}
                                    color={((props.selectedItem == item_id) || (props.selectedItem == item.id)) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                    size={CONSTANTS.Width18} />
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight19, Styles.marginLeft6, [props.textStyle && props.textStyle], (props.selectedItem == item_id) ? Styles.colorBlue : Styles.colorLiteLightGrey]}>
                                    {item_name}
                                </Text>
                            </TouchableOpacity>
                        )
                    }} />
            </View>

        </View>
    )
}