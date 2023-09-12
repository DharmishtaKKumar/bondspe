

/*
 *   File : file-selector.js
 *   Author URI : https://evoqueinnovativelab.com
 *   Description : file selector component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TextInput } from 'react-native'
import { _formatToRupees } from "../../../Helper/converter";

import { COLORS, Styles } from "../../../Theme";

export default memo(FileSelector);
function FileSelector(props) {
    return (
        <View style={[Styles.paddingHorizontal16]}>
            {
                props.label &&
                <View style={[Styles.marginBottom8]}>
                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                        {props.label}
                    </Text>
                </View>
            }
            <View style={[Styles.height48, Styles.row, Styles.alignItemsCenter, Styles.borderRadius12, Styles.paddingHorizontal16,Styles.backgroundColorDarkGrey]}>
                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkishGrey]}>
                    Click here to upload(PNG or JPG)
                </Text>
            </View>
            <View style={[Styles.height24]}>
                {
                    props.error.length != 0 &&
                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                        numberOfLines={1}>
                        {'* '}{props.error}
                    </Text>
                }
            </View>
        </View>
    );
}