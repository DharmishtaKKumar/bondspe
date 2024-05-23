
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

export default function HowItWorksModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [data, setData] = useState(props.data);

    // handling go back
    const _goBack = () => {
        props.onClose();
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

            <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>
                    <ImageBackground source={require("../../../Assets/images/learn_bg.png")} >
                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.paddingBottom8]}>
                                <Text style={[Styles.fontSize18, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                    Learn how it works?
                                </Text>
                            </View>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _goBack(true)}
                                style={[Styles.borderRadius16, Styles.row, Styles.paddingHorizontal12, Styles.paddingVertical4, Styles.marginTop4]}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.colorBlack, Styles.borderRadius20, Styles.padding6]} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}
                            scrollEnabled={true}
                            bounces={false}
                            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom48 ]}
                            overScrollMode={'never'}>

                            <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.paddingTop6]}>
                                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                    These strategies can be used to manage risk. For example, low-volatility smart beta funds can provide a more stable investment experience, which may be appealing to risk-averse investors.
                                </Text>
                            </View>

                            <View>
                                <Image source={require("../../../Assets/images/learn_how_itwork.png")}
                                    style={[Styles.height116, Styles.width173, Styles.marginHorizontal62]} />
                            </View>

                            <View style={[Styles.paddingHorizontal16, Styles.marginTopMinus14]}>
                                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                    Step 1: Create investment account
                                </Text>
                                <View style={[Styles.row, Styles.paddingTop4, Styles.paddingBottom12, Styles.paddingLeft4]}>
                                    <View style={[Styles.heightWidth4, Styles.borderRadius16, Styles.backgroundColorDarkishGrey, Styles.marginTop10, Styles.marginRight8]} />
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                        Start your investment journey by creating an account. It only takes a few minutes!
                                    </Text>
                                </View>

                                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                    Step 2: Invest in life goals and baskets
                                </Text>
                                <View style={[Styles.row, Styles.paddingTop4, Styles.paddingBottom12, Styles.paddingLeft4]}>
                                    <View style={[Styles.heightWidth4, Styles.borderRadius16, Styles.backgroundColorDarkishGrey, Styles.marginTop10, Styles.marginRight8]} />
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                        Choose from a variety of life goals and baskets curated by experts. Start investing in your future today!
                                    </Text>
                                </View>

                                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                    Step 3: View portfolio performance
                                </Text>
                                <View style={[Styles.row, Styles.paddingTop4, Styles.paddingLeft4, Styles.paddingBottom16]}>
                                    <View style={[Styles.heightWidth4, Styles.borderRadius16, Styles.backgroundColorDarkishGrey, Styles.marginTop10, Styles.marginRight8]} />
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                        Keep track of your investments and monitor your portfolio performance effortlessly. Achieve your financial goals with confidence!
                                    </Text>
                                </View>

                            </View>
                        </ScrollView>

                    </ImageBackground>
                </View>
            </View >
        </Modal >
    )
}
