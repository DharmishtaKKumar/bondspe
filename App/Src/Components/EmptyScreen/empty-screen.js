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
    const [image, setImage] = useState(props.image);
    const [title, setTitle] = useState(props.title);
    const [message, setMessage] = useState(props.message);

    return (
        <View style={[Styles.flexGrowOne, Styles.center]}>
            <Image source={image}
                style={[Styles.width216, Styles.height178]}
                resizeMode={"contain"} />

            {/* title */}
            <View style={[Styles.marginTop24]}>
                <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.colorBlack]}>
                    {title}
                </Text>
            </View>

            {/* message */}
            <View style={[Styles.marginTop4, Styles.paddingHorizontal50]}>
                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsRegular, Styles.colorLightBlack, Styles.textAlignCenter]}
                    // numberOfLines={2}
                    >
                    {message}
                </Text>
            </View>
        </View>
    );
}

