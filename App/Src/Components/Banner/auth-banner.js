
/* 
    File: auth-banner.js
    Description:  auth banner component
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { Fragment } from 'react';
import { View, Text, Image } from 'react-native';

// manual import
import { Styles } from '../../../Theme';


export default function AuthBanner(props) {
    return (
        <Fragment>
            {/* banner image */}
            <Image source={props.imageurl} style={[Styles.height240,Styles.fullWidth]}
                resizeMode="stretch" />

            <View style={[Styles.marginTop40, Styles.paddingHorizontal16]}>
                {/* title */}
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize22, Styles.lineHeight25, Styles.colorBlack]}>{props.title}</Text>
                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight26, Styles.colorLightBlack]}>{props.subtitle}</Text>
            </View>
        </Fragment>

    )
}