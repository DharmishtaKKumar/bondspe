/*
 *   File : drawer-content.js
 *   Author URI : https://evoqins.com
 *   Description : Drawer screen for the APP
 *   Integrations :
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';


// manual import 
import { Styles, CONSTANTS, COLORS } from '../../Theme';






export default function DrawerContent({ navigation }) {

    // close drawer
    function _closeDrawer() {
        navigation.closeDrawer();
    }

    // drawer item
    function DrawerItem(props) {

        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginTop32]}
                onPress={() => _navigateTo(props.navigationId)}>

                {/* icon */}
                <View style={[Styles.row]}>
                    <Icon name={props.icon}
                        size={CONSTANTS.Width20}
                        color={COLORS.BLACK}
                        style={[Styles.marginLeft27]} />

                    {/* label */}
                    <Text style={[Styles.poppinsRegular, Styles.fontSize16, Styles.colorOrngoonGreen, Styles.marginLeft8]}>
                        {props.label}
                    </Text>
                </View>


                <Icon name={'back_arrow'}
                    size={CONSTANTS.Width12}
                    color={COLORS.BLACK}
                    style={[Styles.marginRight24, { transform: [{ rotate: "180deg" }] }]} />

            </TouchableOpacity>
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
                    <Icon name={'back_arrow'} color={COLORS.BLACK}
                        style={[Styles.fontSize12]} />
                </TouchableOpacity>


                {/* Profile */}
                <DrawerItem label={'Profile'}
                    navigationId={'profile'}
                    icon={'library_books'} />


                {/* Orders */}
                <DrawerItem label={'Orders'}
                    navigationId={'orders'}
                    icon={'library_books'} />

                {/* Manage SIPs */}
                <DrawerItem label={'Manage SIPs'}
                    navigationId={'manageSip'}
                    icon={'library_books'} />

                {/* Bank Accounts */}
                <DrawerItem label={'Bank Accounts'}
                    navigationId={'BankAccounts'}
                    icon={'library_books'} />

                {/* Reports */}
                <DrawerItem label={'Reports'}
                    navigationId={'reports'}
                    icon={'library_books'} />

                {/* Account settings */}
                <DrawerItem label={'Account settings'}
                    navigationId={'accountSettings'}
                    icon={'library_books'} />

                {/* Refer a friend */}
                <DrawerItem label={'Refer a friend'}
                    navigationId={'ReferFriend'}
                    icon={'library_books'} />

                {/* About us */}
                <DrawerItem label={'About us'}
                    navigationId={'Aboutus'}
                    icon={'library_books'} />

                {/* Support */}
                <DrawerItem label={'Support'}
                    navigationId={'Support'}
                    icon={'library_books'} />

                {/* Login/Signup */}
                <DrawerItem label={'Login/Signup'}
                    navigationId={'LoginSignup'}
                    icon={'library_books'} />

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
