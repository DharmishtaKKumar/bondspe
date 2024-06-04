
/* 
    File: how-it-works.js
    Description: How it work modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, ScrollView, Image, ImageBackground } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { PrimaryButton, SecondaryButton } from "../Button";

export default function AccountOpeningModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [data, setData] = useState(props.data);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    async function _handlebutton() {
        console.log('dchdbcsjhd');
        await EncryptedStorage.setItem('@AUTH_CONFIGURED', "true");
    }

    const _handleButton = (type) => {
        props.onPressButton(type);
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>

            {/* close modal */}
            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>
                    <ImageBackground source={require("../../../Assets/images/accountbg.png")}
                        imageStyle={[Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>
                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal38, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize20, Styles.lineHeight29, Styles.poppinsSemiBold, Styles.colorBlack, Styles.justifyCenter, Styles.textAlignCenter]}>
                                Open an Investment Account Now
                            </Text>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}
                            scrollEnabled={true}
                            bounces={false}
                            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBkottom48]}
                            overScrollMode={'never'}>

                            <Image source={require("../../../Assets/images/account_image.png")}
                                style={[Styles.height171, Styles.width216, Styles.justifyCenter, Styles.alignSelfCenter]} />

                            <View style={[Styles.paddingTop24,]}>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack, Styles.justifyCenter, Styles.textAlignCenter]}>
                                    It will take less than 5 minutes to create your investment account with Index Funds Sahi Hai. Create your account and start your investment instantly
                                </Text>
                            </View>

                            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.marginTop32, Styles.marginBottom24]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleButton(1)}
                                    style={[Styles.widlth160, Styles.height48, Styles.borderWidth1, Styles.borderRadius24, Styles.borderColorTealishBlue, Styles.center, Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlack, Styles.paddingVertical6]}>
                                        Skip for now
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleButton(2)}
                                    style={[Styles.widthl160, Styles.height48, Styles.borderWidth1, Styles.borderRadius24,Styles.center, Styles.backgroundColorBlue, Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorWhite, Styles.paddingVertical6]}>
                                        Open an Account
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>

                    </ImageBackground>
                </View>
            </View >
        </Modal >
    )
}
