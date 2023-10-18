
/* File : area-chart.js
 * Description : area chart 
 * Author URI : https://evoqins.com
 * Integrations : react-native-responsive-linechart
 * Version : v1.1
*/

import React, { useRef, memo, useState, useEffect, Fragment } from "react";
import { View, Text, Image, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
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
import { ActivityIndicators } from "../Activity-Indicator";

export default memo(AreaChart);
function AreaChart(props) {

    // useRef variables
    const lineRef = useRef();

    //useState variables
    const [selectedTenure, setSelectedTenure] = useState(null);
    const [maxValue, setMaxValue] = useState('');
    const [minValue, setMinValue] = useState('');
    const [chartData, setChartData] = useState([]);
    const [isApiLoading, setApiLoading] = useState(props.apiLoading);
    const [data, setData] = useState(props.data);
    const [permissableX, setPermissableX] = useState(0);

    // console.log('chartdata......, ', data)

    // console.log('data', data)
    useEffect(() => {
        // console.log('this is props data :=>', props.data);
        let max_value = Math.max.apply(null, props.data);
        let min_value = Math.min.apply(null, props.data);
        // console.log('max_value ::=>', max_value);

        let data = props.data;
        let temp_array = [];
        for (let i = 0; i < data.length; i++) {
            temp_array.push({ 'x': i, 'y': data[i] });
        }
        // console.log('rempy areey', temp_array)
        setChartData(temp_array);
        // console.log('temp_array :=>', temp_array);
    }, [props.data]);


    // handle chart loading

    useEffect(() => {
        setApiLoading(props.apiLoading);
    }, [props.apiLoading])

    const _handleTenure = (id) => {
        props.handleFilter(id);
        setSelectedTenure(id);
        lineRef.current?.setTooltipIndex(0);
    }

    //the touching point on the graph
    const CustomToolTip = (tooltipProps) => {
        let { x, y } = tooltipProps.position;
        return (
            <View>
                <View style={[Styles.backgroundColorDarkestBlue, Styles.padding4, Styles.borderTopLeftRadius6, Styles.borderTopRightRadius6,Styles.borderBottomRightRadiu6, Styles.position, { top: tooltipProps.position.y - 30, left: tooltipProps.position.x +22 + permissableX }]}>
                    <Text style={[Styles.fontSize10, Styles.poppinsRegular, Styles.colorWhite]}>
                        NAV ₹{'256 (24 Jun ‘23) '}
                    </Text>
                </View>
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
        <View style={[Styles.height288, Styles.margin16, Styles.marginLeft16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>

            {
                (isApiLoading == true) ?
                    <ActivityIndicators />
                    :
                    <View>
                        <View style={[Styles.marginTop16, Styles.row, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                            <Text style={[Styles.fontSize24, Styles.lineHeight29, Styles.poppinsMedium, Styles.colorLiteGreen]}>
                                78.98%
                            </Text>
                            <View style={[Styles.paddingLeft8, Styles.alignSelfFlexEnd]}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                    3Y Returns
                                </Text>
                            </View>
                        </View>

                        <Fragment>
                            <Chart
                                data={chartData}
                                style={[Styles.height164, Styles.marginRight8]}
                                xDomain={{ min: 0, max: 10 }}
                                yDomain={{ min: 0, max: 20 }}
                                padding={{ left: 20, top: 10, bottom: 10, right: 10 }}
                                disableGestures={true}>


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

                                <Line data={chartData}
                                    smoothing={'cubic-spline'}
                                    ref={lineRef}
                                    theme={{
                                        stroke: { color: COLORS.BLUE, width: 2 },
                                        labels: { visible: false },
                                        ticks: { visible: false },
                                    }}
                                    initialTooltipIndex={0}
                                    tooltipComponent={<CustomToolTip />}
                                />
                            </Chart>

                        </Fragment>


                    </View>
            }

            <View style={[Styles.paddingVertical8, Styles.height52, Styles.marginHorizontal16, Styles.alignSelfCenter, Styles.backgroundColorWhite, Styles.borderRadius16, (isApiLoading) && Styles.marginBottom12]}>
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
                                    <Text style={[Styles.fontSize12, Styles.lineHeight17, Styles.textAlignCenter, Styles.paddingHorizontal12, selectedTenure == item.id ? [Styles.backgroundColorLightViolet] : [Styles.backgroundColorWhite], Styles.paddingVertical8, Styles.borderRadius8, Styles.poppinsRegular, Styles.colorBlack]}>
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