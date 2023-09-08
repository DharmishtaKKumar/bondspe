

/*
    File: goal.js
    Description:  goal card component
    Auther URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment, memo } from 'react';
import { TouchableOpacity, Image, FlatList } from 'react-native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';


export default memo(GoalCard);
function GoalCard(props) {

    // handle navigation 
    function _handleNavigation(goalId) {
        // console.log("navigation goal ::=>", data);
        props.onSelectGoal(goalId);
    }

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
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.marginBottom16]}
                            onPress={() => { _handleNavigation(item.goal) }}>
                            <Image source={item.imageUrl}
                                style={[Styles.width328, Styles.height90]}
                                resizeMode='contain'>
                            </Image>
                        </TouchableOpacity>
                    )
                }} />

        </Fragment>
    )
}