

/* 
    File: welcome.js
    Description: welcome modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message, react-native-linear-gradient
    Version: V1.1
*/

import React, { useState } from "react";
import { View, Text, Modal, Image, TouchableWithoutFeedback } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Toast from "react-native-toast-message";

// manual import
import { Styles } from "../../../Theme";
import { PrimaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";

export default function WelcomeModal(props) {

    // handle get started
    function _handleClose() {
        props.onClose();
    }
    return (
        <Modal
            animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}>

            {/* close modal */}
            <TouchableWithoutFeedback onPress={_handleClose}>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur, Styles.center]} />
            </TouchableWithoutFeedback>

            <View style={[Styles.flexGrowOne, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>
                <LinearGradient locations={[0.4, 1]}
                    useAngle={true}
                    angle={180}
                    angleCenter={{ x: 0.6, y: 0.6 }}
                    colors={['#E2E3FF', '#EADEFF']}
                    style={[Styles.width328, Styles.backgroundColorWhite, Styles.borderRadius16]}>
                    <View style={[Styles.center]}>
                        <Image source={require('../../../Assets/images/index_fund.png')}
                            resizeMode={'contain'}
                            style={[Styles.width216, Styles.height171]} />
                        {/* need to confirm size of the image */}
                    </View>

                    <Text style={[Styles.interSemiBold, Styles.fontSize24, Styles.lineHeight26, Styles.colorBlack, Styles.marginTop8, Styles.textAlignCenter]}>
                        Hey! Welcome
                    </Text>

                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight19, Styles.colorLightBlack, Styles.marginTop8, Styles.textAlignCenter]}>
                        {/* Lorem Ipsum is simply dummy text of {'\n'}the printing and typesetting industry. */}
                        Invest smarter and build a stronger {'\n'} financial future for your family.
                    </Text>

                    <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight21, Styles.colorBlack, Styles.marginTop16, Styles.paddingBottom4, Styles.paddingHorizontal16]}>
                        {/* Why are we different? */}
                        Why choose us?
                    </Text>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack, Styles.marginRight21, Styles.paddingLeft16]}>
                        {/* 1. Investments only in index funds.{'\n'}
                        2. Curated rebalance based on the market trend.{'\n'}
                        3. Comprehensive financial risk tolerance analysis. */}
                        1.  Intelligent asset allocation{'\n'}
                        2. Disciplined rebalancing{'\n'}
                        3. Life goal-based planning Get started
                    </Text>

                    <View style={[Styles.marginTop24, Styles.marginBottom16, Styles.paddingHorizontal16]}>
                        <PrimaryButton
                            label={"Get Started"}
                            loading={false}
                            onPress={() => _handleClose()} />
                    </View>
                </LinearGradient>
            </View>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>

    )
}