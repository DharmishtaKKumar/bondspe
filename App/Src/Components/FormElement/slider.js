/*
 *   File : slider.js
 *   Author URI : https://evoqins.com
 *   Description : slider component
 *   Integrations : @ptomasroos/react-native-multi-slider
 *   Version : v1.1
 */

import React, { memo, useEffect } from "react";
import { View, Image, Text } from 'react-native'
import MultiSlider from "@ptomasroos/react-native-multi-slider";

// manual imports
import { Styles } from "../../../Theme";



export default memo(Slider);
function Slider(props) {

    // handling slider
    const _handleSlider = (data) => {
        props.onValuesChange(data[0], props.type);
    }

    //handling change value
    const _handleOnChange = (changeValue) => {
        props.onValueVaries(changeValue[0], props.type);
    }


    // custom marker of slider
    const CustomMarker = () => {
        return (
            <View style={[Styles.heightWidth24, (props.max == props.values) && Styles.marginRight44]}>
                <Image source={require('../../../Assets/images/knob.png')}
                    defaultSource={require('../../../Assets/images/knob.png')}
                    style={[{ height: '100%', width: '100%' }]}
                    resizeMode='contain' />
            </View>
        )
    }

    return (
        <View style={[Styles.marginTop16]}>
            <MultiSlider min={props.min}
                max={props.max}
                values={props.values}
                sliderLength={props.sliderLength}
                allowOverlap={true}
                isMarkersSeparated={false}
                trackStyle={[Styles.height2]}
                selectedStyle={[Styles.backgroundColorBlue]}
                unselectedStyle={[Styles.backgroundColorPeriwinkle]}
                step={props.step}
                markerOffsetY={12}
                markerOffsetX={24}
                containerStyle={[Styles.height34]}
                markerContainerStyle={[Styles.heightWidth24]}
                customMarker={CustomMarker}
                onValuesChangeFinish={_handleSlider}
                onValuesChange={_handleOnChange} />

            {/* min-max label */}
            {
                (props.showMinMaxLabel) &&
                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom8]}>
                    {/* min */}
                    <View style={[Styles.row, Styles.paddingLeft2]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                            {props.min}{props.minSuffices}
                        </Text>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                            {props.minSuffices}
                        </Text>
                    </View>

                    {/* max */}
                    <View style={[Styles.row]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                            {props.max}
                        </Text>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                            {props.maxSuffices}
                        </Text>
                    </View>
                </View>
            }
        </View>
    )
}