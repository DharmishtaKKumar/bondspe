/*
 *   File : toast.js
 *   Author URI : https://evoqins.com
 *   Description : toast message component
 *   Integrations : NA
 *   Version : v1.1
 */

import React from 'react';
import { View } from 'react-native';
import Toast, { BaseToast } from "react-native-toast-message";

import { COLORS, CONSTANTS, Styles } from '../../../Theme';

export default function ToastView(props) {

    const toastConfig = {
        success: (props) => (
            <View>
                {
                    props.text1 != undefined && // block to avoid unwanted toast while initiating RP SDK. https://github.com/calintamas/react-native-toast-message/issues/428
                    <View style={[Styles.row, Styles.backgroundColorGreen, Styles.borderRadius8, Styles.margin8, Styles.height48,Styles.marginHorizontal16]}>
                        <BaseToast {...props}
                            style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderColorDarkGreen,Styles.backgroundColorGreen]}
                            contentContainerStyle={[Styles.paddingHorizontal16, Styles.borderColorGreen]}
                            text1Style={[Styles.poppinsRegular,Styles.fontSize12,Styles.lineHeight14, Styles.colorWhite]}
                            text1NumberOfLines={10}
                            renderTrailingIcon={() =>
                                <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.backgroundColorGreen,Styles.borderBottomRightRadius8,Styles.borderTopRightRadius8]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.WHITE} />
                                </View>
                            } />
                    </View>
                }
            </View>
        ),

        failure: (props) => (
            <View style={[Styles.row, Styles.borderRadius8, Styles.margin8, Styles.height48,Styles.marginHorizontal16,Styles.backgroundColorRed]}>
                <BaseToast {...props}
                    style={[Styles.fullWidth, Styles.fullHeight, Styles.row,Styles.borderColorRed,Styles.backgroundColorRed]}
                    contentContainerStyle={[Styles.paddingHorizontal16,Styles.backgroundColorRed]}
                    text1Style={[Styles.poppinsRegular,Styles.fontSize12, Styles.lineHeight14, Styles.colorWhite,]}
                    text1NumberOfLines={10}
                    renderTrailingIcon={() =>
                        <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8,Styles.backgroundColorRed]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width24}
                                color={COLORS.WHITE} />
                        </View>
                    } />
            </View>
        )
    };

    return (
        <Toast position='bottom'
            bottomOffset={20}
            config={toastConfig}
            autoHide={true}
            onPress={() => Toast.hide()} />
    )
};
