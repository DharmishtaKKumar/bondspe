/*
    File: kyc-status.js
    Description:  kyc status card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { useState } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';


export default function KYCStatusCard(props) {

    // useState variable
    const [type, setType] = useState(props.type);

    // handle navigation
    function _handleNavigation() {
        props.onPress();
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={_handleNavigation}
            style={[Styles.paddingHorizontal16]}>
            <View style={[Styles.row, Styles.alignItemsCenter, (type == 1) ? Styles.backgroundColorBlue : Styles.backgroundColorDarkBlue, Styles.borderRadius16, Styles.padding16]}>
                <Icon name={'info-circle'}
                    size={CONSTANTS.Width18}
                    color={COLORS.GOLDEN_ORANGE}
                    />
                <Text style={[Styles.Width126, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange, Styles.Width126,Styles.marginLeft12]}>
                    Let’s start {'\n'}your first investment
                </Text>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.backgroundColorDarkViolet,Styles.borderRadius32,Styles.paddingHorizontal16,Styles.paddingVertical8,Styles.marginHorizontal16]}>
                    <Text>
                        Explore now
                    </Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity >

    )
}