
/* 
    File: cancel-SIP.js
    Description: cancel sip modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity } from "react-native";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";


export default function CancelSIPModal(props) {

    //useState variables
    const [data, setData] = useState(props.data);
    const [visible, setVisible] = useState(props.show);

    //not cancelled the sip
    const _onClose = () => {
        props.onClose(1);
    }

    //cancelled the sip
    const _cancelled = () => {
        props.onClose(2, data.sip_id);
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>

            {/* close modal */}
            <TouchableWithoutFeedback onPress={_onClose} >
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.paddingHorizontal16]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Cancel
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_onClose}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.colorBlack, Styles.borderRadius38, Styles.padding4]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.paddingTop16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                            Are you really want to cancel the SIP? This will blowback your wealth creation journey.
                        </Text>
                    </View>

                    <View style={[Styles.row, Styles.paddingTop24, Styles.paddingBottom24,]}>
                        <View style={[Styles.flexOne, Styles.paddingRight8]}>
                            <SecondaryButton label={'No,Cancel'}
                                loading={null}
                                onPress={_onClose} />
                        </View>

                        <View style={[Styles.flexOne]}>
                            <PrimaryButton label={"Yes, I want"}
                                loading={null}
                                onPress={_cancelled} />
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    )
}