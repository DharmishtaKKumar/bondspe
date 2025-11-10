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
import { SafeAreaView } from "react-native-safe-area-context";

export default function DigiLockerModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [type, setType] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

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
                setDescription('Digi lock successfully completed');
                setImage(require('../../../Assets/images/success.png'));
                break;
            case 2:
                setTitle('Failed');
                setDescription('Fetching data is failed. Please try again later');
                setImage(require('../../../Assets/images/failed.png'));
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
            <SafeAreaView style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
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
                                {description}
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
            </SafeAreaView>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}