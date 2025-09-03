/* 
    File: logout-modal.js
    Description: logout modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LogoutModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);

    //Function to handle the continue
    const _handleContinue = () => {
        props.onContinue(true);
    }

    // Function to go back 
    const _goBack = () => {
        props.onClose(false);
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
            <SafeAreaView style= {[Styles.flexGrowOne]} edges={CONSTANTS.edges}>
                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, { maxHeight: '80%' }]}>

                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Confirm
                        </Text>

                        <View style={[Styles.paddingTop24]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                Are you sure you want to logout?
                            </Text>
                        </View>

                        {/* button */}
                        <View style={[Styles.rowCenter, Styles.paddingTop36]}>
                            <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                <SecondaryButton
                                    label={'Cancel'}
                                    onPress={_goBack} />
                            </View>

                            <View style={[Styles.flexOne]}>
                                <PrimaryButton
                                    label={"Continue"}
                                    onPress={_handleContinue} />
                            </View>
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    )
}
