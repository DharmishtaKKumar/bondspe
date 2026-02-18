/*
 *   File : bottom-tab.js
 *   Author URI : https://evoqins.com
 *   Description : bottom tab file for app
 *   Integrations :
 *   Version : v1.1
 */

import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from '@sbaiahmed1/react-native-blur';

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
]

export default function TabElement(props) {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    const _handleNavigation = (route) => {
        navigation.navigate(route);
    }

    return (
        <BlurView style={[Styles.height72, Styles.fullWidth, Styles.position, { bottom: -insets.bottom }]}
            blurType="light"
            blurAmount={3.5}>

            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingHorizontal20]}>
                {
                    TABS.map((item, index) => {

                        let is_focused = props?.state?.index === index;

                        return (
                            <TouchableOpacity key={index}
                                activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleNavigation(props?.state?.routeNames[index])}
                                style={[Styles.rowCenter, Styles.height72, is_focused && [Styles.height58, Styles.paddingHorizontal20, Styles.backgroundColorWhite, Styles.borderRadius100, Styles.cardShadowLite]]}>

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
                    })
                }
            </View>

            {/* <View style={[Styles.center, { height: CONSTANTS.Width72, backgroundColor: 'transparent' }]}>

                <View style={[Styles.rowCenter, (props.focused) && [Styles.backgroundColorWhite, Styles.marginVertical8, Styles.borderRadius42, Styles.paddingVertical16, Styles.paddingHorizontal20, Styles.cardShadowLite]]}>

                    <Icon name={ICONS[props.index]}
                        size={CONSTANTS.Width24}
                        color={(props.focused) ? COLORS.BLUE : COLORS.BLACK} />


                    {
                        (props.focused) && (
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.marginLeft4, Styles.marginTop2, Styles.colorBlue]}>
                                {LABELS[props.index]}
                            </Text>
                        )
                    }
                </View>
            </View> */}
        </BlurView >
    )
}