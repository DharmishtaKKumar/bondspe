/* 
    File: update-nominee.js
    Description: update nominee modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, ScrollView, Image, ImageBackground } from "react-native";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function UpdateNomineeModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);

    //handling the button
    const _handleClose = (type) => {
        props.handleClose(type);
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => null}>

            {/* close modal */}
            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>
                   
                    <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight29, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Update nominee
                        </Text>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}
                        scrollEnabled={true}
                        bounces={false}
                        contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBkottom48]}
                        overScrollMode={'never'}>

                        <View style={[Styles.paddingTop4, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                According to the new SEBI guidelines, it is mandatory to provide a nominee along with the following details for all nominees: proof of identity (Aadhaar, PAN, driver's license, or passport), as well as contact and address information. Please ensure that the details provided match the official documents.
                            </Text>
                        </View>


                        <View style={[Styles.row, Styles.paddingTop24, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                            {/* <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                <SecondaryButton
                                    label={'Cancel'}
                                    isDisabled={false}
                                    onPress={() => _handleClose(false)} />
                            </View> */}

                            <View style={[Styles.flexOne]}>
                                <PrimaryButton
                                    label={"Update nominee"}
                                    isDisabled={false}
                                    onPress={() => _handleClose(true)} />
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </SafeAreaView >
        </Modal >
    )
}
