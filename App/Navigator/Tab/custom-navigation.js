
/*
 *   File : custom-navigation.js
 *   Author URI : https://evoqins.com
 *   Description : custom navigation tab
 *   Integrations :
 *   Version : v1.1
 */

import React from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';


export default function CustomHeader(props) {

    const navigation = useNavigation();

    // navigation for notification
    function _handleNavigation() {
        navigation.goBack();
    }

    return (
        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginHorizontal16, Styles.paddingVertical8, Styles.marginTop16]}>
            {/* drawer navigation */}
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={_handleNavigation}
                style={[Styles.heightWidth36, Styles.borderRadius32, Styles.backgroundColorTealishBlue, Styles.center]}>
                <Icon name={'back-arrow'}
                    size={CONSTANTS.Width16}
                    color={COLORS.BLACK} />
            </TouchableOpacity>

            {/* user name */}
            {(props.type == 1) &&
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26,
                Styles.colorOrngoonGreen, Styles.marginLeft16]}>
                    {props.label}
                </Text>
            }
        </View>
    )
}