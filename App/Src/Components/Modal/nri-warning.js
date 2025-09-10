/* 
    File: nri-warning.js
    Description: nri warning modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, memo } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, Linking, ImageBackground } from "react-native";

// manual import
import { Styles } from "../../../Theme";
import { PrimaryButton } from "../Button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NRIWarningModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    //handling primary button
    const _handlePrimaryButton = () => {
        props.onPress();
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={visible}>

            <TouchableWithoutFeedback onPress={() => _goBack()}>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur, Styles.maxHeightFull70]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>
                    <ImageBackground source={require("../../../Assets/images/nri_bg.png")}
                        imageStyle={[Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}
                        style={[Styles.padding24]}>
                        <Text style={[Styles.fontSize20, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack, Styles.textAlignCenter]}>
                            Account opening is restricted for NRI Non-KYC users
                        </Text>

                        <View style={[Styles.paddingTop16]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack, Styles.textAlignCenter]}>
                                Unfortunately, you can’t open an investment account with us since the regular has not started accepting NRI non-KYC users online. For more information, please contact our support at{' '}
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlue]}
                                    onPress={() => Linking.openURL('mailto:help@indexfundssahihai.com')}>
                                    help@indexfundssahihai.com
                                </Text>
                            </Text>
                        </View>

                        <View style={[Styles.paddingTop32]}>
                            <PrimaryButton
                                label={'View Home'}
                                onPress={_handlePrimaryButton} />
                        </View>
                    </ImageBackground>
                </View>
            </SafeAreaView>

        </Modal >
    )
}