/* 
    File: image-preview.js
    Description: image preview modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, memo, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, Image } from "react-native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { PrimaryButton } from "../Button";

export default memo(ImagePreviewModal)
function ImagePreviewModal(props) {

    useEffect(() => {
        console.log('props.imageUrl |', props.imageUrl);
    }, [props.imageUrl]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={props.show}
            onRequestClose={() => _goBack()}>

            <SafeAreaView style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderRadius24, Styles.padding24, Styles.height502, { width: '90%' }]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                            Preview document
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.flexOne, Styles.height208, Styles.marginBottom16, Styles.paddingVertical16]}>
                        <Image source={{ uri: props.imageUrl }}
                            resizeMode={'contain'}
                            style={[Styles.flexOne]} />
                    </View>

                    <PrimaryButton label={'Ok'}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _goBack()} />
                </View>
            </SafeAreaView>
        </Modal>
    )
}
