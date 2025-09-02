/*
 *   File : date-range.js
 *   Author URI : https://evoqins.com
 *   Description : custom daterange component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

//manual imports
import {CONSTANTS, Styles, COLORS} from '../../../Theme';
import {CustomCalender} from '../Modal';

export default function DateRangePicker(props) {
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [initialDate, setInitialDate] = useState('');
  const [maxDate, setMaxDate] = useState('');
  const [minDate, setMinDate] = useState('');
  const [startDate, setStartDate] = useState(props.startDate);
  const [endDate, setEndDate] = useState(props.endDate);
  const [isBothDate, setIsBothDate] = useState(props.is_both_date);
  const [isStartDate, setIsStartDate] = useState(true);

  useEffect(() => {
    let today = new Date();
    let year = today.getFullYear();
    let month = today.getMonth();
    let day = today.getDate() - 1;
    let max_date = new Date(year, month, day);
    let initial_date = startDate;
    setMaxDate(max_date);
    setInitialDate(initial_date);
  }, []);

  useEffect(() => {
    setStartDate(props.startDate);
    if (props.startDate != '') {
      let min_date = new Date(props.startDate.split('-').reverse().join('-'));
      let year = min_date.getFullYear();
      let month = min_date.getMonth();
      let day = min_date.getDate();
      let formatted_min_date = new Date(year, month, day);
      setMinDate(formatted_min_date);
    }
  }, [props.startDate]);

  useEffect(() => {
    setStartDate(props.startDate);
  }, [props.startDate]);

  useEffect(() => {
    setEndDate(props.endDate);
  }, [props.endDate]);

  useEffect(() => {
    setStartDate('');
    setEndDate('');
  }, []);

  useEffect(() => {
    setIsBothDate(props.is_both_date);
  }, [props.is_both_date]);

  //Function to open the calendar
  const _openCalendar = type => {
    setCalendarVisible(true);
    setIsStartDate(type);
  };

  //Function to close the calendar
  const _closeCalendar = () => {
    setCalendarVisible(false);
  };

  //Function to confirm the date
  const _confirmDate = data => {
    setCalendarVisible(false);
    if (isStartDate == true) {
      setStartDate(data.string);
      props.onSetStartDate(data.string);
    } else {
      setEndDate(data.string);
      props.onSetEndDate(data.string);
      disabled = {startDate};
    }
  };

  return (
    <SafeAreaView>
      <View
        style={[
          Styles.paddingBottom24,
          Styles.paddingTop16,
          Styles.paddingHorizontal16,
        ]}>
        {isBothDate == true ? (
          <View style={[Styles.row, Styles.spaceBetween]}>
            {/* start date picker */}
            <View style={[Styles.column]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight21,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                ]}>
                Start date
              </Text>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.flexTwo, Styles.marginTop8]}
                onPress={() => _openCalendar(true)}>
                <View
                  style={[
                    Styles.row,
                    Styles.spaceBetween,
                    Styles.alignItemsCenter,
                    Styles.paddingLeft16,
                    Styles.paddingRight10,
                    Styles.borderRadius24,
                    Styles.backgroundColorPeriwinkle,
                  ]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                    ]}>
                    {startDate == '' ? 'DD-MM-YYYY' : startDate}
                  </Text>

                  <Icon
                    name="child-arrow"
                    size={CONSTANTS.Width24}
                    color={COLORS.BLACK}
                    style={[Styles.paddingLeft4]}
                  />
                </View>
              </TouchableOpacity>
            </View>

            <View style={[Styles.paddingTop32]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight22,
                  Styles.colorSecondaryGrey,
                  Styles.colorBlack,
                ]}>
                To
              </Text>
            </View>

            {/* end date picker */}
            <View style={[Styles.column]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight21,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                ]}>
                End date
              </Text>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.flexTwo, Styles.marginTop8]}
                disabled={startDate == ''}
                onPress={() => _openCalendar(false)}>
                <View
                  style={[
                    Styles.row,
                    Styles.spaceBetween,
                    Styles.alignItemsCenter,
                    Styles.paddingLeft16,
                    Styles.paddingRight10,
                    Styles.borderRadius24,
                    Styles.backgroundColorPeriwinkle,
                  ]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                    ]}>
                    {endDate == '' ? 'DD-MM-YYYY' : endDate}
                  </Text>

                  <Icon
                    name="child-arrow"
                    size={CONSTANTS.Width24}
                    color={COLORS.BLACK}
                    style={[Styles.paddingLeft4]}
                  />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            <View>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight21,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                ]}>
                Date
              </Text>
              <TouchableOpacity
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.marginTop8]}
                onPress={() => _openCalendar(true)}>
                <View
                  style={[
                    Styles.row,
                    Styles.spaceBetween,
                    Styles.alignItemsCenter,
                    Styles.paddingLeft16,
                    Styles.paddingRight10,
                    Styles.borderRadius24,
                    Styles.backgroundColorPeriwinkle,
                  ]}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                    ]}>
                    {startDate == '' ? 'DD-MM-YYYY' : startDate}
                  </Text>
                  <Icon
                    name="child-arrow"
                    size={CONSTANTS.Width24}
                    color={COLORS.BLACK}
                    style={[Styles.paddingLeft4]}
                  />
                </View>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {calendarVisible == true && (
        <CustomCalender
          show={calendarVisible}
          dateSelected={isStartDate ? startDate : endDate}
          initialDate={maxDate}
          maxDate={maxDate}
          minDate={isStartDate ? '' : minDate}
          onClose={_closeCalendar}
          onConfirm={_confirmDate}
        />
      )}
    </SafeAreaView>
  );
}
