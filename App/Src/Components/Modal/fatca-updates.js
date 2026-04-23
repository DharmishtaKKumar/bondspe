/*
    File: fatca-updates.js
    Description: fatca updates nominee modal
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

export default function FatcaUpdatesModal(props) {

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
                            FATCA Updates
                        </Text>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}
                        scrollEnabled={true}
                        bounces={false}
                        contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBkottom48]}
                        overScrollMode={'never'}>

                        <View style={[Styles.paddingTop4, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                description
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
                                    label={"Confirm"}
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
