


/* File : introduction.js
 * Description : introduction screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/


import React, { useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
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
            <View >
                <View style={[Styles.paddingHorizontal16,{marginTop:484}]}>
                    <Text style={[Styles.DMSansBold, Styles.fontSize40, Styles.lineHeight48, Styles.colorBlack]}>
                        Invest with Confidence
                    </Text>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack]}>
                        Login using your registered phone number and Invest in your dreams today.
                    </Text>
                    <View style={[Styles.marginTop32]}>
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
            </View>
        </SafeAreaView>
    )
}