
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
    const [isActive, setIsActive] = useState(false);
    const [type, setType] = useState(props.type);

    useEffect(() => {
        setChip(props.chip);
        // console.log('props.chip :=>', chip);
        setType(props.type);
    }, [props.chip]);

    useEffect(() => {
        let is_active = props.selections.includes(props.type ==1 ? chip.amc_code : chip.id);
        // console.log('is_active ::=>', props.selections);
        setIsActive(is_active);

        // console.log('chip.amc_code', chip.amc_code)
    }, [props.selections])

    const _selectChip = (id) => {
        // console.log('chip.amc_code', chip.amc_code)
        props.onSelect( props.type == 1 ? chip.amc_code : id, isActive, type);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => _selectChip(chip.id)}
            style={[Styles.borderRadius16, Styles.paddingVertical2, Styles.marginTop6, Styles.paddingHorizontal10, (props.type == 1) ? [Styles.marginRight16] : [Styles.marginRight8], isActive == true ? [Styles.backgroundColorLightViolet] : [Styles.backgroundColorDarkGrey]]}>
            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey, isActive == true ? [Styles.colorBlue] : [Styles.colorDarkishGrey]]}>
                {chip.name}
            </Text>
        </TouchableOpacity>
    )
};
