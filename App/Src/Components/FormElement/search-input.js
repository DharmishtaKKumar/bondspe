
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

    const _handleQuery = (val) => {
        props.onChange(val);
    }

    const _handleFund = (id) => {
        props.onPressFund(id);
    }

    return (
        <View style={[Styles.marginTop16]}>
            <Autocomplete value={props.value}
                data={[]}
                onChangeText={(val) => _handleQuery(val)}
                renderTextInput={(inputProps) => {
                    return (
                        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.borderColorTealishBlue, { width: CONSTANTS.Width - CONSTANTS.Width32 }]}>
                            <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter]}>

                                {/* search icon */}
                                {(props.value == null || props.value.length == 0) &&
                                    <Icon name={'search-normal'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.LITE_GREY} />
                                }


                                <TextInput {...inputProps}
                                    selectionColor={COLORS.LAVENDER_GREY}
                                    placeholderTextColor={COLORS.LAVENDER_GREY}
                                    cursorColor={COLORS.PRIMARY_COLOR}
                                    style={[Styles.height56, Styles.flexOne, Styles.poppinsRegular, Styles.fontSize14, Styles.paddingLeft16,Styles.colorBlack]} />
                            </View>
                            <View>
                                {
                                    (props.value != null && props.value.length != 0) &&
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handleQuery('')}
                                        style={[]}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.BLACK} />
                                    </TouchableOpacity>
                                }
                            </View>
                        </View>
                    )
                }}
                placeholder='Search with fund name'
                placeholderTextColor={COLORS.LITE_GREY}
                inputContainerStyle={[Styles.borderRadius16]}
                // flatListProps={{
                //     keyExtractor: (_, idx) => idx,
                //     renderItem: ({ item, index }) => {
                //         return (
                //             <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                //                 onPress={() => _handleFund(item.mf_id)}>
                //                 <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack, index != fundsData.length - 1 && Styles.marginBottom8]}
                //                     numberOfLines={2}>
                //                     {item.title}
                //                 </Text>
                //             </TouchableOpacity>
                //         )
                //     },
                //     style: [Styles.borderRadius8, Styles.borderWidth1, , Styles.marginTop8, Styles.maxHeightFull70],
                //     contentContainerStyle: [Styles.padding16, Styles.borderWidth1, Styles.borderRadius8, Styles.backgroundColorWhite],
                //     overScrollMode: 'never',
                //     showsVerticalScrollIndicator: false,
                //     keyboardShouldPersistTaps: 'always'
                // }} 
                />
        </View>
    )
}





