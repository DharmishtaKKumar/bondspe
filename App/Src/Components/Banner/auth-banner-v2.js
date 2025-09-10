/* 
    File: auth-banner-v2.js
    Description:  auth banner v2 component
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { Fragment } from 'react';
import { View, Text, ImageBackground } from 'react-native';

// manual import
import { CONSTANTS, Styles, COLORS } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';

export default function AuthBannerV2(props) {
    return (
        <Fragment>
            {/* banner image */}
            <ImageBackground source={props.imageurl} style={[Styles.height231, Styles.fullWidth, Styles.marginTop16]}
                resizeMode={'stretch'}>

                {/* back navigation button */}
                {
                    (props.backButton) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={props.onPress}
                        style={[Styles.heightWidth32, Styles.marginLeft16, Styles.marginTop16, Styles.center]}>
                        <Icon name={'right-arrow'}
                            color={COLORS.BLACK}
                            size={CONSTANTS.Width24}
                            style={[Styles.transForm180]} />
                    </TouchableOpacity>
                }

            </ImageBackground>
            {
                props.type == 2 ? (
                    <View style={[Styles.marginTop40, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize22, Styles.lineHeight29, Styles.colorBlack]}>
                            {props.title}
                        </Text>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack, Styles.marginTop8]}>
                            {props.subtitle}
                        </Text>
                    </View>
                ) : (
                    <View style={[Styles.marginTop24, Styles.paddingHorizontal16]}>
                        {/* title */}
                        {
                            (props?.name) &&
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlack, Styles.marginBottom8]}>
                                Hi {props?.name},
                            </Text>
                        }
                        <Text style={[  props?.name ? Styles.poppinsMedium : Styles.poppinsSemiBold, props?.name ? Styles.fontSize14 : Styles.fontSize18, Styles.lineHeight24, Styles.colorBlack, props?.name ? Styles.marginBottom4 : Styles.marginBottom8]}>
                            {props.title}
                        </Text>
                        {
                            props.subtitle != undefined && (
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack]}>
                                    {props.subtitle}
                                </Text>
                            )
                        }
                    </View>
                )
            }
        </Fragment>

    )
}