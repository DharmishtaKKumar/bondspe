
/*
    File: goals.js
    Description:  goals screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { View, SafeAreaView, Text, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { GoalCard } from '../../Components/Cards';
import { Header } from '../../Components/FormElement';
import { TabHeader } from '../../Components/Header';
import { _getGoalList } from '../../../Helper/api';

// goals data
// const GOALS_DATA = [
//     {
//         id: 0,
//         imageUrl: require('../../../Assets/images/retirement.png'),
//         goal: 'retirement'
//     },
//     {
//         id: 1,
//         imageUrl: require('../../../Assets/images/studies.png'),
//         goal: 'kidsEducation'
//     },
//     {
//         id: 2,
//         imageUrl: require('../../../Assets/images/house.png'),
//         goal: 'homeGoal'
//     },
//     {
//         id: 3,
//         imageUrl: require('../../../Assets/images/car_goal.png'),
//         goal: 'carGoal'
//     },
//     {
//         id: 4,
//         imageUrl: require('../../../Assets/images/emergency.png'),
//         goal: 'emergencyFund'
//     }
// ];


export default function Goals(props) {

    // navigation variable
    const navigation = useNavigation();

    const [goals, setGoals] = useState([]);

    useEffect(() => {
        _goalList();
    }, [])

    async function _goalList() {
        try {
            let response = await _getGoalList();
            // console.log('Response :: ', response)
            if (response.status_code == 200) {
                setGoals(response.data);
            } else {

            }
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    };

    // add goal
    async function _handleGoal(goalId) {
        // console.log('handle goal', goalId);
        app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        if (app_installation_status == null) {
            signOut(false);
        } else {
            navigation.navigate(goalId);
            // console.log('goalId ::=>', goalId);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* heading */}
            {/* <Header title={'Life goals'} /> */}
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