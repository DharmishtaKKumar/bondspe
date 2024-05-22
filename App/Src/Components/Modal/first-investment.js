
/* 
    File: first-investment.js
    Description: first investment modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, ScrollView } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";

export default function FirstInvestmentModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [data, setData] = useState(props.data);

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

            <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                Let’s start your first investment
                            </Text>
                        </View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack(true)}
                            style={[Styles.borderRadius16, Styles.row, Styles.paddingLeft2]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.colorBlack, Styles.borderRadius20, Styles.padding6]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                            Basket configuration is based on different investment preferences. Please select your preferences and proceed.
                        </Text>
                    </View>
                </View>
            </View>
        </Modal>
    )
}