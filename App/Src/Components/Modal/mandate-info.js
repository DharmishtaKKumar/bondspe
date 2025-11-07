/* 
    File: mandate-info.js
    Description: mandate info modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, ScrollView, Image, ImageBackground } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { _formatToRupees } from "../../../Helper";

export default function MandateInfoModal(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => _goBack()}>

            {/* close modal */}
            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.safeAreaBottom]}>
                    <ImageBackground source={require("../../../Assets/images/learn_bg.png")}
                        imageStyle={[Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>
                        <View style={[Styles.padding16]}>

                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom24]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                    Mandate details
                                </Text>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _goBack()}
                                    style={[Styles.heightWidth24, Styles.center, Styles.borderRadius20, Styles.backgroundColorTealishBlue]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width20}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>
                            </View>

                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey]}>
                                    Mandate ID
                                </Text>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                    {data?.id}
                                </Text>
                            </View>

                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey]}>
                                    Mandate amount
                                </Text>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                    Up to <Text style={[Styles.poppinsSemiBold]}>{_formatToRupees(data?.amount)}</Text>
                                </Text>
                            </View>

                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey]}>
                                    Start date
                                </Text>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                    {data?.start_date}
                                </Text>
                            </View>

                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey]}>
                                    end date
                                </Text>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                    {data?.end_date}
                                </Text>
                            </View>
                        </View>
                    </ImageBackground>
                </View>
            </View>
        </Modal>
    )
}
