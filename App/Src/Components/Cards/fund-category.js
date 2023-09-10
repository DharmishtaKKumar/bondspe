

/*
    File: fund-category.js
    Description:  fund category card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment, memo } from 'react';
import { TouchableOpacity, Image } from 'react-native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';

export default memo(FundCategoryCard);
function FundCategoryCard(props) {

    // handle navigation 
    function _handleNavigation(data) {
        console.log("navigation goal ::=>", data);
    }

    return (
        <Fragment>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.marginBottom16]}
                onPress={() => { _handleNavigation(props.data.category) }}>
                <Image source={props.data.imageUrl}
                    style={[Styles.width160, Styles.height72]}
                    resizeMode='contain'>
                </Image>
            </TouchableOpacity>
        </Fragment>
    )
}