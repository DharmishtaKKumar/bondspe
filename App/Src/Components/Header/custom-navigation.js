/*
 *   File : custom-navigation.js
 *   Author URI : https://evoqins.com
 *   Description : custom navigation tab
 *   Integrations : @react-navigation/native
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';

export default function CustomHeader(props) {

    //useNavigation variable
    const navigation = useNavigation();

    // navigation for notification
    function _handleNavigation() {
        props.onBack ? props.onBack() : navigation.goBack();
    }

    return (
        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginRight32, (props.marginBottom == false) ? [Styles.paddingTop16, Styles.paddingHorizontal16] : [Styles.padding16], [props.containerStyle && props.containerStyle]]}>
            {/* drawer navigation */}
            {
                (props.isHideIcon != true) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={_handleNavigation}
                        style={[Styles.heightWidth32, Styles.center, Styles.marginRight16, !props.isV2 && [Styles.borderRadius32, Styles.backgroundColorTealishBlue]]}>
                        <Icon name={props.isV2 ? 'right-arrow' : 'back-arrow'}
                            size={props.isV2 ? CONSTANTS.Width24 : CONSTANTS.Width14}
                            color={COLORS.BLACK}
                            style={[props.isV2 && [Styles.transForm180]]} />
                    </TouchableOpacity>
            }

            {
                (props.image) &&
                 <View style={[Styles.heightWidth48, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center, Styles.marginRight16]}>
                    <Image source={{ uri: props.image }}
                        style={[Styles.heightWidth32]}
                        resizeMode='contain' />
                </View>
            }

            {/* user name */}
            {(props.type == 1) &&
                <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack, Styles.flexOne]}
                    numberOfLines={props?.numberOfLines}>
                    {props.label}
                </Text>
            }
        </View>
    )
}