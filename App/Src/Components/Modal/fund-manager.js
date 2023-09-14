
/* 
    File: fund-manager.js
    Description: fund manager modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function FundMangerModal(props) {

    const [visible, setVisible] = useState(props.show);

    useEffect(() => {
        setVisible(props.show);
    }, []);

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
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderTopRightRadius16, Styles.borderTopLeftRadius16]}>

                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                Vasav sahgal
                            </Text>
                            <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorLightBlack]}>
                                Oct 2022 - Present
                            </Text>
                        </View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack(true)}
                            style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.colorBlack, Styles.borderRadius20, Styles.padding2]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop8, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorLightBlack]}>
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.y text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen bo
                        </Text>
                    </View>
                </View>
            </View>
        </Modal>
    )
}