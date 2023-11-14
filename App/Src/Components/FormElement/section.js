

/*
    File: section-title.js
    Description:  section header component
    Author URL: https://evoqins
    Integration: NA
    Version:V1.1
*/

import React, { Fragment, memo } from 'react';
import { Text, View } from 'react-native';

// manual import
import { Styles, CONSTANTS } from '../../../Theme';

export default memo(SectionTitle);
function SectionTitle(props) {
    return (
            <View style={[Styles.row, Styles.spaceBetween]}>
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight26, Styles.colorBlack, Styles.marginHorizontal16, (props.bottom == 8) ? [Styles.paddingBottom8] : [Styles.marginBottom16], [props.style && props.style]]}>
                    {props.title}
                </Text>
                {
                    props.type == 1 &&
                    <View>
                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, Styles.marginRight16]} />
                    </View>

                }
            </View>
    )
}