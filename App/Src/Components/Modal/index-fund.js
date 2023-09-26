

/* 
    File: index-fund.js
    Description: index fund modal file
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from "react";
import { View, Text, Modal, TouchableOpacity } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { PrimaryButton } from "../Button";

export default function IndexFundModal(props) {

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

            <TouchableOpacity style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}
                activeOpacity={CONSTANTS.activeOpacityOne}
                onPress={() => _handleClose()}>

                <View
                    style={[Styles.borderRadius24, Styles.backgroundColorSmokeWhite, Styles.paddingTop16]}>
                    {/* title and  close button  */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginHorizontal16]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlack,Styles.width263]}>
                            Learn how index fund works?
                        </Text>
                        <View style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width19}
                                color={COLORS.BLACK} />
                        </View>
                    </View>

                    {/* description */}
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLightBlack, Styles.width281, Styles.marginHorizontal16]}>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </Text>

                    {/* return comparison chart */}

                    <View>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight18, Styles.marginTop16, Styles.marginHorizontal16]}>
                            Returns comparison
                        </Text>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.marginTop8, Styles.colorLiteLightGrey, Styles.marginHorizontal16]}>
                            *The estimated returns are determined by analyzing {'\n'} the historical returns of the mutual funds.
                        </Text>

                        {/* return caparison chart */}

                        <View style={[Styles.justifyFlexEnd, Styles.marginTop24]}>
                            <View style={[Styles.row, Styles.spaceAround, Styles.alignItemsFlexEnd, Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop24]}>
                                <View style={[Styles.height109, Styles.center, Styles.justifyFlexEnd]}>
                                    <Text style={[Styles.InterMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                        ₹<Text style={[Styles.poppinsMedium]}>3.56L </Text>
                                    </Text>

                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorSeeGreen, Styles.marginTop4]}>
                                        Avg. 14.5% returns
                                    </Text>

                                    <View style={[Styles.Width35, Styles.backgroundColorGreen, Styles.marginTop4, { height: '80%' }]} />
                                </View>
                                <View style={[Styles.height109, Styles.center, Styles.justifyFlexEnd]}>
                                    <Text style={[Styles.InterMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                        ₹<Text style={[Styles.poppinsMedium]}>1.56L</Text>
                                    </Text>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorSeeGreen, Styles.marginTop4]}>
                                        Avg. 11.4% returns
                                    </Text>
                                    <View style={[Styles.Width35, Styles.backgroundColorLevenderMist, Styles.marginTop4, { height: '50%' }]} />
                                </View>
                            </View>
                            <View style={[Styles.row, Styles.spaceAround, Styles.marginTop8]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.paddingLeft16]}>
                                    Index funds
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack]}>
                                    Other mutual funds
                                </Text>
                            </View>
                        </View>
                    </View>


                    <View style={[Styles.marginTop24, Styles.marginBottom16, Styles.paddingHorizontal16]}>
                        <PrimaryButton
                            label={"Invest now"}
                            loading={false}
                            onPress={() => _handleClose()} />
                    </View>
                </View>
            </TouchableOpacity>
        </Modal>

    )
}