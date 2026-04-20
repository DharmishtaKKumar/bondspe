/*
 *   File : drawer-content.js
 *   Author URI : https://evoqins.com
 *   Description : Drawer screen for the APP
 *   Integrations : react-native-config, react-native-encrypted-storage
 *   Version : v1.1
 */

import React, { Fragment, useEffect, useRef, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Linking, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDrawerStatus } from '@react-navigation/drawer';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import Config from 'react-native-config';

// manual import 
import { Store } from '../../Store';
import { Styles, CONSTANTS, COLORS } from '../../Theme';
import { AuthContext } from '../route';
import { LogoutModal } from '../../Src/Components/Modal';

export default function DrawerContent({ navigation }) {

    // drawer open variable
    const isDrawerOpen = useDrawerStatus() === 'open';

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useRef variable
    const scrollRef = useRef(null);

    // useState variables
    const [navigationId, setNavigationId] = useState("");
    const [logStatus, setLogStatus] = useState(false);
    const [logoutModalVisible, setLogoutModalVisible] = useState(false);
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // scroll to top
    useEffect(() => {
        if (isDrawerOpen) {
            scrollRef.current.scrollTo({
                x: 0,
                y: 0, // Required
                animated: true
            });
        }
        _getLogStatus();
    }, [isDrawerOpen]);

    // close drawer
    function _closeDrawer() {
        navigation.closeDrawer();
    }

    function _handlefaq() {
        navigation.navigate('faqPage');
    }

    // handle navigation 
    function _handleNavigation(navigationId) {
        if (navigationId == null) {
            navigation.closeDrawer();
            setTimeout(() => {
                setLogoutModalVisible(true);
            }, 100);
            // _logOut();
        } else if (navigationId == 'login') {
            signOut(false);
        } else {
            navigation.navigate(navigationId);

        }
        _closeDrawer();
    }

    //Function - logout modal close
    function _logoutModalClose() {
        setLogoutModalVisible(false);
    }

    // get user log status
    async function _getLogStatus() {
        try {
            let user_token = null;
            // user_token = await EncryptedStorage.getItem('@ACCESS_TOKEN');
            user_token = await Store.getState().Reducer.USER_TOKEN;
            if (user_token != null) {
                setLogStatus(true);
            }
        } catch (error) {
            console.log('Encrypted Storage Error :: ', error)
        }
    }

    // function - handle log-out
    async function _logOut() {
        try {
            await EncryptedStorage.clear();
            Store.dispatch({ type: 'SIGN_IN', payload: null });
            Store.dispatch({ type: 'UPDATE_REFRESH_TOK', payload: null });
            Store.dispatch({ type: 'SIGN_IN', payload: null })
            Store.dispatch({ type: 'PROFILE', data: {} });
            await EncryptedStorage.setItem("@NEW_USER", "false");
            await EncryptedStorage.setItem('@WELCOME_MODAL', "true");

            signOut();

        } catch (e) {
            Toast.show({ type: 'failure', text1: 'error on logout' });
        }
    };

    // drawer item
    function DrawerItem(props) {

        return (
            <View>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginTop30, (props.navigationId == navigationId && false) && Styles.borderLeft4, Styles.borderColorBlue,]}
                    onPress={() => _handleNavigation(props.navigationId)}>
                    {/* icon */}
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginLeft32]}>
                        <Icon name={props.icon}
                            size={CONSTANTS.Width20}
                            color={(props.navigationId == navigationId && false) ? COLORS.BLUE : COLORS.BLACK} />

                        {/* label */}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize16, Styles.lineHeight20, Styles.marginLeft8, (props.navigationId == navigationId && false) ? Styles.colorBlue : Styles.colorOrngoonGreen]}>
                            {props.label}
                        </Text>
                    </View>


                    <Icon name={'back-arrow'}
                        size={CONSTANTS.Width12}
                        color={(props.navigationId == navigationId && false) ? COLORS.BLUE : COLORS.BLACK}
                        style={[Styles.marginRight24, { transform: [{ rotate: "180deg" }] }]} />

                </TouchableOpacity>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.center, Styles.backgroundColorWhite, Styles.borderBottomRightRadius24]}
            edges= {CONSTANTS.edges}>

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}
                style={[Styles.width258, Styles.backgroundColorWhite]}
                ref={scrollRef}>

                <View >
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
                    {
                        (SIGNUP_PROGRESS_DATA.kyc_data != undefined ? SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED' : null) &&
                        <DrawerItem label={'Manage bank'}
                            navigationId={'manage-bank'}
                            icon={'manage-bank'} />
                    }

                    {/* manage nominees */}
                    {
                        (SIGNUP_PROGRESS_DATA.kyc_data != undefined ? SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED' : null) &&
                        <DrawerItem label={'Manage nominee'}
                            navigationId={'manage-nominee'}
                            icon={'manage-nominee'} />
                    }

                    {
                        // (SIGNUP_PROGRESS_DATA.kyc_data != undefined ? SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED' : null) &&
                        <DrawerItem label={'Manage family'}
                            navigationId={'manage-family'}
                            icon={'manage-nominee'} />
                    }

                    {/* Reports */}
                    {
                        (SIGNUP_PROGRESS_DATA.kyc_data != undefined ? SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED' : null) &&
                        <DrawerItem label={'Reports'}
                            navigationId={'reports'}
                            icon={'reports'} />
                    }

                    {/* risk profiling */}
                    <DrawerItem label={'Risk profiling'}
                        navigationId={'personalFinance'}
                        icon={'risk-profiling'} />

                    {/* risk profiling */}
                    <DrawerItem label={'PMS'}
                        navigationId={'portfolio-management-services'}
                        icon={'risk-profiling'} />

                    {/* calculator */}
                    <DrawerItem label={'Calculator'}
                        navigationId={'calculator'}
                        icon={'calculator'} />

                    {/* Account settings */}
                    {/* <DrawerItem label={'Account settings'}
                        navigationId={'accountSettings'}
                        icon={'account-settings'} /> */}

                    {/* About us */}
                    <DrawerItem label={'About us'}
                        navigationId={'aboutUs'}
                        icon={'about-us'} />

                    {/* Support  */}
                    <DrawerItem label={'Support'}
                        navigationId={'support'}
                        icon={'support'} />

                    {/* Login / Signup */}
                    {
                        (!logStatus) ?
                            <Fragment >
                                <DrawerItem label={'Login/Signup'}
                                    navigationId={'login'}
                                    icon={'login'} />
                            </Fragment>
                            :
                            <Fragment >
                                <DrawerItem label={'Logout'}
                                    navigationId={null}
                                    icon={'login'} />
                            </Fragment>
                    }

                    <View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => Linking.openURL(Config.TERMS_CONDITION)}
                            style={[Styles.marginTop58, Styles.marginLeft22]}>
                            <Text style={[Styles.fontSize12, Styles.poppinsRegular, Styles.underLine, Styles.colorSecondaryGrey]}>
                                Terms & conditions
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[Styles.marginTop8, Styles.marginBolttom59]}
                            activeOpacity={CONSTANTS.activeOpacity}
                            // onPress={() => _handleNavigation('faqPage')}>
                            onPress={() => Linking.openURL(Config.PRIVACY_POLICY)}>
                            <Text style={[Styles.fontSize12, Styles.poppinsRegular, Styles.colorSecondaryGrey, Styles.underLine, Styles.marginLeft22]}>
                                Privacy policy
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[Styles.marginTop8]}
                            activeOpacity={CONSTANTS.activeOpacity}
                            // onPress={() => _handleNavigation('faqPage')}>
                            onPress={() => Linking.openURL(Config.FAQ_LINK)}>
                            <Text style={[Styles.fontSize12, Styles.poppinsRegular, Styles.colorSecondaryGrey, Styles.underLine, Styles.marginLeft22]}>
                                FAQs
                            </Text>
                        </TouchableOpacity>

                        <View style={[Styles.marginTop8, Styles.marginBottom59]}>
                            <Text style={[Styles.fontSize12, Styles.poppinsRegular, Styles.colorSecondaryGrey, Styles.marginLeft22]}>
                                Version - {Platform.OS == 'android' ? Config.APP_VERSION_ANDROID : Config.APP_VERSION_IOS}
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {
                (logoutModalVisible == true) &&
                <LogoutModal show={logoutModalVisible}
                    onContinue={() => _logOut()}
                    onClose={() => _logoutModalClose()}
                />
            }
        </SafeAreaView>
    )
}
