
/* File : area-chart.js
 * Description : area chart 
 * Author URI : https://evoqins.com
 * Integrations : react-native-responsive-linechart
 * Version : v1.1
*/

import React, { useState, useRef, useEffect, memo } from "react";
import { View, Text, Image, FlatList, Fragment, TouchableOpacity } from 'react-native';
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
        period: 'ALL'
    }


]

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default memo(AreaChart);
function AreaChart(props) {

    const lineRef = useRef();

    //useState variables

    const [filterData, setFilterData] = useState('cbdhcbdh');
    const [xMax, setXMax] = useState(null);
    const [yMax, setYMax] = useState(null);
    const [permissableX, setPermissableX] = useState(0);
    const [tenureCode, setTenureCode] = useState('5');


    const _handleTenure = (item) => {
        props.handleFilter(item.filter_type);
        lineRef.current?.setTooltipIndex(0);
    }

    const CustomToolTip = (tooltipProps) => {
        var leftSpace = 32;     // leftside empty space
        var leftRigthSpace = 64 + leftSpace;     // empty space on both sides
        var fullWidth = 360;    // fullwidth 
        if (tooltipProps.position.x < leftSpace) {
            let moveToRight = leftSpace - tooltipProps.position.x;   // checking if the tooltip is crossing the graph or not, if yes adding extra poition left to the Tooltip component
            setPermissableX(moveToRight);
        } else if (tooltipProps.position.x + leftRigthSpace > fullWidth) {
            let x = tooltipProps.position.x + leftRigthSpace + 16   // checking if the tooltip is crossing the graph or not, if yes removing extra poition left to the Tooltip component
            let moveToLeft = 360 - x;
            setPermissableX(moveToLeft);
        } else {
            setPermissableX(0);
        }
        return (
            <Fragment>

                {/* tooltip text with background */}
                <View style={[Styles.padding4, Styles.borderRadius4, Styles.position, { top: tooltipProps.position.y - 35, left: tooltipProps.position.x - 48 + permissableX }]}>
                    <Text style={[Styles.colorBlack]}>
                        tooltip
                        {/* NAV ₹{tooltipProps.value?.price} ({tooltipProps.value?.date}) */}
                    </Text>
                </View>

                {/* bottom arrow */}
                <View style={[{ width: 6, height: 6, top: tooltipProps.position.y - 16, left: tooltipProps.position.x - 4 }]}>
                    <View style={[{ backgroundColor: 'transparent' }, Styles.solidBorder, Styles.borderTriangleWidth, Styles.borderTriangleColorTransparent, Styles.borderBottomColorRaisinBlack, { transform: [{ rotate: '180deg' }] }]} />
                </View>

                {/* scatter dot image */}
                <Image source={require('../../../Assets/images/birla.png')}
                    style={[Styles.heightWidth16, Styles.position, { top: tooltipProps.position.y - 8, left: tooltipProps.position.x - 8 }]} />
            </Fragment>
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

            <View style={[Styles.paddingLeft16]}>
                <Chart
                    style={[Styles.width290, Styles.height164]}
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
                        tickCount={6}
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
                        }}
                        initialTooltipIndex={0}
                    // tooltipComponent={<CustomToolTip />} 
                    />
                </Chart>

            </View>

            <View style={[Styles.paddingTop16, Styles.height52, Styles.alignSelfCenter, Styles.backgroundColorWhite, Styles.borderRadius16]}>
                <FlatList data={FILTERDATA}
                    horizontal={true}
                    keyExtractor={(item, i) => `key-${i}`}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={[Styles.paddingHorizontal10]}
                    renderItem={({ item, index }) => {
                        return (
                            <TouchableOpacity style={[Styles.row]}
                                activeOpacity={CONSTANTS.activeOpacity}
                                disabled={props.loading}
                                hitSlop={Styles.hitSlop5}
                                onPress={() => _handleTenure(item)}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight17, Styles.paddingHorizontal12, Styles.poppinsRegular, Styles.colorBlack]}>
                                    {item.period}
                                </Text>
                            </TouchableOpacity>
                        )
                    }} />
            </View>

        </View>

    )
}