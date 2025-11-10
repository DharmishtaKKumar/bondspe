/*
 *   File : calendar.js
 *   Author URI : https://evoqins.com
 *   Description : Component for picking the date
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, memo } from "react";
import { View, Text, Modal, TouchableOpacity } from 'react-native'
import moment from "moment";
import Toast from "react-native-toast-message";

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import CalendarPicker from './CalendarPicker';
import { SafeAreaView } from "react-native-safe-area-context";

export default memo(CustomCalender);
function CustomCalender(props) {

    const calendarRef = useRef();
    const firstRun = useRef(true);

    //useState variables
    const [dateSelected, setDateSelected] = useState('');
    const [maxDate, setMaxDate] = useState(props.maxDate);
    const [minDate, setMinDate] = useState(props.minDate);

    //initial set the maxDate
    useEffect(() => {
        setMaxDate(props.maxDate);
    }, [props.maxDate]);

    //initial set min date
    useEffect(() => {
        setMinDate(props.minDate);
    }, [props.minDate]);

    // programmatically selecting the date if the selected date is available
    useEffect(() => {
        var date = props.dateSelected;
        if (date != null && date?.length != 0) {
            var parts = date.split('-');
            var hours = new Date().getHours();
            var min = new Date().getMinutes();
            var sec = new Date().getSeconds();
            var calendarDate = new Date(parts[2], parts[1] - 1, parts[0], hours - 6, min - 30, sec);
            setDateSelected(calendarDate);
            calendarRef.current.handleOnPressDay(calendarDate);
        } else {
            firstRun.current = false;
        }
    }, [props.dateSelected]);

    // handling close
    const _onClose = () => {
        props.onClose();
    }

    // handling confirming the date
    const _onConfirm = () => {
        let data = {
            date: dateSelected,
            string: _getJsDate(dateSelected)
        }
        props.onConfirm(data);
    }

    // Function to convert date return in (y/m/d) format
    function _getJsDate(dt) {
        let formatDate = new Date(dt);
        let responseDate = moment(formatDate).format("DD-MM-YYYY");
        return responseDate;
    }

    // handling nav buttons for calendar
    // const _handleNavButtons = (type) => {
    //     console.log('type of navigation button ::=>',type);
    //     if (type == 1) {
    //         calendarRef.current.handleOnPressPrevious();
    //     } else {
    //         calendarRef.current.handleOnPressNext();
    //     }
    // }

    // INLINE COMPONENT - previous and next button components
    const NavButtons = ({ type }) => {
        return (
            <View style={[Styles.padding8]}>
                <Icon name={'back-arrow'}
                    size={CONSTANTS.Width12}
                    color={COLORS.BLUE}
                    style={[type == 1 && Styles.transForm180]} />
            </View>
        )
    }

    // custom style for calendar dates
    const customDatesStyles = (date) => {
        return {
            textStyle: {
                fontFamily: 'Poppins-Medium',
                color: COLORS.BLACK,
                fontSize: CONSTANTS.Width12,
            }
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={true}
            onRequestClose={() => _onClose()}>

            <SafeAreaView style={[Styles.flexOne, Styles.justifyCenter, Styles.paddingHorizontal10, Styles.backgroundColorBlur]}>
                <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorWhite]}>

                    <CalendarPicker selectedStartDate={dateSelected}
                        maxDate={maxDate}
                        minDate={minDate}
                        initialDate={(dateSelected.length == 0) ? props.initialDate : dateSelected}
                        ref={calendarRef}
                        todayBackgroundColor='transparent'
                        restrictMonthNavigation={false}
                        nextComponent={<NavButtons type={1} />}       // type 1 for next button
                        previousComponent={<NavButtons type={2} />}   // type 2 for previous button
                        width={CONSTANTS.Width328}
                        dayLabelsWrapper={{ borderColor: 'transparent' }}
                        textStyle={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack]}
                        todayTextStyle={[Styles.poppinsSemiBold, Styles.fontSize22, Styles.colorRed]}
                        customDatesStyles={customDatesStyles}
                        dayShape={'square'}
                        selectedDayStyle={[Styles.backgroundColorBlue, Styles.borderRadius8]}
                        selectedDayTextStyle={[Styles.poppinsMedium, Styles.colorWhite, Styles.fontSize12]}
                        onDateChange={(day) => {
                            if (firstRun.current == false) {
                                setDateSelected(new Date(day));
                            } else {
                                firstRun.current = false;
                            }
                        }} />

                    <View style={[Styles.alignItemsFlexEnd, Styles.marginTop16]}>
                        <View style={[Styles.rowCenter]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onClose()}
                                disabled={false}
                                style={[Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.borderRadius8, Styles.borderColorTealishBlue, Styles.borderWidth1, Styles.marginRight16]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.colorBlack, Styles.fontSize14, Styles.lineHeight20]}>
                                    Cancel
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onConfirm()}
                                disabled={dateSelected.length == 0}
                                style={[Styles.backgroundColorBlue, Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.borderRadius8, dateSelected?.length == 0 && [Styles.opacity50]]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                    Confirm
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </View>
                </View>
            </SafeAreaView>
            
            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}