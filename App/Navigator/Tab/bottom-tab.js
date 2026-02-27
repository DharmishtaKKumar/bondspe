/*
 *   File : bottom-tab.js
 *   Author URI : https://evoqins.com
 *   Description : bottom tab file for app
 *   Integrations : @react-native-community/blur
 *   Version : v1.1
 */

import React, { Fragment, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from "@react-native-community/blur";

// manual import
import { COLORS, CONSTANTS, Styles } from '../../Theme';
import { useNavigation } from '@react-navigation/native';

const TABS = [
    {
        icon: 'home',
        label: 'Home'
    },
    {
        icon: 'life-goals',
        label: 'Life goals'
    },
    {
        icon: 'explore-funds',
        label: 'Explore fund'
    },
    {
        icon: 'portfolio',
        label: 'Portfolio'
    },
];

export default function TabElement(props) {

    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    useEffect(() => {
        console.log('props |', JSON.stringify(props));
    }, []);

    const _handleNavigation = (route) => {
        navigation.navigate(route);
    }

    return (
        <Fragment>
            <View style={[Styles.borderTopWidth2, Styles.position, Styles.fullWidth, { borderTopColor: '#F2F2F2', bottom: CONSTANTS.Width72 }]} />
            <BlurView style={[Styles.height72, Styles.fullWidth, Styles.position, { bottom: 0 }]}
                blurType={'light'}
                blurAmount={1}>

                <FlatList data={TABS}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    bounces={false}
                    overScrollMode={'never'}
                    keyExtractor={(item, i) => `key-${i}`}
                    contentContainerStyle={[Styles.paddingHorizontal20, Styles.fullWidth, Styles.spaceBetween]}
                    renderItem={({ item, index }) => {

                        let is_focused = props?.state?.index === index;
                        return (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleNavigation(props?.state?.routeNames[index])}
                                style={[Styles.rowCenter, is_focused && [Styles.paddingHorizontal20, Styles.marginVertical8, Styles.backgroundColorWhite, Styles.borderRadius100, Styles.cardShadowLite]]}>

                                <Icon name={is_focused ? `${item.icon}-active` : item.icon}
                                    size={CONSTANTS.Width24}
                                    color={(is_focused) ? COLORS.BLUE : COLORS.BLACK} />

                                {
                                    (is_focused) && (
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.marginLeft4, Styles.marginTop2, Styles.colorBlue]}>
                                            {item.label}
                                        </Text>
                                    )
                                }
                            </TouchableOpacity>
                        )
                    }} />
            </BlurView>
        </Fragment>
    )
}