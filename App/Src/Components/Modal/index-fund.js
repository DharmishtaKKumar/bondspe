/* 
    File: index-fund.js
    Description: index fund modal file
    Author URI : https://evoqins.com
    Integration: @react-navigation/native,react-native-linear-gradient
    Version: V1.1
*/

import React from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import LinearGradient from "react-native-linear-gradient";
import { useNavigation } from "@react-navigation/native";

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../Button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function IndexFundModal(props) {

    // useNavigation variable
    const navigation = useNavigation();

    // handle get started
    function _handleClose() {
        props.onClose(false);
    }

    // handle invest now
    function _handleInvestNow() {
        navigation.navigate('explorefund');
        props.onClose(true);
    }
    
    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={_handleClose}>

            {/* close modal */}
            <TouchableWithoutFeedback onPress={_handleClose}>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur, Styles.center]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.flexGrowOne, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>
                <LinearGradient
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                    colors={['#FCFCFD', '#FCFCFD']}
                    style={[Styles.width328, Styles.borderRadius24]}>

                    <View
                        style={[Styles.borderRadius24, Styles.paddingTop16]}>
                        {/* title and  close button  */}
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginHorizontal16]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.colorBlack, Styles.width263]}>
                                {/* Learn how index fund works? */}
                                How does an index fund work?
                            </Text>
                            <View style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleClose}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width19}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* description */}
                        <View style={[Styles.width281, Styles.marginHorizontal16, Styles.paddingTop12]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLightBlack]}>
                                {/* Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. */}
                                An index fund aims to match the performance of a specific market index, like the S&P 500. It enables investors to invest in all or a sample of the index's assets, offering diversification at a low cost.
                            </Text>
                        </View>

                        {/* return comparison chart */}

                        <View>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight16, Styles.marginTop16, Styles.marginHorizontal16]}>
                                Returns comparison
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.marginTop8, Styles.colorLiteLightGrey, Styles.marginHorizontal16]}>
                                *The estimated returns are determined by analyzing{'\n'}the historical returns of the mutual funds.
                            </Text>

                            {/* return caparison chart */}

                            <View style={[Styles.justifyFlexEnd, Styles.marginTop24]}>
                                <View style={[Styles.row, Styles.spaceAround, Styles.alignItemsFlexEnd, Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop24]}>
                                    <View style={[Styles.height109, Styles.center, Styles.justifyFlexEnd]}>
                                        <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                            ₹<Text style={[Styles.poppinsMedium]}>3.56L </Text>
                                        </Text>

                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorSeeGreen, Styles.marginTop4]}>
                                            Avg. 14.5% returns
                                        </Text>

                                        <View style={[Styles.Width35, Styles.backgroundColorGreen, Styles.marginTop4, { height: '80%' }]} />
                                    </View>
                                    <View style={[Styles.height109, Styles.center, Styles.justifyFlexEnd]}>
                                        <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                            ₹<Text style={[Styles.poppinsMedium]}>1.56L</Text>
                                        </Text>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorSeeGreen, Styles.marginTop4]}>
                                            Avg. 11.4% returns
                                        </Text>
                                        <View style={[Styles.Width35, Styles.backgroundColorLevenderMist, Styles.marginTop4, { height: '50%' }]} />
                                    </View>
                                </View>
                                <View style={[Styles.row, Styles.spaceAround, Styles.marginTop8]}>
                                    <View style={[Styles.Width90]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.textAlignCenter]}>
                                            Alpha on Index
                                        </Text>
                                    </View>
                                    <View style={[Styles.Width90]}>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack, Styles.textAlignCenter]}>
                                            Other mutual funds
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>


                        <View style={[Styles.marginTop24, Styles.marginBottom16, Styles.paddingHorizontal16]}>
                            <PrimaryButton
                                label={"Invest now"}
                                loading={false}
                                onPress={() => _handleInvestNow()} />
                        </View>
                    </View>
                </LinearGradient>
            </SafeAreaView>
        </Modal >

    )
}