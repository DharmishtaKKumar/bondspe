/*
 *   File : digi-locker.js
 *   Author URI : https://evoqins.com
 *   Description : digi-locker modal
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal, ImageBackground, Image } from 'react-native';
import Toast from "react-native-toast-message";

import { CONSTANTS, Styles } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";

export default function DigiLockerModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [type, setType] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

    console.log('type>>', type);

    // handle  modal
    function _handleModal() {
        props.onClose();
    }

    // initial set data
    useEffect(() => {
        setType(props.type)
        switch (props.type) {
            case 1:
                setTitle('Successful');
                setDescription('Your request is in the process, it will reflect in your account in T+3 days.');
                setImage(require('../../../Assets/images/success.png'));
                break;
            case 2:
                setTitle('Failed');
                setDescription('Your payment has been failed.Please try again');
                setImage(require('../../../Assets/images/failed.png'));
                break;
            case 3:
                setTitle('Pending');
                setDescription('Your request is in the process, it will reflect in your account in T+3 days.');
                setImage(require('../../../Assets/images/pending.png'));
                break;
            default:
                break;
        }
    }, [props.type]);




    return (
        <Modal
            animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>
            <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                <View style={[Styles.width360, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.position, Styles.bottom0, Styles.backgroundColorWhite]}>
                    <ImageBackground imageStyle={[Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}
                        source={require('../../../Assets/images/success_modal_bg.png')}
                        style={[Styles.padding16]}>
                        <View style={[Styles.center]}>
                            <Image source={image}
                                resizeMode="contain"
                                style={[Styles.width173, Styles.height156, Styles.marginTop8]} />
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.marginTop16,
                            (type == 1) ? Styles.colorDarkGreen : (type == 2) ? Styles.colorTomatoRed : Styles.colorOrangeYellow]}>
                                {title}
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey, Styles.marginTop8, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                                {(props.message) ? props.message : description}
                            </Text>
                        </View>
                        <View style={[Styles.marginTop24]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleModal()}
                                style={[Styles.widthk160, Styles.height48, Styles.borderRadius24,
                                Styles.center, Styles.backgroundColorBlue]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorWhite, Styles.paddingVertical6]}>
                                    Continue
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ImageBackground>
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