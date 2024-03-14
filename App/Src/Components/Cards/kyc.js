
/*
    File: kyc.js
    Description:  kyc card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { memo } from 'react';
import { TouchableOpacity, View, ImageBackground, Text } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

export default memo(KYCCard);
function KYCCard(props) {

    // handle navigation
    function _handleNavigation() {
        props.onPress();
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            // disabled={true}
            onPress={_handleNavigation}>
            <ImageBackground source={require('../../../Assets/images/kyc_status.png')}
                style={[Styles.width328, Styles.height153, Styles.backgroundColorBlue, Styles.borderRadius12]}>
                <View style={[Styles.marginVertical24, Styles.paddingHorizontal16]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorWhite, Styles.width231]}>
                        Get various index funds that suit your investment objectives.
                    </Text>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight24, Styles.colorWhite, Styles.marginTop8]}>
                            Create your account and invest now
                        </Text>
                        <Icon name={'back-arrow'}
                            size={CONSTANTS.Width8}
                            color={COLORS.WHITE}
                            style={[Styles.marginLeft8, Styles.marginTop6, { transform: [{ rotate: "180deg" }] }]} />
                    </View>
                </View>
            </ImageBackground>
        </TouchableOpacity >

    )
}