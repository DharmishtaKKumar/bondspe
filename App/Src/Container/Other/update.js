/*
 *   File : update.js
 *   Author URI : https://evoqins.com
 *   Description : update screen 
 *   Integrations : @react-navigation/native
 *   Version : v1.1
 */

import React, { useEffect } from "react";
import { View, Text, Image, Linking, BackHandler, Platform, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

// manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { Statusbar } from "../../Components/Banner";

export default function Update(props) {

    // navigation declaration
    const navigation = useNavigation();

    //handling physical back button
    useEffect(() => {
        const backAction = () => {
            // if (!navigation.isFocused() && (props.route.params.currentVersion >= props.route.params.newVersion)) {
            //     // console.log('current>new')
            //     return false;
            // }
            // if (navigation.isFocused() && (props.route.params.currentVersion < props.route.params.newVersion)) {
            //     // console.log('new>current')
            //     return true;
            // }
            // console.log("new version is available");
            return false;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove("hardwareBackPress", backAction);
    }, [navigation]);

    // open url
    async function _openUrl() {
        let android_url = 'https://play.google.com/store/apps/details?id=com.indexfundssahihai&hl=en_IN&gl=US';
        let ios_url = 'https://apps.apple.com/in/app/index-funds-sahi-hai/id6479699118';
        let url = Platform.OS == 'ios' ? ios_url : android_url;

        const supported = await Linking.canOpenURL(url);
        await Linking.openURL(url);
        if (supported) {
            await Linking.openURL(url);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.alignItemsCenter, Styles.justifyCenter, Styles.backgroundColorWhite,]}
            edges= {['top', 'bottom']}>

            {/* status bar */}
            <Statusbar />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                contentContainerStyle={[Styles.alignItemsCenter, Styles.justifyCenter]}
                showsVerticalScrollIndicator={false}>

                {/* image */}
                <View style={[Styles.paddingTop86]}>
                    <Image style={[Styles.width258, Styles.height172, Styles.marginTop56]}
                        resizeMode={'contain'}
                        source={require('../../../Assets/images/update.png')} />
                </View>

                {/* title and description */}
                <View style={[Styles.paddingTop24]}>
                    <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlack, Styles.textAlignCenter]}>
                        We're better than ever
                    </Text>

                    <View style={[Styles.paddingHorizontal32, Styles.paddingTop8]}>
                        <Text style={[Styles.manropeRegular, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack, Styles.textAlignCenter]}
                            numberOfLines={2}>
                            The new version of the application is now available in play store. Update now.
                        </Text>
                    </View>
                </View>

                {/* update button */}
                <View style={[Styles.flexOne, Styles.width244, Styles.paddingHorizontal16, Styles.paddingTop10, Styles.paddingTop32, Styles.paddingBottom24]}>
                    <PrimaryButton label={'Update now'}
                        onPress={() => _openUrl()} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
