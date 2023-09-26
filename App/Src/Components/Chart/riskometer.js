
/* 
 * File : riskometer.js
 * Description : Gauge Chart
 * Author URI : https://evoqins.com
 * Integrations : "shipt/segmented-arc-for-react-native"
 * Version : v1.1
*/

import React, { useRef, memo, useState, useEffect, Fragment } from "react";
import { View, Text, Image, FlatList, TouchableOpacity, Pressable, ImageBackground } from 'react-native';
import { SegmentedArc } from '@shipt/segmented-arc-for-react-native';

const data1 = [
    {
        x: 1,
        y: 0
    },
    {
        x: 2,
        y: 15
    },
    {
        x: 3,
        y: 7
    },
    {
        x: 4,
        y: 6
    },
    {
        x: 5,
        y: 5
    },
    {
        x: 6,
        y: 16
    },
    {
        x: 7,
        y: 10
    },
    {
        x: 8,
        y: 19.6
    },
    {
        x: 9,
        y: 5
    },
    {
        x: 10,
        y: 6
    }
]

FILTERDATA = [
    {
        id: 1,
        period: '3M'
    },
    {
        id: 2,
        period: '6M'
    },
    {
        id: 3,
        period: '1Y'
    },
    {
        id: 4,
        period: '3Y'
    },
    {
        id: 5,
        period: '5Y'
    },
    {
        id: 6,
        period: 'All'
    },
    {
        id: 7,
        period: 'All'
    },
    {
        id: 8,
        period: 'All'
    },
    {
        id: 9,
        period: 'All'
    }
]

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default memo(RiskometerChart);
function RiskometerChart(props) {

    const [showArcRanges, setShowArcRanges] = useState(false);
    const [fillValue, setFillValue] = useState(80);

    const segments = [
      {
        scale: 0.4,
        // filledColor: '#6EC885',
        emptyColor: '#6EC885',
        data: { label: `${(fillValue/10)}` }
      },
      {
        scale: 0.3,
        // filledColor: '#F4D064',
        emptyColor: '#F4D064',
        data: { label: `${(fillValue/10)}` }
      },
      {
        scale: 0.3,
        // filledColor: '#D76A66',
        emptyColor: '#D76A66',
        data: { label: `${(fillValue/10)}` }
      },
      // {
      //   scale: 0.25,
      //   filledColor: '#6E73FF',
      //   emptyColor: '#F2F3F5',
      //   data: { label: 'Blue' }
      // }
    ];
  
    const ranges = ['10', '30'];
  
    const _handlePress = () => {
      setShowArcRanges(!showArcRanges);
    };
  
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ImageBackground style={[Styles.width328, Styles.fullHeight]}
          // source={require('../../../Assets/images/test-file.png')}
          resizeMode={'contain'}>
              <SegmentedArc
                segments={segments}
                fillValue={fillValue}
                isAnimated={true}
                radius={75}
                arcDegree={180}
                animationDelay={1000}
                emptyArcWidth={12}
                filledArcWidth={12}
                spaceBetweenSegments={11}
                // showArcRanges={showArcRanges}
                // ranges={ranges}
              >
              {metaData => (
                <Pressable onPress={_handlePress} style={{ alignItems: 'center' }}>
                  <Text style={{ fontSize: 35, paddingTop: 16 }}>{metaData.lastFilledSegment.data.label}</Text>
                  {/* <Text style={{ lineHeight: 80, fontSize: 24 }}>More info</Text> */}
                </Pressable>
              )}
            </SegmentedArc>
          </ImageBackground>
      </View>
    );
}