

/*
 *   File : header-tab.js
 *   Author URI : https://evoqins.com
 *   Description : header tab file for app
 *   Integrations :
 *   Version : v1.1
 */

import React from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';


export default function TabHeader(props) {

    const navigation = useNavigation();


    // open drawer
    function _openDrawer() {
        navigation.openDrawer();
    }

    // navigation for notification
    function _navigateTo() {
        navigation.navigate('notification');
        console.log('navigation to notification page');
    }
    return (
        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginHorizontal16,Styles.paddingVertical8,Styles.marginTop16]}>
            <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter]}>
                {/* drawer navigation */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={_openDrawer}>
                    <Icon name={'menu'}
                        size={CONSTANTS.Width24}
                        color={COLORS.BLACK} />
                </TouchableOpacity>

                {/* user name */}
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack, Styles.marginLeft8]}
                    numberOfLines={1}>
                    Hello Yeshu Gajanan Deshmukh llajajdljlk fj
                </Text>
            </View>

            {/* check notification */}
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={_navigateTo}>
                <Icon name={'notification'}
                    size={CONSTANTS.Width24}
                    color={COLORS.BLACK} />
            </TouchableOpacity>
        </View>
    )
}