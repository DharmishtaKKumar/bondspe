/* File : create-mandate.js
 * Description : create mandate modal
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native, react-native-toast-message,@react-navigation/native
 * Version : v1.1
*/

import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform, Keyboard, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useIsFocused } from '@react-navigation/native';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AmountTextInput } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { Service } from "../../../Service";

export default function CreateMandate(props) {

    // navigation variables
    const navigation = useNavigation();

    // reference variables
    const amountRef = useRef();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [amount, setAmount] = useState('');
    const [amountError, setAmountError] = useState('');

    useEffect(() => {
        setAmountError('');
    }, [amount]);

    const _close = () => {
        navigation.goBack();
    }

    // validating otp
    const _validateFields = () => {
        if (amount.length == 0) {
            setAmountError('Please provide your amount information');
            amountRef.current?.focus();
            return false;
        }
        if (amount == 0) {
            setAmountError('Please provide your amount information');
            amountRef.current?.focus();
            return false;
        }
        return true;
    }

    const _handlePrimaryButton = () => {
        let is_valid = _validateFields();

        if (is_valid) {
            //
        }
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();
        return isFocused ? <StatusBar {...props} /> : null;
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            {/* <Statusbar type={1} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.LAVENDER_MIST} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                        <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, { minHeight: CONSTANTS.Width328 }]}>
                            <View style={[Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginBottom16]}>
                                <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                    Create Mandate
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _close()}
                                    style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width20}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>
                            </View>

                            <View style={[Styles.paddingHorizontal16]}>
                                <AmountTextInput id={'amount'}
                                    label={'Mandate amount upto*'}
                                    placeHolder={'50,00,000'}
                                    isV2={true}
                                    type={2}
                                    value={amount}
                                    autoCapitalize='none'
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={amountRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    returnKeyType={'done'}
                                    keyboardType={'number-pad'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    selectionColor={COLORS.GREY}
                                    error={amountError}
                                    maxLength={8}
                                    onFocus={() => setFocusId('amount')}
                                    onEndEditing={() => setFocusId('')}
                                    onSubmitEditing={() => amountRef.current?.blur()}
                                    onChangeText={value => {
                                        setAmount(value);
                                    }} />

                                <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.padding8, Styles.borderRadius16, Styles.backgroundColorLightOrange]}>
                                    <Icon name={'info-circle'}
                                        size={CONSTANTS.Width12}
                                        color={COLORS.GOLDEN_ORANGE}
                                        style={[Styles.marginRight4, Styles.marginTop2]} />

                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorGoldenOrange]}>
                                        We'll debit ₹1 from your account to verify the details. We'll refund this once the verification is complete.
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.backgroundColorMilkWhite]}>
                    <PrimaryButton label={'Continue'}
                        loading={apiLoading}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={_handlePrimaryButton} />
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}