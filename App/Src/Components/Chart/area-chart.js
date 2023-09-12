
/* File : area-chart.js
 * Description : area chart 
 * Author URI : https://evoqins.com
 * Integrations : react-native-responsive-linechart
 * Version : v1.1
*/

import React, { useRef, memo, useState, useEffect } from "react";
import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
import { Chart, VerticalAxis, HorizontalAxis, Line } from 'react-native-responsive-linechart'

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
        y: 3
    },
    {
        x: 8,
        y: 17
    },
    {
        x: 9,
        y: 21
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

export default memo(AreaChart);
function AreaChart(props) {

    const lineRef = useRef();
    const [selectedTenure, setSelectedTenure] = useState(null)

    useEffect(() => {
        if (props.selectedTenure == null) {
            setSelectedTenure(null)
            console.log('dcndcn')
        } else {
            console.log('entered')
            setSelectedTenure(FILTERDATA.id)
        }
        console.log('tenure', selectedTenure)
    })

    const _handleTenure = (id) => {
        console.log('handletenure')
        setSelectedTenure(id);
        lineRef.current?.setTooltipIndex(0);
    }

    const CustomToolTip = (tooltipProps) => {
        let { x, y } = tooltipProps.position;
        return (
            <View>
                <View style={[{ width: 6, height: 6, top: tooltipProps.position.y - 16, left: tooltipProps.position.x - 4 }]}>
                    <View style={[{ backgroundColor: 'transparent' }, Styles.solidBorder, Styles.borderTriangleWidth, Styles.borderTriangleColorTransparent, Styles.borderBottomColorRaisinBlack, { transform: [{ rotate: '180deg' }] }]} />
                </View>
                <Image source={require('../../../Assets/images/graph_point.png')}
                    style={[Styles.heightWidth16, Styles.position, { top: tooltipProps.position.y - 1, left: tooltipProps.position.x - -12 }]} />

                <View style={[{ borderLeftColor: 'blue', height: CONSTANTS.Width156, left: x + CONSTANTS.Width20, borderStyle: 'dashed' }, Styles.borderLeft1, Styles.position]} />
            </View>
        )
    }

    return (
        <View style={[Styles.height288, Styles.width328, Styles.marginLeft16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>

            <View style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.paddingBottom20]}>
                <Text style={[Styles.fontSize24, Styles.lineHeight29, Styles.poppinsMedium, Styles.colorLiteGreen]}>
                    78.98%
                </Text>
                <View style={[Styles.paddingLeft8, Styles.paddingTop4]}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                        3Y Returns
                    </Text>
                </View>


            </View>

            <View style={[]}>
                <Chart
                    style={[Styles.width312, Styles.height164]}
                    xDomain={{ min: 0, max: 10 }}
                    yDomain={{ min: 0, max: 20 }}
                    padding={{ left: 20, top: 10, bottom: 10, right: 10 }}>


                    <VerticalAxis
                        theme={{
                            axis: {
                                stroke: { color: COLORS.LIGHT_GREYISH, width: 1 }
                            },
                            labels: { visible: false },
                            ticks: { visible: false },

                        }}
                    />

                    <HorizontalAxis
                        tickCount={7}
                        theme={{
                            axis: {
                                stroke: { color: COLORS.LIGHT_GREYISH, width: 1 }
                            },
                            labels: { visible: false },
                            ticks: { visible: false },
                            grid: {
                                stroke: { color: COLORS.LIGHT_GREYISH, width: 1, dashArray: [5] }
                            }
                        }}
                    />

                    <Line data={data1}
                        smoothing={'cubic-spline'}
                        ref={lineRef}
                        theme={{
                            stroke: { color: COLORS.BLUE, width: 2 },
                            // scatter: {
                            //     selected: { width: 1, height: 100, rx: 8, color: COLORS.BLUE, dashArray: [7]},
                            // },

                            labels: { visible: false },
                            ticks: { visible: false },
                        }}
                        initialTooltipIndex={0}
                        tooltipComponent={<CustomToolTip />}
                    />
                </Chart>

            </View>

            <View style={[Styles.paddingVertical8, Styles.height52, Styles.width296, Styles.alignSelfCenter, Styles.backgroundColorWhite, Styles.borderRadius16]}>
                <FlatList data={FILTERDATA}
                    horizontal={true}
                    keyExtractor={(item, i) => `key-${i}`}
                    contentContainerStyle={[Styles.paddingHorizontal10]}
                    renderItem={({ item, index }) => {
                        return (
                            <TouchableOpacity style={[Styles.row]}
                                activeOpacity={CONSTANTS.activeOpacity}
                                hitSlop={Styles.hitSlop5}
                                onPress={() => _handleTenure(item.id)}>
                                <View style={[Styles.marginRight16, Styles.borderRadius8]}>
                                    <Text style={[Styles.fontSize12, Styles.lineHeight17, Styles.textAlignCenter, Styles.paddingHorizontal12, selectedTenure == null ? [Styles.backgroundColorWhite] : [Styles.backgroundColorLightViolet], Styles.paddingVertical8, Styles.borderRadius8, Styles.poppinsRegular, Styles.colorBlack]}>
                                        {item.period}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        )
                    }} />
            </View>

        </View>

    )
}