
/* File : connectivity-error.js
 * Description : internet connection file
 *  Author URI : https://evoqins.com
 * Integrations :react-native-community/netinfo
 * Version : v1.1
*/

import React, { useState, useEffect, useContext } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, ActivityIndicator, Image } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from "@react-navigation/native";
import { StackActions } from '@react-navigation/native';


// manual import
import { AuthContext } from "../../../Navigator/route";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import EncryptedStorage from 'react-native-encrypted-storage';
import { Store } from "../../../Store";
import { PrimaryButton } from "../../Components/Button";

export default function ConnectivityError(props) {

    // navigation variable
    const navigation = useNavigation();

    // context variable
    const { unlock } = useContext(AuthContext);
    const { signOut } = useContext(AuthContext);


    // useState variable
    const [loading, setLoading] = useState(false);
    const [isNetwork, setIsNetwork] = useState(null);
    const [isAvailable, setIsAvailable] = useState(false);
    const [type, setType] = useState(props.route.params.type);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isConnected) {
                console.log('state connected ::=>', state.isConnected);
                setIsNetwork(state.isConnected);
                _handleNavigation();

            }
        });
        return () => unsubscribe();

    }, [isAvailable]);

    useEffect(() => {
        // if (isNetwork == true) {
        //     navigation.navigate('home')
        // }
        console.log('type', props.route.params.type);
    }, [props.route.params.type]);

    useEffect(() =>
        navigation.addListener('beforeRemove', (e) => {
            if (isNetwork == true) {
                return;
            }
            e.preventDefault();
        }), []);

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
            _navigateToUnlock();
        } else if (type == 2) {
            _navigateToLogin();
        } else {
            navigation.navigate('home');
        }
        console.log('Navigation :: ', navigation.getState())
    }

    // handle navigation to unlock
    async function _navigateToUnlock() {
        let refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');

        setTimeout(() => {
            unlock(refresh_token);
            navigation.push('unlockRouter');
        }, 200);
    };

    function _navigateToLogin() {
        // signOut(false);

        // setTimeout(() => {
        // navigation.goBack();
        // navigation.navigate('home');
        // _navigateToUnlock();
        // navigation.replace('unlock');
        // navigation.dispatch(StackActions.popToTop());
        navigation.push('login');
        console.log('Navigation info', navigation.getState())
        // }, 1000);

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


                {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    disabled={loading}
                    onPress={() => { _tryAgain() }}
                    style={[Styles.backgroundColorBlue, Styles.center, Styles.padding16, Styles.marginTop16]}> */}
                {
                    loading ?
                        <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                        :
                        <View style={[Styles.backgroundColorBlue, Styles.center, Styles.paddingHorizontal16, Styles.marginTop16, Styles.borderRadius24]} >
                            <PrimaryButton label={"Update"}
                                disabled={loading}
                                onPress={() => _tryAgain()} />
                        </View>
                }
                {/* // </TouchableOpacity> */}

            </View>
        </SafeAreaView >
    )
}
