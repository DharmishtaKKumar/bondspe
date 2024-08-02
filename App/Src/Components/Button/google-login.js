/* 
    File: google-login.js
    Description:  google login button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { memo } from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default memo(GoogleLogin);
function GoogleLogin(props) {

    async function _handleOnPress() {
        GoogleSignin.configure({
            offlineAccess: true,
            webClientId: "624755345286-45pn3lnuv86desflig8a5eq21dt081iv.apps.googleusercontent.com",
            scopes: ['profile', 'email']
        });

        try {
            await GoogleSignin.hasPlayServices();
            const userInfo = await GoogleSignin.signIn();
            console.log('userInfo ::=>', userInfo);
            if (userInfo) {
                props.onSelect(userInfo);
                console.log('user info is ready');
            }
        } catch (error) {
            if (error.code === statusCodes.SIGN_IN_CANCELLED) {
                console.log('user cancelled sign in');
                // user cancelled the login flow
            } else if (error.code === statusCodes.IN_PROGRESS) {
                console.log('user  in progress ')
                // operation (f.e. sign in) is in progress already
            } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
                // play services not available or outdated
                console.log('paly store not available');
            } else {
                console.log('internal error', error)
                // some other error happened
            }

        };
    };

    return (
        <View>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleOnPress()}
                style={[Styles.primaryCardShadow]}>
                <Image source={require("../../../Assets/images/google_email.png")}
                    resizeMode={'contain'}
                    style={[Styles.heightWidth44]} />
            </TouchableOpacity>
        </View>
    )
}