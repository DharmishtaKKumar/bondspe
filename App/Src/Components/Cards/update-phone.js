/* 
    File: update-phone.js
    Description: update phone card file
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView, ScrollView, Modal } from "react-native";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { CustomTextInput } from "../FormElement";

export default function UpdatePhoneModal(props) {

    //useref variables
    const numberRef = useRef();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [visible, setVisible] = useState(props.show);
    const [number, setNumber] = useState('');
    const [focusId, setFocusId] = useState('');

    useEffect(() => {
        setVisible(props.show);
    }, []);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    const _handleSendOtp = () => {
        if (number.length == 0) {
        }
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            {/* close modal */}
            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>
                    <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                        <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.paddingHorizontal16]}>
                            <View style={[Styles.row, Styles.spaceBetween]}>
                                <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                    Edit phone number
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _goBack()}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width20}
                                        style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                                </TouchableOpacity>
                            </View>

                            <View style={[Styles.paddingTop16]}>
                                <CustomTextInput id={'number'}
                                    label={'Phone number'}
                                    placeholder={'7878787878'}
                                    value={number}
                                    autoCapitalize='none'
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={numberRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('email')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => otpRef.current.focus()}
                                    returnKeyType={'next'}
                                    keyboardType={'number-pad'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    selectionColor={COLORS.GREY}
                                    maxLength={10}
                                    validInput={false}
                                    inputbutton={true}
                                    onSendOtp={_handleSendOtp}
                                    onChangeText={value => {
                                        setNumber(value);
                                    }} />

                            </View>


                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.rowCenter, Styles.paddingTop24, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                    <View style={[Styles.flexOne, Styles.paddingRight8]}>
                        <SecondaryButton
                            label={'Cancel'}
                            loading={apiLoading}
                            isDisabled={false} />
                    </View>

                    <View style={[Styles.flexOne]}>
                        <PrimaryButton
                            label={"Update"}
                            loading={apiLoading}
                            isDisabled={false} />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}