
/* 
    File: search-input.js
    Description: file for search input box 
    Author URI : https://evoqins.com
    Integration: react-native-autocomplete-input
    Version: V1.1
*/


import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import Autocomplete from 'react-native-autocomplete-input';

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function SearchInput(props) {

    //useState variables
    const [fundsData, setFundsData] = useState(props.list);
    

    useEffect(() => {
        setFundsData(props.list);
    }, [props.list]);

    // Function - handle query entered
    const _handleQuery = (val, disable_search) => {
        props.onChange(val, disable_search);
    };


    return (
        <View style={[Styles.marginTop16]}>
            <Autocomplete value={props.value}
                // hideResults={true}
                data={[]}
                placeholder='Search with fund name'
                placeholderTextColor={COLORS.LITE_GREY}
                inputContainerStyle={[Styles.borderRadius16]} 
                onChangeText={(val) => _handleQuery(val, false)}
                editable={props.editable}
                renderTextInput={(inputProps) => {
                    return (
                        <View style={[Styles.row, Styles.flexOne, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.borderColorTealishBlue, { width: CONSTANTS.Width - CONSTANTS.Width32 }]}>
                            <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter]}>

                                {/* search icon */}
                                <Icon name={'search-normal'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.LITE_GREY} />
                                
                                <TextInput {...inputProps}
                                    selectionColor={COLORS.LAVENDER_GREY}
                                    placeholderTextColor={COLORS.LAVENDER_GREY}
                                    cursorColor={COLORS.PRIMARY_COLOR}
                                    style={[Styles.height56, Styles.poppinsRegular, Styles.fontSize14, Styles.paddingLeft16,  Styles.colorBlack, { width: '82%', textAlign:'justify'}]} />
                            
                                <View>
                                    {
                                        (props.value != null && props.value.length != 0) &&
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                hitSlop={{
                                                    bottom: 10, left: 10,
                                                    right: 10, top: 10
                                                }}
                                                onPress={() => _handleQuery('', true)}>
                                                <Icon name={'close'}
                                                    size={CONSTANTS.Width24}
                                                    color={COLORS.BLACK}
                                                    style={[Styles.flexOne, Styles.marginLeft8, Styles.marginRight8]} />
                                            </TouchableOpacity>
                                    }
                                </View>
                            </View>
                        </View>
                    )
                }}
           />
        </View>
    )
}





