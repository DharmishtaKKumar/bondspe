
/*
    File: goals.js
    Description:  goals screen
    Auther URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React from 'react';
import { View, FlatList, SafeAreaView, Text } from 'react-native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { SectionTitle } from '../../Components/FormElement';
import { GoalCard } from '../../Components/Cards';

// goals data
const GOALS_DATA = [
    {
        id: 0,
        imageUrl: require('../../../Assets/images/retirement.png'),
        goal: 'retirement'
    },
    {
        id: 1,
        imageUrl: require('../../../Assets/images/studies.png'),
        goal: 'studies'
    },
    {
        id: 2,
        imageUrl: require('../../../Assets/images/house.png'),
        goal: 'house'
    },
    {
        id: 3,
        imageUrl: require('../../../Assets/images/car_goal.png'),
        goal: 'studies'
    },
    {
        id: 4,
        imageUrl: require('../../../Assets/images/emergency.png'),
        goal: 'house'
    }
];


// add goal
async function _addGoal(goalId) {
    console.log('goal id ::=>', goalId);
    app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
    console.log('app_installation_status ::=>', app_installation_status);
    if (app_installation_status == null) {
        signOut(false);
    }
}

export default function Goals(props) {
    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* invest life goals */}
            <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.lineHeight26, Styles.colorBlack, Styles.marginHorizontal16, Styles.marginBottom16, Styles.marginTop16]}>
                Life goals
            </Text>
            <View style={[Styles.paddingHorizontal16]}>
                <FlatList data={GOALS_DATA}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    horizontal={false}
                    overScrollMode={'never'}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={({ item }) => {
                        return (
                            <GoalCard data={item}
                                onSelectGoal={_addGoal} />
                        )
                    }} />
            </View>
        </SafeAreaView>
    )
}