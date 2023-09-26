/*
 *   File : empty-screen.js
 *   Author URI : https://evoqins.com
 *   Description : List empty component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useState, } from 'react';
import { View, Text, Image } from 'react-native';

// manual import
import { Styles } from '../../../Theme';


export default function EmptyScreen(props) {
    const [title, setTitle] = useState(props.title);
    const [message, setMessage] = useState(props.message);

    return (
        <View style={[Styles.flexGrowOne, Styles.center]}>
            <Image source={require('../../../Assets/images/empty_screen.png')}
                resizeMode={'contain'}
                style={[Styles.width197, Styles.height171]} />

            {/* title */}
            <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.colorBlack, Styles.marginTop16]}>
                {title}
            </Text>

            {/* message */}
            <Text style={[Styles.poppinsRegular,Styles.fontSize12,Styles.lineHeight16,Styles.colorLightBlack,Styles.textAlignCenter,Styles.width258,Styles.marginTop4]}
                numberOfLines={2}>
                {message}
            </Text>
        </View>
    );
}

