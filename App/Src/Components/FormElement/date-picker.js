

/*
 *   File : datepicker.js
 *   Author URI : https://evoqins.com
 *   Description : custom datepicker component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";


// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomCalender } from "../Modal";

export default function DatePicker(props) {

    // useState variables
    const [calendarVisible, setCalendarVisible] = useState(false);
    const [maxDate, setMaxDate] = useState(props.maxDate);
    const [minDate, setMinDate] = useState(props.minDate);
    const [dateofbirth, setDateofbirth] = useState(props.value);

    useEffect(() => {
        if (props.maxDate) {
            setMaxDate(props.maxDate);
        } else {
            let today = new Date();
            let year = today.getFullYear();
            let month = today.getMonth();
            let day = today.getDate() - 1;
            let max_date = new Date(year, month, day);
            setMaxDate(max_date);
        }
        // console.log('max data ::=>',props.maxDate)

        if (props.minDate) {
            console.log('this is mindate ::=>', props.minDate);
            setMinDate(props.minDate);
        }

    }, [props.maxDate, props.minDate]);

    useEffect(() => {
        setDateofbirth(props.value);
    }, [props.value]);

    const _openCalendar = () => {
        setCalendarVisible(true);
    }

    const _closeCalendar = () => {
        setCalendarVisible(false);
    }

    const _confirmDate = (data) => {
        console.log('data |', data);
        props.onConfirm(data);
        setCalendarVisible(false);
    }

    let { label, error, validInput } = { ...props };

    return (
        <View>
            {/* label */}
            {
                (label != undefined) &&
                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _openCalendar(true)}>
                <View style={[Styles.height52, Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.borderWidth1]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, dateofbirth ? Styles.colorBlack : Styles.colorLavenderGrey]}>
                        {dateofbirth ? dateofbirth : props.type == 1 ? 'Choose date' : 'DD - MM - YYYY'}
                    </Text>
                    <Icon name='calendar'
                        size={CONSTANTS.Width24}
                        color={COLORS.BLACK} />
                </View>
            </TouchableOpacity>

            {(validInput) &&
                <Icon name={'valid-check'}
                    size={CONSTANTS.Width16}
                    color={COLORS.DARK_GREEN} />
            }


            {/* error */}
            {
                <View style={[Styles.height24, Styles.marginTop4]}>
                    {
                        (error != undefined && error.length != 0) ?
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorRed]}
                                numberOfLines={1}>
                                {error}
                            </Text>
                            :
                            <View />
                    }
                </View>
            }

            {/* calendar modal */}
            {
                calendarVisible == true &&
                <CustomCalender show={calendarVisible}
                    dateSelected={dateofbirth}
                    selectedType={props.type}
                    initialDate={maxDate}   // to show 18 years ago
                    maxDate={maxDate}   // to avoid selecting under 18 years
                    minDate={minDate}
                    onClose={_closeCalendar}
                    onConfirm={_confirmDate} />
            }
        </View>
    )
}