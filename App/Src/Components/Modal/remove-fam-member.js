/* 
    File: remove-fam-member.js
    Description: remove family member modal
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

export default function RemoveFamMember(props) {


    const [visible, setVisible] = useState(props.show);

    const _handleContinue = () => {
        props.onContinue(true);
    }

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

            <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.padding16, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, { maxHeight: '80%' }]}>

                    <View style={[]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        Remove from family
                        </Text>
                    </View>

                    <View style={[Styles.paddingTop4]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                        Are you sure, you want to delete the member from family?
                        </Text>
                    </View>

                    {/* button */}
                    <View style={[Styles.rowCenter, Styles.paddingTop16]}>
                        <View style={[Styles.flexOne, Styles.paddingRight8]}>
                            <SecondaryButton
                                label={'No, Cancel'}
                                onPress={_goBack} />
                        </View>

                        <View style={[Styles.flexOne]}>
                            <PrimaryButton
                                label={"Yes, I want"}
                                onPress={_handleContinue} />
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    )
}
