
/*
    File: kyc-status.js
    Description:  kyc status card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { memo } from 'react';
import { TouchableOpacity, View, ImageBackground, Text } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

export default memo(KYCStatusCard);
function KYCStatusCard(props) {

    // handle navigation
    function _handleNavigation() {
        props.onPress();
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            // disabled={true}
            onPress={_handleNavigation}>
            <ImageBackground source={require('../../../Assets/images/kyc_status.png')}
                style={[Styles.width328, Styles.height130, Styles.backgroundColorBlue, Styles.borderRadius12]}>
                <View style={[Styles.marginTop24, Styles.paddingHorizontal16]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorWhite, Styles.width231]}>
                        Start your wealth creation today
                    </Text>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight24, Styles.colorWhite, Styles.marginTop8]}>
                            Create your account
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