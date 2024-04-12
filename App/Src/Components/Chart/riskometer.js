
/* 
 * File : riskometer.js
 * Description : Gauge Chart
 * Author URI : https://evoqins.com
 * Integrations : "shipt/segmented-arc-for-react-native"
 * Version : v1.1
*/

import React, { memo, useState, useEffect } from "react";
import { View, Text, Image, Pressable } from 'react-native';
import { SegmentedArc } from './guage-chart';

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";

// guage chart data
const GUAGE_CHART_DATA = [
    {
        scale: 0.40,
        filledColor: '#6EC885',
        emptyColor: '#6EC885',
        data: { label: `low` }
    },
    {
        scale: 0.30,
        filledColor: '#F4D064',
        emptyColor: '#F4D064',
        data: { label: `medium` }
    },
    {
        scale: 0.3,
        filledColor: '#D76A66',
        emptyColor: '#D76A66',
        data: { label: `high` }
    }
];

export default memo(RiskometerChart);
function RiskometerChart(props) {

    // useState variable
    const [fillValue, setFillValue] = useState(props.value);

    useEffect(() => {
        let value_fill = props.value;

        if (value_fill != fillValue) {
            setFillValue(value_fill);
        };
    }, [props.value])

    return (
        <View style={[{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }, (props.containerStyle) && [props.containerStyle]]}>
            <SegmentedArc segments={GUAGE_CHART_DATA}
                fillValue={fillValue * 10}
                isAnimated={true}
                radius={83}
                arcDegree={178}
                animationDelay={800}
                emptyArcWidth={CONSTANTS.Width12}
                filledArcWidth={CONSTANTS.Width12}
                spaceBetweenSegments={CONSTANTS.Width10} >
                {metaData => (
                    <Pressable style={{ flexGrow: 1, justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize35, Styles.lineHeight52, Styles.colorBlack]}>
                            {parseInt(metaData.fillValue / 10)}
                        </Text>
                    </Pressable>
                )}
            </SegmentedArc>

            <View style={[Styles.position, Styles.height80, Styles.Width130, Styles.center, { bottom: -CONSTANTS.Width17 }]}>
                <Image style={[Styles.fullHeight, Styles.fullWidth, Styles.paddingBottom24]}
                    source={require('../../../Assets/images/guage-chart-bg.png')}
                    resizeMode={'contain'} />
            </View>
        </View>
    );
}