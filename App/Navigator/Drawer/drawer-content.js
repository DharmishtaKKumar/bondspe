/*
 *   File : drawer-content.js
 *   Author URI : https://evoqins.com
 *   Description : Drawer screen for the APP
 *   Integrations :
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useDrawerStatus } from '@react-navigation/drawer';


// manual import 
import { Styles, CONSTANTS, COLORS } from '../../Theme';


export default function DrawerContent({ navigation }) {

    const isDrawerOpen = useDrawerStatus() === 'open';

    // useRef variable

    const scrollRef = useRef(null);
    const [navigationId, setNavigationId] = useState("");

    // scroll to top
    useEffect(() => {
        if (isDrawerOpen) {
            scrollRef.current.scrollTo({
                x: 0,
                y: 0, // Required
                animated: true
            })
        }
    }, [isDrawerOpen]);
    
    // close drawer
    function _closeDrawer() {
        navigation.closeDrawer();
    }

    // handle navigation 
    function _handleNavigation(navigationId) {
        setNavigationId(navigationId);
        navigation.navigate(navigationId);
        _closeDrawer();
    }

    // drawer item
    function DrawerItem(props) {

        return (
            <View>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginTop30, (props.navigationId == navigationId) && Styles.borderLeft4, Styles.borderColorBlue,]}
                    onPress={() => _handleNavigation(props.navigationId)}>
                    {/* icon */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginLeft32]}>
                        <Icon name={props.icon}
                            size={CONSTANTS.Width20}
                            color={(props.navigationId == navigationId) ? COLORS.BLUE : COLORS.BLACK} />

                        {/* label */}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize16, Styles.marginLeft8, (props.navigationId == navigationId) ? Styles.colorBlue : Styles.colorOrngoonGreen,]}>
                            {props.label}
                        </Text>
                    </View>


                    <Icon name={'back-arrow'}
                        size={CONSTANTS.Width12}
                        color={(props.navigationId == navigationId) ? COLORS.BLUE : COLORS.BLACK}
                        style={[Styles.marginRight24, { transform: [{ rotate: "180deg" }] }]} />

                </TouchableOpacity>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.center]}
            forceInset={CONSTANTS.forceInset}>


            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}
                ref={scrollRef}>

                <View style={[Styles.width258, Styles.backgroundColorWhite, Styles.borderBottomRightRadius24]}>

                    {/* back navigation button */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={_closeDrawer}
                        style={[Styles.heightWidth32, Styles.borderRadius100, Styles.backgroundColorTealishBlue, Styles.marginLeft32, Styles.marginTop48, Styles.center]}>
                        <Icon name={'back-arrow'}
                            color={COLORS.BLACK}
                            style={[Styles.fontSize12]} />
                    </TouchableOpacity>


                    {/* Profile */}
                    <DrawerItem label={'Profile'}
                        navigationId={'profile'}
                        icon={'profile'} />


                    {/* Orders */}
                    <DrawerItem label={'Orders'}
                        navigationId={'orders'}
                        icon={'orders'} />

                    {/* Manage SIPs */}
                    <DrawerItem label={'Manage SIPs'}
                        navigationId={'manageSip'}
                        icon={'manage-sip'} />

                    {/* Bank Accounts */}
                    <DrawerItem label={'Manage bank'}
                        navigationId={'manageBank'}
                        icon={'manage-bank'} />

                    {/* Bank Accounts */}
                    <DrawerItem label={'Manage nominee'}
                        navigationId={'managenominee'}
                        icon={'manage-nominee'} />

                    {/* Reports */}
                    <DrawerItem label={'Reports'}
                        navigationId={'reports'}
                        icon={'reports'} />
                    
                    {/* Bank Accounts */}
                    <DrawerItem label={'Risk profiling'}
                        navigationId={'personalFinance'}
                        icon={'manage-risk'} />

                    {/* Refer a friend */}
                    <DrawerItem label={'Calculator'}
                        navigationId={'calculator'}
                        icon={'calculator'} />


                    {/* Account settings */}
                    <DrawerItem label={'Account settings'}
                        navigationId={'accountSettings'}
                        icon={'account-settings'} />


                    {/* About us */}
                    <DrawerItem label={'About us'}
                        navigationId={'Aboutus'}
                        icon={'about-us'} />

                    {/* Support */}
                    <DrawerItem label={'Support'}
                        navigationId={'Support'}
                        icon={'supportlike'} />

                    {/* Login/Signup */}
                    <DrawerItem label={'Login/Signup'}
                        navigationId={'LoginSignup'}
                        icon={'login'} />



                    <TouchableOpacity style={[Styles.marginTop58]} activeOpacity={CONSTANTS.activeOpacity}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.underLine, Styles.marginLeft22]}>
                            Terms & conditions
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[Styles.marginTop8, Styles.marginBottom59]} activeOpacity={CONSTANTS.activeOpacity}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.underLine, Styles.marginLeft22]}>
                            Privacy policy & FAQ
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView >

    )
}
