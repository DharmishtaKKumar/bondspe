


/* File : introduction.js
 * Description : introduction screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/


import React, { useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ImageBackground, Image } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import EncryptedStorage from 'react-native-encrypted-storage';


// manual import
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../../Components/Button';
import { AuthContext } from '../../../Navigator/route';

export default function Introduction() {


    // usecontext variable
    const { signOut } = useContext(AuthContext);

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

    function _handleStart() {
        try {
            signOut(true);
            console.log('this is sign out');
        } catch (error) {
            console.log("error", error)
        }
    }
    return (
        <SafeAreaView style={[Styles.flexOne]}>
            <ImageBackground source={require('../../../Assets/images/background_intro.png')}>
                {/* logo */}
                <View style={[Styles.center]}>
                    <Image source={require('../../../Assets/images/logo.png')}
                        resizeMode='contain'
                        style={[Styles.width84, Styles.height74]} />
                </View>

                {/* introduction image */}
                <View>
                    <Image source={require('../../../Assets/images/intro.png')}
                        resizeMode='contain'
                        style={[Styles.fullWidth, Styles.height316]} />
                </View>


                {/* introduction content */}
                <View style={[Styles.paddingHorizontal16, Styles.marginTop111]}>
                    <Text style={[Styles.DMSansBold, Styles.fontSize40, Styles.lineHeight48, Styles.colorBlack]}>
                        Invest with Confidence
                    </Text>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack, Styles.marginTop8]}>
                        Login using your registered phone number{'\n'}and Invest in your dreams today.
                    </Text>
                    <View style={[Styles.marginTop16]}>
                        <PrimaryButton lable={"Get Started"}
                            loading={false}
                            isDisabled={false}
                            onPress={() => _handleStart()} />
                    </View>

                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            Already have an account ?
                        </Text>
                        <TouchableOpacity >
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