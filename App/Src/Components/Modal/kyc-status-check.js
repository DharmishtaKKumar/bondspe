
/* 
    File: kyc-status-check.js
    Description: kyc-status-check modal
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

export default function KycStatusCheckModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [data, setData] = useState(props.data);
    const [status, setStatus] = useState(props.kycStatus);

    //handling the button
    const _handleButton = (type) => {
        props.onPressButton(type);
    }

    useEffect(() => {
        setStatus(props.kycStatus);
        console.log('props.kycStatus', props.kycStatus);
    }, [props.kycStatus]);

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
                                {(status != 'KYC_REJECTED') ? 'Open an Investment Account Now ' : 'Complete KYC Now'}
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
                                    {(status != 'KYC_REJECTED') ? 'It will take less than 5 minutes to create your investment account with Index Funds Sahi Hai. Create your account and start your investment instantly'
                                        :
                                        'You are on the halfway through your account creation. Investment account needed to start with investment.'}
                                </Text>
                            </View>

                            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetlween, Styles.marginTop32, Styles.marginBottom24]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleButton(1)}
                                    style={[Styles.widllth160, Styles.flexOne, Styles.height48, Styles.borderWidth1, Styles.borderRadius24, Styles.borderColorTealishBlue, Styles.center, Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlack, Styles.paddingVertical6]}>
                                        Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleButton(2)}
                                    style={[Styles.widthll160, Styles.marginLeft12, Styles.flexOne, Styles.height48, Styles.borderWidth1, Styles.borderRadius24, Styles.center, Styles.backgroundColorBlue, Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorWhite, Styles.paddingVertical6]}>
                                        {(status != 'KYC_REJECTED') ? 'START KYC' : 'Resume KYC'}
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
