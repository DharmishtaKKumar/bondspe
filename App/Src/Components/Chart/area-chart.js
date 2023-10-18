
/* File : area-chart.js
 * Description : area chart 
 * Author URI : https://evoqins.com
 * Integrations : react-native-responsive-linechart
 * Version : v1.1
*/

import React, { useRef, memo, useState, useEffect, Fragment } from "react";
import { View, Text, Image, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Chart, VerticalAxis, HorizontalAxis, Line } from 'react-native-responsive-linechart'

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { ActivityIndicators } from "../Activity-Indicator";

const FILTER_DATA = [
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

export default memo(AreaChart);
function AreaChart(props) {

    // useRef variables
    const lineRef = useRef();

    //useState variables
    const [periods, setPeriods] = useState(props.periods.fund_perf_filters);
    const [returns, setReturns] = useState(props.periods);
    const [selectedPeriod, setSelectedPeriod] = useState(props.periods.fund_perf_filters[0].period);
    const [chartData, setChartData] = useState([]);
    const [isApiLoading, setApiLoading] = useState(true);
    const [permissableX, setPermissableX] = useState(0);
    const [labels, setLabel] = useState(props.labels);


    useEffect(() => {
        setSelectedPeriod(props.periods.fund_perf_filters)

    }, []);

    useEffect(() => {
        let data = props.data;
        let temp_array = [];
        for (let i = 0; i < data.length; i++) {
            temp_array.push({ 'x': i, 'y': data[i] });
        }
        setChartData(temp_array);
        setApiLoading(false)
    }, [props.data]);

    // handle chart loading
    // useEffect(() => {
    //     setApiLoading(props.apiLoading);
    // }, [props.apiLoading]);

    const _handleTenure = (id) => {
        props.handleFilter(id);
        setSelectedPeriod(id);
        lineRef.current?.setTooltipIndex(0);
    }

    //the touching point on the graph
    const CustomToolTip = (tooltip_props) => {
        let { x, y } = tooltip_props.position;
        let selected_index = tooltip_props.value.x;
        let nav_date = labels[selected_index];
        let nav = tooltip_props.value.y;
        // console.log(tooltip_props.position)

        return (
            <View>
                <View style={[Styles.backgroundColorDarkestBlue, Styles.padding4, Styles.borderTopLeftRadius6, Styles.borderTopRightRadius6, Styles.borderBottomRightRadiu6, Styles.position, {
                    top: tooltip_props.position.y - 30,
                    left: (tooltip_props.position.x) > 192 ? 192 : tooltip_props.position.x + 22 + permissableX
                }
                ]}>
                    <Text style={[Styles.fontSize10, Styles.interRegular, Styles.colorWhite]}>
                        NAV ₹ {nav.toFixed(3)}{' '}{nav_date}
                    </Text>
                </View>

                <View style={[{ width: 6, height: 6, top: tooltip_props.position.y - 16, left: tooltip_props.position.x - 4 }]}>
                    <View style={[{ backgroundColor: 'transparent' }, Styles.solidBorder, Styles.borderTriangleWidth, Styles.borderTriangleColorTransparent, Styles.borderBottomColorRaisinBlack, { transform: [{ rotate: '180deg' }] }]} />
                </View>
                <Image source={require('../../../Assets/images/graph_point.png')}
                    style={[Styles.heightWidth16, Styles.position, { top: tooltip_props.position.y - 1, left: tooltip_props.position.x - -12 }]} />

                <View style={[{ borderLeftColor: COLORS.PRIMARY_COLOR, height: CONSTANTS.Width156, left: x + CONSTANTS.Width20, borderStyle: 'dashed' }, Styles.borderLeft1, Styles.position]} />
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
                                {returns.returns_percentage}
                            </Text>
                            <View style={[Styles.paddingLeft8, Styles.alignSelfFlexEnd]}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                    3Y Returns
                                </Text>
                            </View>
                        </View>

                        <Fragment>
                            <Chart data={chartData}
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
                <FlatList data={periods}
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
                                    <Text style={[Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack, Styles.textAlignCenter, Styles.paddingHorizontal12, selectedPeriod == item.id ? [Styles.backgroundColorLightViolet] : [Styles.backgroundColorWhite], Styles.paddingVertical8, Styles.borderRadius8, Styles.poppinsRegular]}>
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