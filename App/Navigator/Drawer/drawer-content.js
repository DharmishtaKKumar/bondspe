/*
 *   File : drawer-content.js
 *   Author URI : https://evoqins.com
 *   Description : Drawer screen for the APP
 *   Integrations :
 *   Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';


// manual import 
import { Styles, CONSTANTS, COLORS } from '../../Theme';


export default function DrawerContent({ navigation }) {

    const [navigationId, setNavigationId] = useState("");

    // close drawer
    function _closeDrawer() {
        navigation.closeDrawer();
    }

    // handle navigation 
    function _handleNavigation(navigationId) {
        // _navigateTo(navigationId);
        setNavigationId(navigationId);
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


                    <Icon name={'back_arrow'}
                        size={CONSTANTS.Width12}
                        color={(props.navigationId == navigationId) ? COLORS.BLUE : COLORS.BLACK}
                        style={[Styles.marginRight24, { transform: [{ rotate: "180deg" }] }]} />

                </TouchableOpacity>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.center, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}
                style={[Styles.width258, Styles.flexOne]}>

                {/* back navigation buttton */}

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={_closeDrawer}
                    style={[Styles.heightWidth32, Styles.borderRadius100, Styles.backgroundColorTealishBlue, Styles.marginLeft32, Styles.marginTop48, Styles.center]}>
                    <Icon name={'back_arrow'}
                        size={CONSTANTS.Width32}
                        color={COLORS.BLACK}
                        style={[Styles.transForm180]} />
                </TouchableOpacity>


                {/* Profile */}
                <DrawerItem label={'Profile'}
                    navigationId={'profile'}
                    icon={'profile'} />


                {/* Orders */}
                <DrawerItem label={'Orders'}
                    navigationId={'orders'}
                    icon={'document-text'} />

                {/* Manage SIPs */}
                <DrawerItem label={'Manage SIPs'}
                    navigationId={'manageSip'}
                    icon={'favorite-chart'} />

                {/* Bank Accounts */}
                <DrawerItem label={'Manage bank'}
                    navigationId={'manageBank'}
                    icon={'wallet-add'} />

                {/* Bank Accounts */}
                <DrawerItem label={'Manage nominee'}
                    navigationId={'managenominee'}
                    icon={'people'} />

                {/* Reports */}
                <DrawerItem label={'Reports'}
                    navigationId={'reports'}
                    icon={'book'} />


                {/* Refer a friend */}
                <DrawerItem label={'Calculator'}
                    navigationId={'calculator'}
                    icon={'calculator'} />


                {/* Account settings */}
                <DrawerItem label={'Account settings'}
                    navigationId={'accountSettings'}
                    icon={'profile-delete'} />


                {/* About us */}
                <DrawerItem label={'About us'}
                    navigationId={'Aboutus'}
                    icon={'people'} />

                {/* Support */}
                <DrawerItem label={'Support'}
                    navigationId={'Support'}
                    icon={'like'} />

                {/* Login/Signup */}
                <DrawerItem label={'Login/Signup'}
                    navigationId={'LoginSignup'}
                    icon={'login'} />



                <TouchableOpacity style={[Styles.marginTop8]} activeOpacity={CONSTANTS.activeOpacity}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.underLine, Styles.marginLeft22]}>
                        Terms & conditions
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={[Styles.marginTop8]} activeOpacity={CONSTANTS.activeOpacity}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.underLine, Styles.marginLeft22]}>
                        Privacy policy & FAQ
                    </Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView >
    )
}
