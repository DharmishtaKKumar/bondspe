/*
    File: goals.js
    Description:  goals screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native,react-native-encrypted-storage
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { View, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { GoalCard } from '../../Components/Cards';
import { TabHeader } from '../../Components/Header';
import { _getGoalList } from '../../../Helper/api';

export default function Goals(props) {

    // navigation variable
    const navigation = useNavigation();

    //useState variables
    const [goals, setGoals] = useState([]);

    useEffect(() => {
        _goalList();
    }, [])

    async function _goalList() {
        try {
            let response = await _getGoalList();
            if (response.status_code == 200) {
                setGoals(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            // console.log('Something went wrong while fetching data. ', err);
        }
    };

    // add goal
    async function _handleGoal(goalId) {
        app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        if (app_installation_status == null) {
            signOut(false);
        } else {
            navigation.navigate(goalId);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* heading */}
            <TabHeader type={2}     //? Header tab updated with 'drawer-screen' and 'notification' buttons
                title={'Life goals'} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                showsVerticalScrollIndicator={false}>
                <View style={[Styles.paddingHorizontal16, Styles.marginBottom32]}>
                    {/* goals  cards */}
                    <GoalCard data={goals}
                        onPress={_handleGoal} />

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}