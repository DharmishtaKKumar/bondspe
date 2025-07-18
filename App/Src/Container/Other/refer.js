/*
    File: refer.js
    Description:  refer screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React from 'react';
import { Text, View, TouchableOpacity, Linking, Image, Share, Alert, Platform } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import Config from 'react-native-config';

export default function Refer() {

    //handle whats app link
    async function _openUrl() {
        let url = `whatsapp://send?phone=${+91987654321}&text=${''}`
        let indexFund_url = 'https://indexfundssahihai.com/contact-us'

        try {
            const supported = await Linking.canOpenURL(url);
            console.log('supported |', supported);
            if (supported == true) {
                await Linking.openURL(url);
            } else {
                await Linking.openURL(indexFund_url);
            }
        } catch (error) {
            console.log('error |', error);
        }
    };

    // handle share link
    async function _handleSharelink() {
        // try {
        //     const result = await Share.share({
        //         message:
        //             'need to add link here'
        //     });

        // } catch (error) {
        //     Alert.alert(error.message);
        // }

        if (Platform.OS == "android") {
            await Linking.openURL(Config.ANDROID_INVITE_LINK);
        } else {
            await Linking.openURL(Config.IOS_INVITE_LINK);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Refer a friend"} />

            <View style={[Styles.paddingTop32, Styles.alignSelfCenter]}>
                <Image source={require('../../../Assets/images/refer.png')}
                    resizeMode='contain'
                    style={[Styles.heightWidth192]} />
            </View>

            <View style={[Styles.paddingTop24, Styles.paddingHorizontal16, Styles.marginRight88]}>
                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                    {/* Refer a Friend and Grow Your Wealth Together! */}
                    Share the joy of wealth: Refer a friend now!
                </Text>
            </View>

            <View style={[Styles.paddingHorizontal16, Styles.paddingTop4]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorLightBlack]}>
                    Want to make investing more rewarding? Invite your friends to join{' '}
                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        Index Funds Sahi Hai,{' '}
                    </Text>
                    and let’s all enjoy financial freedom.
                </Text>
            </View>

            {/* inviting links */}
            <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={_handleSharelink}
                    style={[Styles.row, Styles.alignSelfCenter, Styles.alignItemsFlexEnd]}>
                    <Icon name='share-line'
                        size={CONSTANTS.Width24}
                        color={COLORS.LIGHT_LITE_GREEN}
                        style={[Styles.paddingRight8]} />
                    <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorLightLiteGreen]}>
                        Share invite link
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.row, Styles.marginBottom24, Styles.marginTop20, Styles.paddingVertical12, Styles.borderRadius24, Styles.marginHorizontal16, Styles.alignItemsCenter, Styles.justifyCenter, Styles.backgroundColorLightLiteGreen]}
                    onPress={() => _openUrl()}>
                    <Icon name='whatsApp'
                        size={CONSTANTS.Width24}
                        color={COLORS.WHITE}
                        style={[Styles.paddingRight8]} />
                    <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorWhite]}>
                        Invite via WhatsApp
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>

    )
}
