/*
 *   File : sip-calender.js
 *   Author URI : https://evoqins.com
 *   Description : modal component for sip date picker
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal } from 'react-native';

import { COLORS, CONSTANTS, Styles } from "../../../Theme";

const SIP_DATES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];

export default function SIPCalender(props) {

    // useState variables
    const [visible, setVisible] = useState(props.show);
    const [dateSelected, setDateSelected] = useState(props.defaultDate)
    const [datesAllowed, setDatesAllowed] = useState(props.datesAllowed);


    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);


    useEffect(() => {
        let day = props.defaultDate;

        if (day) {
            setDateSelected(day);
        }
    }, [props.defaultDate]);

    useEffect(() => {
        setDatesAllowed(props.datesAllowed);
    }, [props.datesAllowed]);

    function _onSelect(item) {
        setDateSelected(item);
    }

    // handling close
    const _onClose = () => {
        setVisible(false);
        props.onClose();
    }

    // handling confirm
    const _onConfirm = () => {
        console.log('confirm date functio is working');
        props.onSelectDate(dateSelected);
    }

    return (
        <Modal
            animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>
            <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>

                <View style={[Styles.width360, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.position, Styles.bottom0, Styles.padding16, Styles.backgroundColorSmokeWhite]}>

                    {/* header */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight19, Styles.colorBlack]}>
                            Choose date
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _onClose()}
                            style={[Styles.heightWidth32, Styles.backgroundColorTealishBlue, Styles.borderRadius32, Styles.center]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width19}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>


                    {/* content */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.flexWrap, Styles.marginVertical16, Styles.overFlow, Styles.paddingHorizontal4, Styles.fullWidth, Styles.marginTop16]}>
                        {
                            SIP_DATES.map((item, index) => {
                                return (
                                    <TouchableOpacity style={[Styles.center, Styles.heightWidth34, Styles.borderRadius16, (dateSelected == item) ? Styles.backgroundColorLightViolet : Styles.backgroundColorSmokeWhite, { margin: CONSTANTS.Width6 }]}
                                        activeOpacity={CONSTANTS.activeOpacity}
                                        disabled={!datesAllowed.includes(item)}
                                        onPress={() => _onSelect(item)}>
                                        <Text style={[Styles.manropeMedium, Styles.fontSize14, Styles.lineHeight20, Styles.textAlignCenter, (dateSelected == item) ? [Styles.colorBlue] : [Styles.colorBlack], datesAllowed.includes(item) == false && { opacity: 0.2 }]}>
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })
                        }
                    </View>

                    <View style={[Styles.width328, Styles.row, Styles.center, Styles.paddingVertical8, Styles.marginTop16, Styles.backgroundColorLightViolet, Styles.borderRadius24]}>

                        <Icon name={'information'}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLUE} />

                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight21, Styles.colorBlack, Styles.marginLeft8]}>
                            Lorem Ipsum has been the industry'sLorem
                        </Text>

                    </View>
                </View>
            </View>
        </Modal>
    )
}