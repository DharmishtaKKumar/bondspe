/* File : area-chart.js
 * Description : area chart 
 * Author URI : https://evoqins.com
 * Integrations : react-native-responsive-linechart
 * Version : v1.1
*/

import React, { useRef, memo, useState, useEffect, Fragment } from "react";
import { View, Text, Image, StyleSheet, Platform, } from 'react-native';
import { Chart, VerticalAxis, HorizontalAxis, Line, Area } from 'react-native-responsive-linechart';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { ActivityIndicators } from "../Activity-Indicator";

export default memo(AreaChart);
function AreaChart(props) {

    // useRef variables
    const lineRef = useRef();

    //useState variables
    const [returns, setReturns] = useState(0);
    const [selectedPeriod, setSelectedPeriod] = useState(props.filterId);
    const [chartData, setChartData] = useState([]);
    const [isApiLoading, setApiLoading] = useState(props.apiLoading);
    const [showEmptyLabel, setShowEmptyLabel] = useState(false);
    const [permissableX, setPermissableX] = useState(0);
    const [labels, setLabel] = useState(props.labels ? props.labels : []);
    const [yaxis, setYaxisMax] = useState(0);
    const [tenure, setTenure] = useState('');

    useEffect(() => {
        setSelectedPeriod(props.filterId);
        let selected_tenure = props.periods.fund_perf_filters.findIndex(
            (item) => item.filter_type == props.filterId);
        if (selected_tenure != -1) {
            setTenure(props.periods.fund_perf_filters[selected_tenure].period);
            setReturns(props.periods.trailing_returns[selected_tenure].fund);
        }
    }, [props.filterId]);

    useEffect(() => {
        setApiLoading(props.chartLoading)
    }, [props.chartLoading])

    useEffect(() => {
        setApiLoading(true);
        let data = props.data ? props.data : [];
        let temp_array = [];

        if (data.length > 2) {
            for (let i = 0; i < data.length; i++) {
                temp_array.push({ 'x': i, 'y': data[i] });
            }
            setChartData([...temp_array]);
            setApiLoading(false)
            setYaxisMax(props.data.reduce((a, b) => Math.max(a, b), 0));
        } else {
            setApiLoading(false)
        }

    }, [props.data]);

    useEffect(() => {

        // avoide false triggering of empty data label
        if (chartData.length < 3 && isApiLoading == false) {
            setTimeout(() => {
                setShowEmptyLabel(true);
            }, 100);
        }
    }, [chartData, isApiLoading]);

    const _handleTenure = (item) => {
        if (item.filter_type != selectedPeriod) {
            setApiLoading(true);
            props.handleFilter(item.filter_type);
            setSelectedPeriod(item.filter_type);
            lineRef.current?.setTooltipIndex(0);
        }
    }

    //the touching point on the graph
    const CustomToolTip = (tooltip_props) => {
        let x = tooltip_props?.position?.x ?? 0;
        let y = tooltip_props?.position?.y ?? 0;
        let selected_index = tooltip_props?.value?.x;
        let nav_date = labels[selected_index];
        let nav = tooltip_props?.value?.y;

        return (
            <View>
                <View style={[Styles.backgroundColorDarkestBlue, Styles.padding4, Styles.borderTopLeftRadius6, Styles.borderTopRightRadius6, Styles.borderBottomRightRadiu6, Styles.position, {
                    top: tooltip_props?.position?.y - 30,
                    left: (tooltip_props?.position?.x) > CONSTANTS.Width192 ? CONSTANTS.Width210 : tooltip_props?.position?.x + 22 + permissableX
                }
                ]}>
                    <Text style={[Styles.fontSize10, Styles.interRegular, Styles.colorWhite]}>
                        NAV ₹ {nav.toFixed(3)}{' '}({nav_date})
                    </Text>
                </View>

                <View style={[{ width: 6, height: 6, top: tooltip_props?.position?.y - 2, left: tooltip_props?.position?.x - 4 }]}>
                    <View style={[{ backgroundColor: 'transparent' }, Styles.solidBorder, Styles.borderTriangleWidth, Styles.borderTriangleColorTransparent, { transform: [{ rotate: '180deg' }] }]} />
                </View>
                <Image source={require('../../../Assets/images/graph_point.png')}
                    style={[Styles.heightWidth16, Styles.position, { top: tooltip_props?.position?.y - 1, left: tooltip_props?.position?.x - -12 }]} />

                {/* <View style={[Styles.position, { borderLeftColor: COLORS.PRIMARY_COLOR, height: CONSTANTS.Width156, left: x + CONSTANTS.Width20, borderStyle: 'dashed' }, Styles.borderLeft1, Styles.position]} /> */}
                <View style={[Styles.position, { height: CONSTANTS.Width156, width: StyleSheet.hairlineWidth, overflow: 'hidden', left: x + (Platform.OS == 'ios' ? CONSTANTS.Width19 : CONSTANTS.Width19) }]}>
                    {
                        Array.from({ length: 100 }, (_, index) => (
                            <View style={[Styles.backgroundColorPrimary, Styles.marginBottom2, { height: CONSTANTS.Width2, width: StyleSheet.hairlineWidth }]} />
                        ))
                    }
                </View>
            </View>
        )
    }

    return (
        <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.height226]}>
            {
                (isApiLoading == true) ?
                    <ActivityIndicators />
                    : (chartData?.length < 3) ?
                        <View style={[Styles.height226, Styles.center, Styles.alignItemsCenter]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorGreyishBrown]}>
                                {showEmptyLabel ? 'No Data Available' : null}
                            </Text>
                        </View>
                    :
                    <View>
                        <View style={[Styles.marginTop16, Styles.row, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                            <Text style={[Styles.fontSize24, Styles.lineHeight29, Styles.poppinsMedium, (returns > 0) ? Styles.colorLiteGreen : Styles.colorRed]}>
                                {returns?.toFixed(2)}%
                            </Text>
                            <View style={[Styles.paddingLeft8, Styles.alignSelfFlexEnd]}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                    {tenure} CAGR
                                </Text>
                            </View>
                        </View>

                        <Fragment>
                            <Chart data={chartData}
                                style={[Styles.height164, Styles.marginRight8]}
                                xDomain={{ min: 0, max: (labels.length - 1) }}
                                yDomain={{ min: 0, max: yaxis + yaxis * 0.1 }}
                                padding={{ left: 20, top: 10, bottom: 10, right: 10 }}
                                disableGestures={true}>

                                <VerticalAxis
                                    theme={{
                                        axis: {
                                            stroke: { color: COLORS.LIGHT_GREYISH, width: 1 }
                                        },
                                        labels: { visible: false },
                                        ticks: { visible: false },

                                    }} />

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
                                <Area smoothing={'cubic-spline'}
                                    theme={{
                                        gradient: {
                                            from: { color: COLORS.BLUE, opacity: 0.5 },
                                            to: { color: COLORS.BLUE, opacity: 0 }
                                        }
                                    }} />
                            </Chart>

                        </Fragment>


                    </View>
            }
        </View>
    )
}