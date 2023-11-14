
/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo
 * Version : v1.1
*/

import React, { useState, useEffect, useContext } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, ActivityIndicator } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AuthContext } from "../../../Navigator/route";
import EncryptedStorage from 'react-native-encrypted-storage';

export default function ConnectivityError(props) {

    // navigation variable
    const navigation = useNavigation();

    // context variable
    const { unlock } = useContext(AuthContext);

    // useState variable
    const [loading, setLoading] = useState(false);
    const [isNetwork, setIsNetwork] = useState(null);
    const [isAvailable, setIsAvailable] = useState(false);
    const [type, setType] = useState(props.route.params.type);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            console.log('state connected ::=>', state.isConnected);
            if (state.isConnected) {
                _handleNavigation();
                // setIsNetwork(state.isConnected);
            }
        });
        return () => unsubscribe();

    }, [isAvailable]);

    useEffect(() =>
        navigation.addListener('beforeRemove', (e) => {
            if (isNetwork == true) {
                return;
            }
            e.preventDefault();
        }), []
    );

    // handle try again
    function _tryAgain() {
        setLoading(true);
        setIsAvailable(!isAvailable);
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    // handle try again navigation 
    function _handleNavigation() {
        if (type == 1) {
            // _navigateToUnlock();
            navigation.navigate('unlock');
        } else if (type == 2) {
            navigation.navigate('login');
        } else {
            navigation.navigate('home');
        }
    }

    // handle navigation to unlock
    // async function _navigateToUnlock() {
    //     let refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
    //     setTimeout(()=> {
    //         unlock(refresh_token);
    //     }, 200);
    // };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.center, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            <View style={[Styles.center]}>
                <View style={[Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.textAlignCenter]}
                        numberOfLines={1}>
                        No internet connection
                    </Text>
                </View>


                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    disabled={loading}
                    onPress={() => { _tryAgain() }}
                    style={[Styles.backgroundColorBlue, Styles.center, Styles.padding16, Styles.marginTop16]}>
                    {
                        loading ?
                            <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                            :
                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorWhite, Styles.textAlignCenter]}>
                                Try again
                            </Text>
                    }
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    )
}
