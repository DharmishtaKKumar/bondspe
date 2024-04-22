
/*
 * File: score-card.js
 * Description:  select or rate score
 * Author URL: https://evoqins.com
 * Integration: NA
 * Version:V1.1
*/

import React, { memo, useEffect, useState } from 'react';
import { TouchableOpacity, View, ImageBackground, Text } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

// const DATA = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export default memo(RateCard);
function RateCard(props) {

    // const TotalSteps = props.totalStep;
    // const CurrentSteps = props.currentStep;
    const [selectedItem, setSelectedItem] = useState(props.selected);
    const [data, setData] = useState(props.data);
    const [defaultRange, setDefaultRange] = useState(props.defaultValue);


    useEffect(() => {
        setData(props.data);
    }, [props.data])

    useEffect(() => {
        if (props.selected != selectedItem) {
            setSelectedItem(props.selected);
        }
    }, [props.selected]);

    useEffect(() => {
        setDefaultRange(props.defaultValue);
    }, [props.defaultValue]);

    // callback function to 
    const _onSelect = (item) => {
        props.onSelectScore(item);
    }

    return (
        <View style={[Styles.flexOne, Styles.alignItemsFlexEnd, props.enableHorizontalMargin && Styles.marginHorizontal16]}>
            {
                (props.label) &&
                <View style={[Styles.fullWidth, Styles.marginBottom16]}>
                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                        {props.label}
                    </Text>
                </View>
            }
            <View style={[Styles.fullWidth, Styles.row, Styles.borderRadius16, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.paddingVertical8, Styles.backgroundColorDarkGrey, Styles.overFlow]}>
                {
                    data != undefined && data.map((item, index) => {
                        return (

                            (selectedItem?.answer_id == undefined) ?

                                <TouchableOpacity key={index}
                                    style={[Styles.height24, Styles.Width28, Styles.center, (defaultRange === item?.answer_id) ? [Styles.backgroundColorLightViolet, Styles.borderRadius6, Styles.center] : [Styles.backgroundTransparent]]}
                                    activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _onSelect(item)}>
                                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.textAlignCenter, (selectedItem?.answer_id == item?.answer_id) ? [Styles.colorBlue, Styles.poppinsSemiBold] : [Styles.colorOrngoonGreen, Styles.poppinsMedium]]}>
                                        {item.answer}
                                    </Text>

                                </TouchableOpacity>
                                :
                                <TouchableOpacity key={index}
                                    style={[Styles.height24, Styles.Width28, Styles.center,
                                    (selectedItem?.answer_id === item?.answer_id) ? [Styles.backgroundColorLightViolet, Styles.borderRadius6, Styles.center] : [Styles.backgroundTransparent]]}
                                    activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _onSelect(item)}>
                                    <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.textAlignCenter, (selectedItem?.answer_id == item?.answer_id) ? [Styles.colorBlue, Styles.poppinsSemiBold] : [Styles.colorOrngoonGreen, Styles.poppinsMedium]]}>
                                        {item.answer}
                                    </Text>

                                </TouchableOpacity>

                        );
                    })
                }
            </View>

            {/* bottom label */}
            <View style={[Styles.fullWidth, Styles.row, Styles.spaceBetween, Styles.marginTop8]}>
                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                    Low-risk, Low- returns
                </Text>

                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                    High-risk, High-returns
                </Text>
            </View>
        </View>
    )
}