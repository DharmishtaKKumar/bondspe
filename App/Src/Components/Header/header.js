

/*
 *   File : header-tab.js
 *   Author URI : https://evoqins.com
 *   Description : header tab file for app
 *   Integrations :
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Store } from '../../../Store';


export default function TabHeader(props) {

    const navigation = useNavigation();

    // user-name from redux
    const userName = useSelector( (state) => { 
        if (props.type != 2) {
            return state.Reducer.USER_DATA?.name != undefined ? state.Reducer.USER_DATA?.name : null 
        } else {
            return '';
        }
    });


    // open drawer
    function _openDrawer() {
        Keyboard.dismiss();
        navigation.openDrawer();
    }

    // navigation for notification
    function _navigateTo() {
        navigation.navigate('notification');
    }
    // console.log("notification count ||", Store.getState().Reducer.NOTIFICATION_COUNT);
    return (
        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginHorizontal16, Styles.paddingVertical8, (props.type != 2) && Styles.marginTop16]}>
            <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter]}>
                {/* drawer navigation */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    hitSlop={{ left: 10, right: 10, bottom: 10, top: 10 }}
                    onPress={_openDrawer}>
                    <Icon name={'menu'}
                        size={CONSTANTS.Width24}
                        color={COLORS.BLACK} />
                </TouchableOpacity>

                {/* user name */}
                {
                    (props.type === 2) ?    //? TYPE-2 =>  updated Header-tab for screens in bottom-tab
                        <Text style={[Styles.fontSize18, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack, Styles.marginHorizontal16, Styles.marginVertical16]}>
                            {props.title}
                        </Text>
                        :
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack, Styles.marginLeft8]}
                            numberOfLines={1}>
                                Hello {userName !== null ? userName : ''},
                        </Text>
                }
            </View>

            {/* check notification */}
            {
                (props.type != 2) &&
                <View>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={_navigateTo}>
                        <Icon name={'notification'}
                            size={CONSTANTS.Width24}
                            color={COLORS.BLACK} />
                    </TouchableOpacity>
                </View>
            }


        </View>
    )
}