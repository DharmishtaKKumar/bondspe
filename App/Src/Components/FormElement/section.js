

/*
    File: section-title.js
    Description:  section header component
    Author URL: https://evoqins
    Integration: NA
    Version:V1.1
*/

import React, { Fragment } from 'react';
import { Text } from 'react-native';

// manual import
import { Styles } from '../../../Theme';

export default function SectionTitle(props) {
    return (
        <Fragment>
            <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight26, Styles.colorBlack, Styles.marginHorizontal16, (props.bottom == 8) ? [Styles.paddingBottom8] : [Styles.marginBottom16], [props.style && props.style]]}>
                {props.title}
            </Text>
        </Fragment>
    )
}