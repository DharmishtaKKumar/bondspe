/* 
    File: search-input.js
    Description: file for search input box 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useState } from "react";
import { View, Text , TouchableOpacity} from "react-native";
import Autocomplete from 'react-native-autocomplete-input';

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import CustomTextInput from "./text-input";


export default function SearchInput(props) {

    const [fundsData, setFundsData] = useState([]);


    const _handleQuery = (val) => {
        props.onChange(val);
    }

    const _handleFund = (id) => {
        props.onPressFund(id);
    }

    return (
        <View style={[Styles.paddingTop16]}>
            <Autocomplete
                value={props.value}
                onChangeText={(val) => _handleQuery(val)}
                data={fundsData}
                renderTextInput={(inputProps) => {
                    return (
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.borderWidth1, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.borderColorTealishBlue, Styles.backgroundColorMilkWhite, { width: CONSTANTS.Width - CONSTANTS.Width32 }]}>
                            <View style={[Styles.row, Styles.alignItemsCenter]}>

                                {/* search icon */}
                                <View>
                                    <Icon name={'search-input'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.LITE_GREY} />
                                </View>
                                <CustomTextInput {...inputProps}
                                    cursorColor={COLORS.PRIMARY_COLOR}
                                    style={[Styles.height56, Styles.paddingLeft16, Styles.poppinsRegular, Styles.colorBlack, Styles.fontSize14, { width: CONSTANTS.Width - CONSTANTS.Width32 }]} />
                            </View>

                            {
                                props.value != null && props.value.length != 0 &&
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleQuery('')}
                                    style={[Styles.paddingLeft19]}>
                                </TouchableOpacity>
                            }

                        </View>
                    )
                }}

                placeholder='Search with fund name'
                placeholderTextColor={COLORS.LIGHT_SILVER}
                inputContainerStyle={[Styles.borderWidth1, Styles.borderRadius16]}
                flatListProps={{
                    keyExtractor: (_, idx) => idx,
                    renderItem: ({ item, index }) => {
                        return (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleFund(item.mf_id)}>
                                <Text style={[Styles.manropeMedium, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack, index != fundsData.length - 1 && Styles.marginBottom16]}
                                    numberOfLines={2}>
                                        {fundslist}
                                </Text>
                            </TouchableOpacity>
                        )
                    },
                    overScrollMode: 'never',
                    showsVerticalScrollIndicator: false,
                    keyboardShouldPersistTaps: 'always'
                }}
            />
        </View>

        // <SafeAreaView >
        //     <Autocomplete value={props.value}
        //         data={fundsData}
        //         onChangeText={(val) => _handleQuery(val)}
        //         renderTextInput={(inputProps) => {
        //             return (
        //                 <View style={[Styles.row, Styles.padding16,Styles.height123, Styles.spaceBetween, Styles.borderWidth1, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.borderColorTealishBlue, Styles.backgroundColorMilkWhite, { width: CONSTANTS.Width - CONSTANTS.Width32 }]}>
        //                     <View style={[Styles.row, Styles.alignItemsCenter]}>

        //                         {/* search icon */}
        //                         <View>
        //                             <Icon name={'search-input'}
        //                                 size={CONSTANTS.Width24}
        //                                 color={COLORS.LIGHT_SILVER} />
        //                         </View>
        //                         <CustomTextInput {...inputProps}
        //                             cursorColor={COLORS.PRIMARY_COLOR}
        //                             style={[Styles.height56, Styles.manropeRegular,Styles.backgroundColorJungleGreen, Styles.fontSize14, Styles.fullWidth80]} />
        //                     </View>

        //                 </View>
        //             )
        //         }}
        //         placeholder='Search with fund name '
        //         placeholderTextColor={COLORS.LIGHT_SILVER}
        //         inputContainerStyle={[Styles.borderWidth1, Styles.borderRadius16, Styles.alignItemsCenter, Styles.backgroundColorJungleGreen, Styles.height123]}
        //     />
        // </SafeAreaView>
    )
}


