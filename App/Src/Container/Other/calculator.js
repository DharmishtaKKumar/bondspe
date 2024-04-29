

/* File : calculator.js
 * Description : calculator file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native
 * Version : v1.1
*/

import React, { useEffect } from "react";
import { View, ScrollView } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { Calculator } from "../../Components/Calculator";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";

export default function Calculators() {

    //navigation 
    const navigation = useNavigation();

    // handle explore funds
    function _handleExploreFund() {
        navigation.navigate('explorefund')
    }

    // handle explore goals
    function _handleExploreGoals() {
        navigation.navigate('lifegoals');
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Calculator"} />


            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                style={[Styles.flexOne]}
                showsVerticalScrollIndicator={false}>

                {/* sip / lumpsum calculator */}
                <View style={[Styles.marginTop4]}>
                    <Calculator type={3} />
                </View>

                {/* explore buttons */}
                <View style={[Styles.row, Styles.flexOne, Styles.spaceBetween, Styles.paddingHorizontal16,
                Styles.paddingTop35, Styles.paddingBottom24]}>
                    <View style={[Styles.flexOne, Styles.marginRight4]}>
                        <SecondaryButton label={"Explore fund"}
                            isDisabled={false}
                            onPress={() => _handleExploreFund()} />
                    </View>
                    <View style={[Styles.flexOne, Styles.marginLeft4]}>
                        <PrimaryButton label={"Explore goals"}
                            isDisabled={false}
                            onPress={() => _handleExploreGoals()} />
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView >

    )
}