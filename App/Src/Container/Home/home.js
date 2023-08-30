

/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React, { useState, useEffect, useRef, useContext } from 'react';
import { View, Text, Button, FlatList, ScrollView, SafeAreaView, KeyboardAvoidingView } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import Config from "react-native-config";
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { WelcomeModal } from '../../Components/Modal';
import { FundCard, GoalCard } from '../../Components/Cards';

const FUND_DATA = [
    { id: 0 },
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 }
];

const GOAL_DATA = [
    {
        id: 0,
        imageUrl: require('../../../Assets/images/retirement.png')
    },
    {
        id: 1,
        imageUrl: require('../../../Assets/images/studies.png')
    },
    {
        id: 2,
        imageUrl: require('../../../Assets/images/house.png')
    }
]




export default function Home() {

    const [apiLoading, setApiLoading] = useState(false);


    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
        console.log("config type ::=>", Config.ENV);
        Store.dispatch({ type: 'PROFILE', data: [{ name: "user1" }] });
    }, []);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };



    // handle sign out 
    function _handleSignout() {
        signOut(true);
    }

    // add goal
    async function _addGoal() {
        app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        console.log('app_installation_status ::=>', app_installation_status);
        if (app_installation_status == null) {
            signOut(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={Styles.flexGrowOne}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* invest life goals */}
                    <SectionTitle title={'Invest in life goals'} />
                    <View style={[Styles.paddingHorizontal16]}>
                        <FlatList data={GOAL_DATA}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item }) => {
                                return (
                                    <GoalCard data={item} />
                                )
                            }} />
                    </View>

                    {/* explore top funds */}
                    <SectionTitle title={'Explore top fund’s'} />
                    <View style={[Styles.paddingHorizontal16]}>

                        <FlatList data={FUND_DATA}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={true}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item }) => {
                                return (
                                    <FundCard data={item} />
                                )
                            }} />
                    </View>

                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"Sign out"}
                            loading={apiLoading}
                            onPress={() => _handleSignout()} />
                    </View>

                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"Add Goal"}
                            loading={apiLoading}
                            onPress={() => _addGoal()} />

                    </View>

                    {/* welcome modal */}
                    <WelcomeModal />

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}