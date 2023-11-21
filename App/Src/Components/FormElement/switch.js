
/*
 *   File : switch.js
 *   Author URI : https://evoqueinnovativelab.com
 *   Description : toggle button component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';

// manual import
import { Styles } from '../../../Theme';

export default function Switch(props) {

    const [isEnabled, setIsEnabled] = useState(props.active);

    useEffect(() => {
        setIsEnabled(props.active);
    }, [props.active]);

    const _toggleSwitch = () => {
        props.onChange();
        setIsEnabled(!isEnabled);
    };

    return (
        <View>
            <TouchableOpacity activeOpacity={1}
                onPress={_toggleSwitch}>
                {
                    (isEnabled == true) ?
                        <Image source={require('../../../Assets/images/toggle_select.png')}
                            resizeMode={'contain'}
                            style={[Styles.height24,Styles.Width48,Styles.backgroundColorGreen]} />
                        :
                        <Image source={require('../../../Assets/images/toggle_select.png')}
                            resizeMode={'contain'}
                            style={[Styles.height24,Styles.Width48,Styles.backgroundColorRed]} />
                }
            </TouchableOpacity>
        </View>
    );
}
