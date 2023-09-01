

/*
    File: goal.js
    Description:  goal card component
    Auther URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment } from 'react';
import { TouchableOpacity, Image } from 'react-native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';

export default function GoalCard(props) {

    // handle navigation 
    function _handleNavigation(goalId) {
        // console.log("navigation goal ::=>", data);
        props.onSelectGoal(goalId);
    }

    return (
        <Fragment>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.marginBottom16]}
                onPress={() => { _handleNavigation(props.data.goal) }}>
                <Image source={props.data.imageUrl}
                    style={[Styles.width328, Styles.height90]}
                    resizeMode='contain'>
                </Image>
            </TouchableOpacity>
        </Fragment>
    )
}