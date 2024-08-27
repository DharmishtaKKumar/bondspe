/*
    File: goal.js
    Description:  goal card component
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/

import React, { Fragment, memo } from 'react';
import { TouchableOpacity, Image, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';

//manual imports
import { CONSTANTS, Styles } from '../../../Theme';
import { _findGoalName } from '../../../Helper/api';

export default memo(GoalCard);
function GoalCard(props) {

    // navigation variable
    const navigation = useNavigation();

    const _goalList = async (data) => {
        let goal_screen_name = await _findGoalName(data.short_name);
        navigation.navigate(goal_screen_name, { goal_id: data.goal_id });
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
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.marginBottom14]}
                            onPress={() => _goalList(item)}>
                            <Image source={{ uri: item.image }}
                                style={[Styles.width328, Styles.height100]}
                                resizeMode='contain'>
                            </Image>
                        </TouchableOpacity>
                    )
                }} />

        </Fragment>
    )
}