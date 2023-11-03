
/* 
 * File : riskometer.js
 * Description : Gauge Chart
 * Author URI : https://evoqins.com
 * Integrations : "shipt/segmented-arc-for-react-native"
 * Version : v1.1
*/

import React, {  memo, useState, useEffect, Fragment } from "react";
import { View, Text, Image,Pressable } from 'react-native';
import { SegmentedArc } from './guage-chart';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default memo(RiskometerChart);
function RiskometerChart(props) {
    
    // useState variable
    const [fillValue, setFillValue] = useState(props.value);

    const SEGMENTS_DATA = props.data;

    useEffect(() => {
        let value_fill= props.value;

        if (value_fill != fillValue) {
            setFillValue(value_fill);
        };
    },[props.value])

    return (
        <View style={[{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }, (props.containerStyle) && [props.containerStyle]]}>
            <SegmentedArc
                segments={SEGMENTS_DATA}
                fillValue={fillValue*10}
                isAnimated={true}
                radius={83}
                arcDegree={178}
                animationDelay={800}
                emptyArcWidth={CONSTANTS.Width12}
                filledArcWidth={CONSTANTS.Width12}
                spaceBetweenSegments={CONSTANTS.Width10} >
                    {metaData => (
                        <Pressable style={{ flexGrow: 1, justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize35, Styles.lineHeight48, Styles.colorBlack]}>{parseInt(metaData.fillValue/10)}</Text>
                        </Pressable>
                    )}
            </SegmentedArc>

            <View style={[Styles.position, Styles.bottomMinus10]}>
                <Image style={[Styles.height74, Styles.Width134, Styles.alignItemsCenter, Styles.paddingBottom24, Styles.justifyCenter]}
                    source={require('../../../Assets/images/guage-chart-bg.png')}
                    resizeMode={'contain'} />
            </View>
        </View>
    );
}