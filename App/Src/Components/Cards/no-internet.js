/* File : no-internet-card.tsx
 * Description : nfo card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
*/

import React, { useEffect } from "react";
import { View, Image, Text, Keyboard, BackHandler } from "react-native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function NoInternetCard() {

    useEffect(() => {
        // Dismiss keyboard after 1 sec
        const timeout = setTimeout(() => {
            Keyboard.dismiss();
        }, 1000);

        // Handle back button
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            () => true // returning true disables the back button
        );

        return () => {
            clearTimeout(timeout);
            backHandler.remove(); // cleanup to restore normal back behavior
        };
    }, []);

    return (
       <View style= {{flex: 1, position:'absolute', zIndex: 999999999999, height:'100%', backgroundColor: 'white', top: 0, width: '100%'}}>
            <View style={[Styles.fullHeight, Styles.center, Styles.paddingHorizontal16]}>
                <View style={[Styles.center]}>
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
            </View>
        </View>
    )
}
