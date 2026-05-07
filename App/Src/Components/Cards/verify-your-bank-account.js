/*
    File: verify-your-bank-account.js
    Description: bank account verification status card component
    Author URL: https://evoqins.com
    Integration: react-native-linear-gradient
    Version:V1.1
*/

import React, { memo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { PrimaryButton } from '../Button';

export default memo(VerifyYourBankAccountCard);
function VerifyYourBankAccountCard(props) {

    // type 1 -> verification failed (show upload button)
    // type 2 -> verification in progress (info only)
    const isFailed = props.type == 1;

    const _handleUpload = () => {
        if (props.onPress) {
            props.onPress();
        }
    }

    return (
        <View style={[Styles.padding4, Styles.borderRadius16, Styles.backgroundColorBlue]}>
            <View style={[Styles.borderRadius16, Styles.backgroundColorWhite, Styles.padding16]}>
                <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.textAlignCenter, { color: '#1D1B20' }]}>
                    {props.type == 1 ? `We couldn’t verify your bank details` : `We’re verifying your details`}
                </Text>

                <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight16, Styles.marginTop4, Styles.colorLiteLightGrey, Styles.textAlignCenter, Styles.marginBottom16]}>
                    {props.type == 1 ? `Upload a document to complete your verification` : `We’re verifying your bank details, we’ll notify you once it’s done.`}
                </Text>

                {
                    (props.type == 1) &&
                    <PrimaryButton label={"Upload Document"}
                        loading={false}
                        type={1}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _handleUpload()} />
                }
            </View>
        </View>
    )
}
