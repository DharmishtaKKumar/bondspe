/* 
    File: apple-login.js
    Description:  apple login button component
    Author URI : https://evoqins.com
    Integration: @invertase/react-native-apple-authentication, @react-native-firebase/auth
    Version: V1.1
*/

import React, { Fragment } from "react";
import { TouchableOpacity, Image, Platform } from "react-native";
import { appleAuth, appleAuthAndroid } from '@invertase/react-native-apple-authentication';
import auth from '@react-native-firebase/auth';

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";

export default function AppleLoginButton(props) {

    // Function - generating random id
    function _generateRandomId() {
        return Math.floor(1000000000 + Math.random() * 9000000000).toString();
    }

    // Function - handling apple login
    async function onAppleButtonPress() {
        if (Platform.OS == 'android') {

            const rawNonce = _generateRandomId();
            const state = _generateRandomId();

            // Configure the request
            appleAuthAndroid.configure({
                //TODO:- needs to replace clientId and redirectUri with proper ones

                // The Service ID you registered with Apple
                clientId: 'https://indexfundssahihai.com',

                // Return URL added to your Apple dev console. We intercept this redirect, but it must still match
                // the URL you provided to Apple. It can be an empty route on your backend as it's never called.
                redirectUri: 'https://indexfundssahihai.com',

                // The type of response requested - code, id_token, or both.
                responseType: appleAuthAndroid.ResponseType.ALL,

                // The amount of user information requested from Apple.
                scope: appleAuthAndroid.Scope.ALL,

                // Random nonce value that will be SHA256 hashed before sending to Apple.
                nonce: rawNonce,

                // Unique state value used to prevent CSRF attacks. A UUID will be generated if nothing is provided.
                state,
            });

            // Open the browser window for user sign in
            const data = await appleAuthAndroid.signIn();

            console.log('data |', data);
            props.onSelect && props.onSelect(data);
        } else if (Platform.OS == 'ios') {
            // Start the sign-in request
            const appleAuthRequestResponse = await appleAuth.performRequest({
                requestedOperation: appleAuth.Operation.LOGIN,
                requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
            });

            // Ensure Apple returned a user identityToken
            if (!appleAuthRequestResponse.identityToken) {
                throw new Error('Apple Sign-In failed - no identify token returned');
            }

            // Create a Firebase credential from the response
            const { identityToken, nonce } = appleAuthRequestResponse;
            const appleCredential = auth.AppleAuthProvider.credential(identityToken, nonce);

            // Sign the user in with the credential
            let data = await auth().signInWithCredential(appleCredential);
            console.log('data |', data);
            props.onSelect && props.onSelect(data);
        }
    }

    var IS_SUPPORTED = false;
    if (Platform.OS == 'ios') {
        IS_SUPPORTED = appleAuth.isSupported;
    } else if (Platform.OS == 'android') {
        IS_SUPPORTED = appleAuthAndroid.isSupported;
    }

    return (
        <Fragment>
            {
                (IS_SUPPORTED == true) && (
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => onAppleButtonPress()}
                        style={[Styles.heightWidth44, Styles.center, Styles.backgroundColorWhite, Styles.borderRadius12, Styles.borderWidth2, Styles.borderColorLiteLightGrey, Styles.marginLeft24, Styles.primaryCardShadow]}>
                        <Image source={require('../../../Assets/images/apple-icon.png')}
                            resizeMode={'contain'}
                            style={[Styles.heightWidth20]} />
                    </TouchableOpacity>
                )
            }
        </Fragment>
    )
}