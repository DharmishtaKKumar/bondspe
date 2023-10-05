

/*
    File: section-header.js
    Description:  section header component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment } from 'react';
import { Text } from 'react-native';

// manual import
import { Styles } from '../../../Theme';

export default function Header(props) {
    return (
        <Fragment>
            <Text style={[Styles.fontSize18, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack, Styles.marginHorizontal16, Styles.marginVertical16]}>
                {props.title}
            </Text>
        </Fragment>
    )
}