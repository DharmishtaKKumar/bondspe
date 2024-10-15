/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo, @react-navigation/native
 * Version : v1.1
*/

import React, { useState, useEffect, useContext } from "react";
import { View, Text, SafeAreaView, ActivityIndicator, Image, BackHandler } from "react-native";
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import { useNavigation, StackActions } from "@react-navigation/native";

// manual import
import { AuthContext } from "../../../Navigator/route";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Store } from "../../../Store";
import { PrimaryButton } from "../../Components/Button";

export default function ConnectivityError(props) {

    // navigation variable
    const navigation = useNavigation();

    // context variable
    const { unlock, signOut } = useContext(AuthContext);
    const { isInternetReachable } = useNetInfo();

    // useState variable
    const [loading, setLoading] = useState(false);
    const [isNetwork, setIsNetwork] = useState(null);
    const [isAvailable, setIsAvailable] = useState(false);
    const [type, setType] = useState(props.route.params.type);

    useEffect(() => {
        console.log('net info from connectivity error |', isInternetReachable);
        if (isInternetReachable == true) {
            setIsNetwork(isInternetReachable);
        }
    }, [isInternetReachable]);

    // useEffect(() => {
    //     console.log('entered error');
    //     const unsubscribe = NetInfo.addEventListener(state => {
    //         console.log('state in connectivity error |', state);
    //         if (state.isInternetReachable == true) {
    //             setIsNetwork(state.isConnected);
    //         }
    //     });
    //     return () => unsubscribe();
    // }, [isAvailable]);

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
        // let refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');

        // setTimeout(() => {
        //     unlock(refresh_token);
        //     navigation.push('unlockRouter');
        // }, 200);
        unlock();
        // navigation.popToTop();
        // Store.dispatch({ type: 'SIGN_IN', payload: null });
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
                        <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack, Styles.textAlignCenter]}
                            numberOfLines={1}>
                            No Internet connection !
                        </Text>
                    </View>
                </View>

                {
                    loading ?
                        <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                        :
                        <View style={[Styles.backgroundColorBlue, Styles.center, Styles.paddingHorizontal16, Styles.marginTop16, Styles.borderRadius24]} >
                            <PrimaryButton label={"Retry"}
                                disabled={loading}
                                onPress={() => _tryAgain()} />
                        </View>
                }

            </View>
        </SafeAreaView >
    )
}
