/*
    File: bank-verifying.js
    Description: Loading modal shown while bank details are being verified
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { memo } from "react";
import { View, Text, Modal, Image } from "react-native";

// manual imports
import { Styles } from "../../../Theme";

export default memo(BankVerifyingModal);
function BankVerifyingModal(props) {
    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.visible}
            onRequestClose={null}>

            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.padding16, Styles.spaceBetween, { height: 340, width: '100%' }]}>

                    <View style={[Styles.flexOne, Styles.center]}>
                        <Image source={require('../../../Assets/images/spinning-loader.gif')}
                            resizeMode={'contain'}
                            style={[Styles.heightWidth40, Styles.marginBottom32]} />

                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            We are verifying your {'\n'}bank details
                        </Text>
                    </View>

                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.textAlignCenter, { color: '#71717A' }]}>
                        Please keep the app open while this process {'\n'}completes.
                    </Text>
                </View>
            </View>
        </Modal>
    );
}
