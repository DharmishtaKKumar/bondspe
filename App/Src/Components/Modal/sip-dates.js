/*
 *   File : sip-dates.js
 *   Author URI : https://evoqins.com
 *   Description : sip date picker modal
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import Toast from "react-native-toast-message";

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";

// sip dates
const SIP_DATES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];

export default function SIPCalender(props) {

    // useState variables
    const [sipDates, setSipDates] = useState(SIP_DATES);
    const [visible, setVisible] = useState(props.show);
    const [dateSelected, setDateSelected] = useState(props.defaultDate)
    const [datesAllowed, setDatesAllowed] = useState(props.datesAllowed);

    // handle show modal
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // default date
    useEffect(() => {
        let day = props.defaultDate;

        if (day) {
            setDateSelected(day);
        }
    }, [props.defaultDate]);

    // set allowed date
    useEffect(() => {
        setDatesAllowed(props.datesAllowed);
    }, [props.datesAllowed]);

    // function to set the suffixes after the date
    const _setSuffixesDate = () => {
        if (dateSelected == 1 || dateSelected == 21) {
            return 'st';
        } else if (dateSelected == 2 || dateSelected == 22) {
            return 'nd';
        } else if (dateSelected == 3 || dateSelected == 23) {
            return 'rd';
        } else {
            return 'th';
        }
    }

    // handle select item
    function _onSelect(item) {
        props.onSelectDate(item);
        setDateSelected(item);
        _onClose();
    }

    // handling close
    const _onClose = () => {
        props.onClose();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>
            <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>

                <View style={[Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.position, Styles.bottom0, Styles.backgroundColorSmokeWhite]}>

                    {/* header */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.padding16]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight19, Styles.colorBlack]}>
                            Select the date for SIP deduction
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _onClose()}
                            style={[Styles.backgroundColorTealishBlue, Styles.padding8, Styles.borderRadius32, Styles.center]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width19}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>


                    {/* content */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.flexWrap, Styles.overFlow, Styles.paddingHorizontal16, Styles.fullWidth]}>
                        {
                            sipDates.map((item, index) => {
                                return (
                                    <TouchableOpacity style={[Styles.heightWidth34, Styles.center, Styles.borderRadius32, (dateSelected == item) ? Styles.backgroundColorLightViolet : null, { margin: CONSTANTS.Width6 }]}
                                        activeOpacity={CONSTANTS.activeOpacity}
                                        disabled={!datesAllowed?.includes(item)}
                                        onPress={() => _onSelect(item)}>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight19, Styles.textAlignCenter, (dateSelected == item) ? [Styles.colorBlue] : [Styles.colorBlack], datesAllowed?.includes(item) == false && { opacity: 0.2 }]}>
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })
                        }
                    </View>

                    <View style={[Styles.row, Styles.center, Styles.paddingVertical8, Styles.marginTop8, Styles.marginHorizontal16, Styles.marginBottom16, Styles.backgroundColorLightViolet, Styles.borderRadius24]}>
                        <Icon name={'info-circle'}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLUE} />

                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack, Styles.marginLeft8]}>
                            {
                                props.isEdit == true ? (
                                    `your next SIP is ${dateSelected}${_setSuffixesDate()} of ${dateSelected > new Date().getDate() ? 'this' : 'next'} month`
                                ) : (
                                    `SIP starts from ${dateSelected}${_setSuffixesDate()} of ${dateSelected > new Date().getDate() ? 'this' : 'next'} month`
                                )
                            }
                        </Text>
                    </View>
                </View>
            </View>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}