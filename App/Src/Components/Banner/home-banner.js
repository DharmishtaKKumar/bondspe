/* 
    File: home-banner.js
    Description:  home banner component
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS } from "../../../Theme";

export default function HomeBanner() {

    //useNavigation variable
    const navigation = useNavigation();

    //handle invest navigation
    const _handleInvest = () => {
        navigation.navigate('lifegoals')
    }

    return (
        <View style={[Styles.paddingHorizontal16]}>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={_handleInvest}>
                <Image source={require("../../../Assets/images/home_banner.png")}
                    style={[Styles.width328, Styles.height158]}
                />
            </TouchableOpacity>   
        </View>
    )
}