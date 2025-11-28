/* 
    File: fund-filter.js
    Description: fund filter modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity } from 'react-native';

//manual imports
import { CONSTANTS, Styles } from "../../../Theme";

// export default memo(FilterChip);
export default function FilterChip(props) {

    //useState variables
    const [chip, setChip] = useState(props.chip);
    const [isActive, setIsActive] = useState(false);
    const [type, setType] = useState(props.type);

    
    // initial chip data
    useEffect(() => {
        setChip(props.chip);
        setType(props.type);
    }, [props.chip]);

    // handle initial selection
    useEffect(() => {
        if (props.selections != null) {
            let is_active = props.selections.includes(props.type == 1 ? chip.amc_code : props.type == 2 ? chip.category_code : chip.id);
            setIsActive(is_active);
        }
    }, [props.selections]);

    // handle chip selection
    const _selectChip = (id) => {
        props.onSelect(props.type == 1 ? chip.amc_code : props.type == 2 ? chip.category_code : id, isActive, type);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => _selectChip(chip.id)}
            style={[Styles.borderRadius16, Styles.paddingVertical2, Styles.marginTop6, Styles.paddingHorizontal10, (props.type == 1 || props.type == 2) ? [Styles.marginRight16] : [Styles.marginRight8], isActive == true ? [Styles.backgroundColorLightViolet] : [Styles.backgroundColorDarkGrey]]}>
            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey, isActive == true ? [Styles.colorBlue] : [Styles.colorDarkishGrey], props.textStyle && props.textStyle]}>
                {/* {chip.name} - {chip.id} */}
                {chip.label ? chip.label : chip.name}
            </Text>
        </TouchableOpacity>
    )
};
