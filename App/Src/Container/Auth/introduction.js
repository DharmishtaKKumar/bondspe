/* File : introduction.js
 * Description : introduction screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :react-native-splash-screen,react-native-encrypted-storage,@react-navigation/native'
 * Version : v1.1
*/

import React, { useEffect, useContext, useState, useRef } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Image, Platform, FlatList, ScrollView } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';
import EncryptedStorage from 'react-native-encrypted-storage';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';
import { Statusbar } from '../../Components/Banner';

const CONTENT = [
    {
        image: require('../../../Assets/images/intro1.png'),
        title: 'A Partnership You Can Trust',
        content: 'A promise of secure systems, regulated platforms, and trustworthy investments.'
    },
    {
        image: require('../../../Assets/images/intro2.png'),
        title: 'A Vision \nThat Inspires',
        content: 'Guided by strong values and trust, index funds empower every investor’s journey.'
    },
    {
        image: require('../../../Assets/images/intro3.png'),
        title: 'Smart Fund Allocation',
        content: 'Make informed choices with secure, diversified, and high-return investment options.'
    },
    {
        image: require('../../../Assets/images/intro4.png'),
        title: 'Invest in India’s Top Indices',
        content: 'Secure, transparent, and diversified index fund investments at your fingertips.'
    },
];

export default function Introduction() {

    // navigation variable
    const navigation = useNavigation();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // useState variables
    const [activeIndex, setActiveIndex] = useState(0);

    // Callback to track visible items
    const _onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            console.log('viewableItems[0].index |', viewableItems[0].index);

            setActiveIndex(viewableItems[0].index);
        }
    }).current;

    // hide splashScreen
    useEffect(() => {
        SplashScreen.hide();
        _saveStatus();
    }, []);

    // handle app install status
    async function _saveStatus() {
        try {
            await EncryptedStorage.setItem("@NEW_USER", "true");
        } catch (error) {
            console.log(error);
        }
    }

    // handle get start
    function _handleStart() {
        try {
            signOut(false);
        } catch (error) {
            console.log("error", error)
        }
    }

    // handle navigation
    function _handleNavigation() {
        signOut(false);
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}>

                <ImageBackground source={require('../../../Assets/images/background_intro.png')}
                    style={[Styles.flexOne]}>
                    <View style={[Styles.center, Styles.marginBottom80]}>
                        {/* logo */}
                        <Image source={require('../../../Assets/images/logo.png')}
                            resizeMode='contain'
                            style={[Styles.width84, Styles.height74, Platform.OS == 'ios' && Styles.marginTop30]} />
                    </View>

                    <FlatList data={CONTENT}
                        bounces={false}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        overScrollMode={'never'}
                        keyExtractor={(item, i) => `key-${i}`}
                        pagingEnabled={true}
                        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                        onViewableItemsChanged={_onViewableItemsChanged}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.width]}>
                                    {/* introduction image */}
                                    <Image source={item.image}
                                        resizeMode='contain'
                                        style={[Styles.fullWidth, Styles.height240]} />

                                    {/* introduction content */}
                                    <View style={[Styles.paddingHorizontal16, Styles.marginTop46]}>

                                        <View style={[Styles.rowCenter, Styles.marginBottom8]}>
                                            {
                                                CONTENT.map((_, iIndex) => {
                                                    return (
                                                        <View key={iIndex}
                                                            style={[Styles.borderRadius100, Styles.marginRight8, iIndex == index ? [Styles.height6, Styles.width24, Styles.backgroundColorPrimary] : [Styles.height6, Styles.width6, { backgroundColor: '#9AC2FF' }]]} />
                                                    )
                                                })
                                            }
                                        </View>

                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize40, Styles.lineHeight48, Styles.colorBlack]}>
                                            {item?.title}
                                        </Text>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack, Styles.marginTop8]}>
                                            {item?.content}
                                        </Text>
                                    </View>
                                </View>
                            )
                        }} />

                    <View style={[Styles.fullWidth, Styles.marginBottom24]}>

                        {/* get started button */}
                        <View style={[Styles.marginTop32, Styles.paddingHorizontal16]}>
                            <PrimaryButton label={"Get Started"}
                                loading={false}
                                isDisabled={false}
                                onPress={() => _handleStart()} />
                        </View>

                        {/* navigation to login */}
                        <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                                Already have an account?
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleNavigation}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                    Login
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </View>
                </ImageBackground>
            </ScrollView>
        </SafeAreaView>
    )
}