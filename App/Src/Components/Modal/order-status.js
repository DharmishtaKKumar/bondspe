/*
 *   File : sip-calender.js
 *   Author URI : https://evoqins.com
 *   Description : modal component for sip date picker
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, ImageBackground, Image } from 'react-native';

import { CONSTANTS, Styles } from "../../../Theme";

export default function OrderStatusModal(props) {

    const [visible, setVisible] = useState(props.show);
    const [type, setType] = useState(props.type);


    // handle  modal
    function _handleModal(val){
        props.onClose(val);
    }

    return (
        <Modal
            animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>
            <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                <View style={[Styles.width360, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.position, Styles.bottom0, Styles.backgroundColorWhite]}>
                    <ImageBackground
                        source={require('../../../Assets/images/success_modal_bg.png')}
                        style={[Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        <View style={[Styles.center]}>
                            <Image source={(type == 1) ? require('../../../Assets/images/success.png') :
                                (type == 2) ? require('../../../Assets/images/failed.png') : require('../../../Assets/images/pending.png')}
                                resizeMode="contain"
                                style={[Styles.width173, Styles.height156, Styles.marginTop8]} />
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.marginTop16,
                            (type == 1) ? Styles.colorDarkGreen : (type == 2) ? Styles.colorTomatoRed : Styles.colorOrangeYellow]}>
                                {(type == 1) ? 'Payment successful' : (type == 2) ? 'Payment  failed' : 'Payment Pending'}
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey, Styles.marginTop8, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                                {
                                    (props.message) ? props.message :
                                        (type == 1) ? 'Your order is in the process; it will reflect in your account in T+3 days.' :
                                            (type == 2) ? 'Your payment has been failed.Please try again' :
                                                'Your order is in the process; it will reflect in your account in T+3 days.'
                                }
                            </Text>
                        </View>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop24]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={()=> _handleModal(1)}
                                style={[Styles.width160, Styles.height48, Styles.borderWidth1,
                                Styles.borderRadius24, Styles.borderColorTealishBlue, Styles.center]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlack, Styles.paddingVertical6]}>
                                    View orders
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleModal(2)}
                                style={[Styles.width160, Styles.height48, Styles.borderWidth1, Styles.borderRadius24,
                                Styles.center, Styles.backgroundColorBlue]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorWhite, Styles.paddingVertical6]}>
                                    Home
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ImageBackground>
                </View>
            </View>
        </Modal>
    )
}