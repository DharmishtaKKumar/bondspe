/* 
    File: search-input.js
    Description: file for search input box 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useState } from "react";
import { View, Text, SafeAreaView } from "react-native";
import Autocomplete from 'react-native-autocomplete-input';

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import CustomTextInput from "./text-input";


export default function SearchInput(props) {

    const [fundsData, setFundsData] = useState([]);


    const _handleQuery = (val) => {
        props.onChange(val);
    }

    return (
        <SafeAreaView >
            <Autocomplete value={props.value}
                data={fundsData}
                onChangeText={(val) => _handleQuery(val)}
                renderTextInput={(inputProps) => {
                    return (
                        <View style={[Styles.row, Styles.padding16,Styles.height123, Styles.spaceBetween, Styles.borderWidth1, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.borderColorTealishBlue, Styles.backgroundColorMilkWhite, { width: CONSTANTS.Width - CONSTANTS.Width32 }]}>
                            <View style={[Styles.row, Styles.alignItemsCenter]}>

                                {/* search icon */}
                                <View>
                                    <Icon name={'search-input'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.LIGHT_SILVER} />
                                </View>
                                <CustomTextInput {...inputProps}
                                    cursorColor={COLORS.PRIMARY_COLOR}
                                    style={[Styles.height56, Styles.manropeRegular,Styles.backgroundColorJungleGreen, Styles.fontSize14, Styles.fullWidth80]} />
                            </View>

                        </View>
                    )
                }}
                placeholder='Search with fund name '
                placeholderTextColor={COLORS.LIGHT_SILVER}
                inputContainerStyle={[Styles.borderWidth1, Styles.borderRadius16, Styles.alignItemsCenter, Styles.backgroundColorJungleGreen, Styles.height123]}
            />
        </SafeAreaView>
    )
}


