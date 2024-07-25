/* 
    File: verify-otp.js
    Description:  verify otp page
    Author URI :  https://evoqins.com
    Integration: @react-navigation/native,react-native-encrypted-storage,react-native-toast-message
    Version: V1.1
*/

import React, { useState, useEffect, useContext, createRef } from 'react';
import { KeyboardAvoidingView, ScrollView, View, Text, TouchableOpacity, Linking, Keyboard, Platform } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';

// manual import
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { AuthBanner, AuthFooterBanner, Statusbar } from '../../Components/Banner';
import { OTPInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';

export default function VerifySignupOTP(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variable
    const [apiLoading, setApiLoading] = useState(false);
    const [second, setSecond] = useState(0);
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '');
    const [phone, setPhone] = useState(props.route.params?.phone ? props.route.params?.phone : '');
    const [email, setEmail] = useState(props.route.params?.email ? props.route.params?.email : '');

    // handling back button
    const _handleNavigation = () => {
        navigation.goBack();
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    {/* auth banner */}
                    <AuthBanner backButton={true}
                        imageurl={require("../../../Assets/images/authbg2.png")}
                        title={'signup title'}
                        onPress={_handleNavigation} />

                    <View style={[Styles.paddingHorizontal16, Styles.rowCenter]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack, Styles.flexOne]}>
                            {`Enter the 4 digit OTP received on your Email ${countryCode == '+91' ? 'and Phone number' : ''}`} <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24]}>{countryCode} {phone} {email}</Text>
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.marginLeft4]}
                            onPress={() => _handleNavigation()}>
                            <Icon name={'edit'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLUE} />
                        </TouchableOpacity>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}