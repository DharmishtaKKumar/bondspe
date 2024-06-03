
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
            <View style={[Styles.marginTop32, Styles.paddingHorizontal16]}>
                {/* title */}
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize22, Styles.lineHeight25, Styles.colorBlack, Styles.paddingBottom2]}>
                    {props.title}
                </Text>
                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight26, Styles.colorLightBlack]}>
                    {props.subtitle}
                </Text>
            </View>
        </Fragment>

    )
}