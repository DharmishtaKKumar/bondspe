

/* File : calculator.js
 * Description : calculator file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { useEffect } from "react";
import { View, Text, SafeAreaView, ScrollView, Image, FlatList, TouchableOpacity } from "react-native";
import SplashScreen from "react-native-splash-screen";
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../../Navigator/Tab";
import { SectionTitle } from "../../Components/FormElement";
import { Calculator } from "../../Components/Calculator";
import { PrimaryButton } from "../../Components/Button";

const TEAM_DATA = [
    {
        id: 1,
        name: 'Ishank Jay',
        post: 'Founder & CEO',
        image: require('../../../Assets/images/ceo.png')
    },
    {
        id: 2,
        name: 'Ananya',
        post: 'CMO',
        image: require('../../../Assets/images/cmo.png')
    },
    {
        id: 3,
        name: 'Laksh Raj',
        post: 'Head of sales',
        image: require('../../../Assets/images/hos.png')
    },
    {
        id: 4,
        name: 'Ishank Jay',
        post: 'Founder & CEO',
        image: require('../../../Assets/images/ceo.png')
    },

]

export default function Calculators() {


    // navigation variable

    const navigation = useNavigation();

    useEffect(() => {
        SplashScreen.hide();
    }, []);

    // handle refer friend
    function _handleReferFriend() {
        console.log('refer friend');
    }

    // handle explore funds
    function _handleExploreFund() {
        navigation.navigate('explorefund');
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


                {/* sip/ lumpsum calculator */}
                <View style={[Styles.marginTop4]}>
                    <Calculator type={3} />
                </View>



                {/* explore buttons */}
                <View style={[Styles.row, Styles.flexOne, Styles.spaceBetween, Styles.paddingHorizontal16,
                Styles.paddingTop35, Styles.paddingBottom24]}>
                    <View style={[Styles.flexOne, Styles.marginRight4]}>
                        <PrimaryButton label={"Explore fund"}
                            type={2}
                            isDisabled={false}
                            onPress={() => _handleExploreFund()} />
                    </View>
                    <View style={[Styles.flexOne, Styles.marginLeft4]}>
                        <PrimaryButton label={"Explore goals"}
                            type={1}
                            isDisabled={false}
                            onPress={() => _handleExploreGoals()} />
                    </View>
                </View>

            </ScrollView>



        </SafeAreaView >

    )
}