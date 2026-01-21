/* File : jailbroken-device.js
 * Description : jailbroken/rooted device screen
 *  Author URI : https://evoqins.com
 * Integrations : @react-navigation/native
 * Version : v1.1
*/

import React, { useEffect } from "react";
import { View, Text, BackHandler, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SplashScreen from 'react-native-splash-screen';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";

export default function JailbrokenDevice(props) {

    useEffect(()=> {
        SplashScreen.hide();
    }, [])

    React.useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            return true;
        });
        return () => backHandler.remove();
    }, []);

    function _closeApp() {
        BackHandler.exitApp();
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.center, Styles.backgroundColorWhite]}
            edges={CONSTANTS.edges}>
            <View style={[Styles.center, Styles.paddingHorizontal16]}>
                <View>
                    <Image source={require("../../../Assets/images/jail_monkey.png")}
                        resizeMode="contain"
                        style={[Styles.width200, Styles.height130]} />
                </View>
                <View style={[Styles.paddingTop66]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack, Styles.textAlignCenter]}
                        numberOfLines={0}>
                        secure this mobile device to continue investing
                    </Text>
                </View>
                 <View style={[Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.interRegular, Styles.colorBlack]}
                        numberOfLines={0}>
                        This device is likely infected with malware, or has been jailbroken or rooted. to protect you from being exposed to scammers, your access to IFSH in this device is blocked for now.
                    </Text>
                </View>
            </View>
            
            <View style={[Styles.positionAbsoluteBottom, Styles.padding16, Styles.fullWidth, Styles.paddingHorizontal16]}>
                <PrimaryButton label={"Close app"}
                    btnStyle= {Styles.borderRadius10}
                    isDisabled={false}
                    onPress={() => _closeApp()} />
            </View>
        </SafeAreaView>
    )
}

