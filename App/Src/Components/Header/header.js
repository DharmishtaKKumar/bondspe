/*
 *   File : header-tab.js
 *   Author URI : https://evoqins.com
 *   Description : header tab file for app
 *   Integrations :react-redux, @react-navigation/native
 *   Version : v1.1
 */

import React, { useState, useEffect } from 'react';
import { View, Text, Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';

export default function TabHeader(props) {

    //useNavigation variable
    const navigation = useNavigation();

    //useState variable
    const [data, setData] = useState(props.notificationCount);

    useEffect(() => {
        setData(props.notificationCount);
    }, [props.notificationCount])

    // user-name from redux
    const CUSTOMER_NAME = useSelector((state) => {
        if (props.type === 2) {
            return '';
        }
        return state.Reducer.USER_DATA?.name != undefined ? state.Reducer.USER_DATA?.name : null;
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

    return (
        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginHorizontal16, Styles.paddingVertical8, (props.type != 2) && Styles.marginVertical16]}>
            <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter]}>
                {/* drawer navigation */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    hitSlop={CONSTANTS.normalHitSlop}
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
                        <View style={[Styles.marginRight32, Styles.marginLeft8]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}
                                numberOfLines={1}>
                                Hello {CUSTOMER_NAME !== null ? CUSTOMER_NAME : ''},
                                {/* Dharmishta krishnakumar baby  */}
                            </Text>
                        </View>
                }
            </View>

            {/* check notification */}
            {
                (props.type != 2) &&
                <View style={[Styles.row]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={_navigateTo}>
                        <Icon name={'notification'}
                            size={CONSTANTS.Width24}
                            color={COLORS.BLACK} />
                    </TouchableOpacity>
                    {
                        (data > 0) &&
                        <View style={[Styles.marginLeftMinus8, Styles.marginTopMinus8]}>
                            <View style={[Styles.borderRadius10, Styles.heightWidth20, Styles.backgroundColorBlue, Styles.justifyCenter]}>
                                <Text style={[Styles.fontSize10, Styles.lineHeight17, Styles.interRegular, Styles.alignSelfCenter, Styles.colorWhite]}>
                                    {
                                        (data <= 99) ? (data) : '99+'
                                    }
                                </Text>
                            </View>
                        </View>
                    }
                </View>
            }
        </View >
    )
}