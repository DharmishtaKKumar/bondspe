/* 
    File: fund-manager.js
    Description: fund manager modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FundMangerModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [data, setData] = useState(props.data);

    // handle modal show
    useEffect(() => {
        setVisible(props.show);
        setData(props.data);
    }, [props.data]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            {/* close modal */}
            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>

                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                {data.name}
                            </Text>
                            <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorLightBlack]}>
                                {data.date}
                            </Text>
                        </View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack(true)}
                            style={[Styles.borderRadius16, Styles.row, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.colorBlack, Styles.borderRadius20, Styles.padding2]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop8, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorLightBlack]}>
                            {data.description}
                        </Text>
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