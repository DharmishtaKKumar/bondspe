


/* File : introduction.js
 * Description : introduction screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :react-native-splash-screen,react-native-encrypted-storage,@react-navigation/native'
 * Version : v1.1
*/


import React, { useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SplashScreen from 'react-native-splash-screen';
import EncryptedStorage from 'react-native-encrypted-storage';
import { useNavigation } from '@react-navigation/native';


// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';
import { Statusbar } from '../../Components/Banner';

export default function Introduction() {

    // navigation variable
    const navigation = useNavigation();


    // useContext variable
    const { signOut } = useContext(AuthContext);

    // hide splashScreen
    useEffect(() => {
        SplashScreen.hide();
        _saveStatus();
    }, []);

    // handle app install status
    async function _saveStatus() {
        try {
            await EncryptedStorage.setItem("@NEW_USER", "true");
        } catch (error) {
            console.log(error);
        }
    }

    // handle get start
    function _handleStart() {
        try {
            signOut(false);
        } catch (error) {
            console.log("error", error)
        }
    }

    // handle navigation
    function _handleNavigation() {
        signOut(false);
        
    }
    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <ImageBackground source={require('../../../Assets/images/background_intro.png')}
                style={[Styles.flexOne]}>
                {/* logo */}
                <View style={[Styles.center]}>
                    <Image source={require('../../../Assets/images/logo.png')}
                        resizeMode='contain'
                        style={[Styles.width84, Styles.height74, Platform.OS == 'ios' && Styles.marginTop30]} />

                    {/* introduction image */}

                    <Image source={require('../../../Assets/images/intro.png')}
                        resizeMode='contain'
                        style={[Styles.fullWidth, Styles.height316]} />
                </View>


                {/* introduction content */}
                <View style={[Styles.position, Styles.flexOne, Styles.fullWidth, Styles.bottom24]}>
                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize40, Styles.lineHeight48, Styles.colorBlack]}>
                            Invest with Confidence
                        </Text>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack, Styles.marginTop8]}>
                            Login using your registered phone number{'\n'}and Invest in your dreams today.
                        </Text>
                    </View>

                    {/* get started button */}
                    <View style={[Styles.marginTop32, Styles.paddingHorizontal16]}>
                        <PrimaryButton label={"Get Started"}
                            loading={false}
                            isDisabled={false}
                            onPress={() => _handleStart()} />
                    </View>

                    {/* navigation to login */}
                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            Already have an account?
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleNavigation}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                Login
                            </Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </ImageBackground>
        </SafeAreaView >
    )
}