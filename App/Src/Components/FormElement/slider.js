/*
 *   File : slider.js
 *   Author URI : https://evoqins.com
 *   Description : slider component
 *   Integrations : @ptomasroos/react-native-multi-slider
 *   Version : v1.1
 */

import React, { memo, useEffect } from "react";
import { View, Image, Text, Platform } from 'react-native'
import MultiSlider from "@ptomasroos/react-native-multi-slider";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";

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
            <View style={[{ height: 24, width: 24 }]}>
                <Image source={require('../../../Assets/images/knob.png')}
                    defaultSource={require('../../../Assets/images/knob.png')}
                    style={[{ height: '100%', width: '100%' }]}
                    resizeMode='contain' />
            </View>
        )
    }

    return (
        <View style={[Styles.marginTop16]}>
            <View style={[Styles.rowCenter]}>
                {/* {
                    (props.extraFrontLine) &&
                    <View style={[Styles.height2, Styles.backgroundColorBlue, { width: CONSTANTS.Width24, top: CONSTANTS.Width0, right: 0 }]} />
                } */}
                <MultiSlider min={props.min}
                    max={props.max}
                    values={props.values}
                    sliderLength={props.sliderLength}
                    allowOverlap={true}
                    isMarkersSeparated={false}
                    trackStyle={[{ height: 4 }]}
                    selectedStyle={[Styles.backgroundColorBlue]}
                    unselectedStyle={[Styles.backgroundColorPeriwinkle]}
                    step={props.step}
                    markerOffsetY={Platform.OS == 'android' ? CONSTANTS.Width12 : CONSTANTS.Width10}
                    markerOffsetX={Platform.OS == 'android' ? CONSTANTS.Width12 : CONSTANTS.Width10}
                    containerStyle={[Styles.height34]}
                    markerContainerStyle={[{ height: 24, width: 24 }]}
                    customMarker={CustomMarker}
                    onValuesChangeFinish={_handleSlider}
                    onValuesChange={_handleOnChange} />
                {/* {
                    (props.extraBackLine) &&
                    <View style={[Styles.height2, Styles.backgroundColorPeriwinkle, Styles.position, { width: CONSTANTS.Width24, top: CONSTANTS.Width16, right: 2 }]} />
                } */}
            </View>

            {/* min-max label */}
            {
                (props.showMinMaxLabel) &&
                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom8]}>
                    {/* min */}
                    <View style={[Styles.row, Styles.paddingLeft2]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                            {props.min}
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