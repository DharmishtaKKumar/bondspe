
/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, ActivityIndicator } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from "@react-navigation/native";

import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function ConnectivityError() {

    const navigation = useNavigation();

    const [loading, setLoading] = useState(false);
    const [isNetwork, setIsNetwork] = useState(null);
    const [isAvailable, setIsAvailable] = useState(false);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isConnected) {
                setIsNetwork(state.isConnected);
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

    useEffect(() => {
        if (isNetwork == true) {
            navigation.navigate('home');
        }
    }, [isNetwork]);

    function _tryAgain() {
        setLoading(true);
        setIsAvailable(!isAvailable);
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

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
