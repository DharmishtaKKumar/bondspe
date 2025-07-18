/* 
    File: auth-banner.js
    Description:  auth banner component
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { Fragment } from 'react';
import { View, Text, ImageBackground } from 'react-native';

// manual import
import { CONSTANTS, Styles, COLORS } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';

export default function AuthBanner(props) {
    return (
        <Fragment>
            {/* banner image */}
            <ImageBackground source={props.imageurl} style={[Styles.height258, Styles.fullWidth]}
                resizeMode={'stretch'}>

                {/* back navigation button */}
                {
                    (props.backButton) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={props.onPress}
                        style={[Styles.heightWidth32, Styles.borderRadius100, Styles.backgroundColorWhite, Styles.marginLeft16, Styles.marginTop16, Styles.center]}>
                        <Icon name={'back-arrow'} color={COLORS.BLACK}
                            style={[Styles.fontSize12]} />
                    </TouchableOpacity>
                }

            </ImageBackground>
            {
                props.type == 2 ? (
                    <View style={[Styles.marginTop8]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight29, Styles.colorBlack, Styles.textAlignCenter]}>
                            {props.title}
                        </Text>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize24, Styles.lineHeight29, Styles.colorBlack, Styles.textAlignCenter]}>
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