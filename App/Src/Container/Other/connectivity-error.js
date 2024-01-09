
/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo
 * Version : v1.1
*/

import React, { useState, useEffect, useContext } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, ActivityIndicator, Image, BackHandler } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from "@react-navigation/native";

// manual import
import { AuthContext } from "../../../Navigator/route";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Store } from "../../../Store";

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
            if (state.isInternetReachable) {
                console.log('state connected ::=>', state.isConnected);
                setIsNetwork(state.isConnected);
            }
        });
        return () => unsubscribe();

    }, [isAvailable]);

    useEffect(() => {
        if (isNetwork == true) {
            _handleNavigation();
        }
    }, [isNetwork]);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            return true;
        });
        return () => backHandler.remove();
    }, []);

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
        if (type == 3) {
            _navigateToUnlock();
        } else {
            navigation.popToTop();
        }
    }

    // handle navigation to unlock
    async function _navigateToUnlock() {
        navigation.popToTop();
        Store.dispatch({ type: 'SIGN_IN', payload: null });
        unlock();
    };

    function _navigateToLogin() {
        navigation.popToTop();
        navigation.push('login');
    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.center, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            <View style={[Styles.center]}>
                <View style={[Styles.paddingTop16]}>
                    <Image source={require("../../../Assets/images/connectivity.png")}
                        style={[Styles.width328, Styles.height158]}
                        resizeMode="contain" />
                    <View style={[Styles.paddingTop24]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.textAlignCenter]}
                            numberOfLines={1}>
                            No Internet connection !
                        </Text>
                    </View>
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
