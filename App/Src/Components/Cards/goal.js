
/*
    File: goal.js
    Description:  goal card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment, memo } from 'react';
import { TouchableOpacity, Image, Text, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { _findGoalName } from '../../../Helper/api';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';


export default memo(GoalCard);
function GoalCard(props) {

    // navigation variable
    const navigation = useNavigation();

    // handle navigation 
    function _handleNavigation(goalId) {
        props.onPress(goalId);
        // navigation.navigate(goalId)
    }


    const _goalList = async (data) => {
        let goal_screen_name = await _findGoalName(data);
        // console.log('pressed??', data)
        navigation.navigate(goal_screen_name)
    };


    return (
        <Fragment>
            <FlatList data={props.data}
                bounces={false}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                horizontal={false}
                overScrollMode={'never'}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item }) => {
                    // console.log('item   ||', item.image);
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.marginBottom16]}
                            // onPress={() => { _handleNavigation(item.goal) }}>
                            onPress={() => _goalList(item.short_name)}>
                            {/* <Text style={[Styles.colorBlack]}>
                                {item.name}
                            </Text> */}
                            <Image source={{uri : item.image}}
                                style={[Styles.width328, Styles.height90]}
                                resizeMode='contain'>
                            </Image>
                        </TouchableOpacity>
                    )
                }} />

        </Fragment>
    )
}