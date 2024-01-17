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
        console.log('data', data);
        // props.onValuesChange(data[0], props.type);
        props.onValuesChangeFixed(data[0], props.type)
        
    }

    const _handleValues = (vals) => {
        console.log('vals ??????????', vals);
        props.onValueVaries(vals[0]);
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
                onValueChanges={_handleValues}/>

            {/* min-max label */}
            {
                (props.showMinMaxLabel) &&
                <View style={[Styles.row, Styles.spaceBetween]}>
                    {/* min */}
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                        {props.min}
                    </Text>

                    {/* max */}
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                        {props.max}
                    </Text>
                </View>
            }
        </View>
    )
}