/* 
    File: auth-banner.js
    Description:  auth banner component
    Author URI : https://evoqins.com
    Integration: react-native-config
    Version: V1.1
*/

import React, { Fragment } from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import Config from 'react-native-config';

// manual imports
import { CONSTANTS, Styles } from '../../../Theme';

// links
const TERMS_LINK = Config.TERMS_CONDITION;
const PRIVACY_LINK = Config.PRIVACY_POLICY;

export default function AuthFooterBanner(props) {

    // Function - opening link
    const _openLink = async (link) => {
        const is_supported = await Linking.canOpenURL(link);

        if (is_supported == true) {
            await Linking.openURL(link);
        }
    }

    return (
        <Fragment>
            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight15, Styles.colorLiteLightGrey, Styles.textAlignCenter]}>
                By continuing, you agree to our
            </Text>
            <View style={[Styles.rowCenter, Styles.justifyCenter, Styles.marginTop4, Styles.marginBottom16]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _openLink(TERMS_LINK)}
                    hitSlop={{ top: 20, bottom: 20 }}
                    style={[Styles.marginRight8]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.colorBlackCow, Styles.underLine]}>
                        Terms of services
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _openLink(PRIVACY_LINK)}
                    hitSlop={{ top: 20, bottom: 20 }}
                    style={[Styles.marginRight8]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.colorBlackCow, Styles.underLine]}>
                        Privacy Policy
                    </Text>
                </TouchableOpacity>
            </View>
        </Fragment>
    )
}