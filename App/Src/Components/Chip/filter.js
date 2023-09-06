
/* 
    File: fund-filter.js
    Description: fund filter modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity } from 'react-native';

import { CONSTANTS, Styles } from "../../../Theme";

// export default memo(FilterChip);
export default function FilterChip(props) {

    //useState variables
    const [chip, setChip] = useState(props.chip);

    useEffect(() => {
        setChip(props.chip);
    }, [props.chip]);
    console.log('chip', chip)

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.borderRadius16, Styles.paddingVertical2, Styles.marginLeft16, Styles.paddingHorizontal10, Styles.marginRight8, Styles.backgroundColorDarkGrey]}>
            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                {chip.name}
            </Text>
        </TouchableOpacity>
    )
};