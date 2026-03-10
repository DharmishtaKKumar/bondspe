/* File : area-chart.js
 * Description : area chart
 * Author URI : https://evoqins.com
 * Integrations : react-native-gifted-charts
 * Version : v1.1
*/

import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { ActivityIndicators } from "../Activity-Indicator";

const AreaChart = (props) => {

  const [labels, setLabel] = useState(props.labels ? props.labels : []);
  const [chartData, setChartData] = useState([]);
  const [chartData2, setChartData2] = useState([]);

  const [minYAxis, setYaxisMin] = useState(0);
  const [returns, setReturns] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState(props.filterId);
  const [tenure, setTenure] = useState('');
  const [isApiLoading, setApiLoading] = useState(props.apiLoading);

  const screenWidth = CONSTANTS.Width328;
  const chartPadding = CONSTANTS.Width32;
  const chartWidth = screenWidth - chartPadding;

  const initialSpacing = CONSTANTS.Width4;
  const totalPoints = chartData.length;
  const spacing = totalPoints > 1 ? (chartWidth - initialSpacing) / (totalPoints - 1) : 0;

  useEffect(() => {
      setSelectedPeriod(props.filterId);
      let selected_tenure = props.periods.fund_perf_filters.findIndex(
        (item) => item.filter_type == props.filterId);
      if (selected_tenure != -1) {
        setTenure(props.periods.fund_perf_filters[selected_tenure].period);
        setReturns(props.periods.trailing_returns[selected_tenure].fund);
      }
  }, [props.filterId]);

  // Handle chart loading state
  useEffect(() => {
    setApiLoading(props.chartLoading ?? props.apiLoading);
  }, [props.chartLoading, props.apiLoading]);

  // Set Label Data
  useEffect(() => {
      setLabel(props.labels ?? []);
  }, [props.labels])

  // Parse chartData dynamically
  useEffect(() => {
      let data = props.data ? props.data : [];
      let temp_array = [];
      if (data.length > 2) {
        for (let i = 0; i < data.length; i++) {
          temp_array.push({ 'value': data[i], index: i });
        }
        setChartData([...temp_array]);
        setYaxisMin(Math.min(...data) - 4);
      } else {
        setChartData([]);
      }

  }, [props.data]);


  return (
    <View>

      {
        chartData.length > 0 &&
        <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.row, Styles.paddingBottom16]}>

          <Text style={[Styles.fontSize24, Styles.lineHeight29, Styles.poppinsMedium, (returns > 0) ? Styles.colorLiteGreen : Styles.colorRed]}>
            {returns?.toFixed(2)}%
          </Text>
          <View style={[Styles.paddingLeft8, Styles.alignSelfFlexEnd]}>
            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
              {tenure} CAGR
            </Text>
          </View>
        </View>
      }

      {/* Chart Section */}
      {isApiLoading ? (
        <View
          style={[
            Styles.height226,
            Styles.center,
            Styles.paddingHorizontal16,
          ]}
        >
          <ActivityIndicators />
        </View>
      ) : chartData.length === 0 ? (
        <View
          style={[
            Styles.height226,
            Styles.center,
            Styles.paddingHorizontal16,
          ]}
        >
          <Text style={[Styles.fontSize12, Styles.poppinsRegular, Styles.colorDavyGreySolid]}>
            No data found
          </Text>
        </View>
      ) : chartData.length > 0 && (
        <View style={{ height: CONSTANTS.Width164 }}>
          <View
            style={[
              {
                width: '100%',
                paddingHorizontal: 0,
                overflow: 'hidden',
                height: CONSTANTS.Width164,
              },
            ]}
          >
            <LineChart
              data={chartData}
              data2={chartData2}
              areaChart
              curved={false}
              color={COLORS.BLUE}
              color2={COLORS.ORANGE_YELLOW}
              startFillColor={COLORS.BLUE}
              endFillColor={COLORS.WHITE}
              startOpacity={0.5}
              endOpacity={0}
              width={CONSTANTS.Width328}
              height={CONSTANTS.Width164 - 10}
              spacing={spacing}
              initialSpacing={0}
              adjustToWidth={false}
              endSpacing={0}
              noOfSections={4}
              noOfVerticalLines={0}
              yAxisTextNumberOfLines={3}
              hideYAxisText={true}
              showYAxisIndices={false}
              showXAxisIndices={false}
              yAxisOffset={minYAxis}
              xAxisColor="transparent"
              yAxisColor="transparent"
              showDataPointLabelOnFocus
              hideDataPoints1
              hideDataPoints2
              pointerConfig={{
                pointerStripHeight: CONSTANTS.Width164 -10,
                pointerStripColor: COLORS.PRIMARY_COLOR,
                pointerStripWidth: 1,
                radius: 4,
                activatePointersOnLongPress: false,
                autoAdjustPointerLabelPosition: true,
                showPointerStrip: true,
                showPointer: true,
                showPointerInitially: true,
                persistPointer: true,
                initialPointerIndex: 2,
                pointerLabelWidth: CONSTANTS.Width150,
                pointerLabelHeight: CONSTANTS.Width120,
                pointerComponent: (item) => {
                  const isLine1 = item?.index;
                  const innerColor = (isLine1)
                    ? COLORS.BLUE
                    : COLORS.ORANGE_YELLOW;
                  return (
                    <View style={[{
                      backgroundColor: COLORS.WHITE,
                      height: 12,
                      width: 12,
                      borderRadius: 10,
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 1 },
                      shadowOpacity: 0.2,
                      shadowRadius: 2,
                      elevation: 3,
                    }, Styles.center]}>
                      <View style={[{
                        height: 8,
                        width: 8,
                        backgroundColor: innerColor,
                        borderRadius: 6,
                      }]}
                      />
                    </View>)
                },
                pointerLabelComponent: (items) => {
                  const [item1, item2] = items;
                  return (
                        <View
                        style={[
                            Styles.backgroundColorWhite,
                            Styles.borderRadius6,
                            Styles.paddingHorizontal4,
                            Styles.paddingHorizontal10,
                            Styles.paddingVertical4,
                            Styles.center,
                            Styles.marginTop4,
                            {
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.2,
                            shadowRadius: 2,
                            elevation: 3,
                            width: CONSTANTS.Width160
                            },
                        ]}
                        >
                        <Text style={[Styles.fontSize10, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            ₹ NAV {item1?.value ?? '--'} ({labels[item1.index] ?? '-'})
                        </Text>

                        </View>
                  );
                },
              }}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default AreaChart;
