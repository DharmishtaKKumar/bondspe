/* 
    File: phone-input.js
    Description: Phone input component
    Author URI : https://evoqins.com
    Integration:
    Version:V1.1
*/

import React, { useEffect, useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, Keyboard, ActivityIndicator } from 'react-native';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CountriesModal } from '../Modal';
import COUNTRIES from '../../../Helper/countries-list';

export default function PhoneTextInput(props) {

    // useState variables
    const [showModal, setShowModal] = useState(false);
    const [countryCode, setCountryCode] = useState(props.countryCode ? props.countryCode : '+91');

    useEffect(() => {
        setCountryCode(props.countryCode ? props.countryCode : '+91');
    }, [props.countryCode]);

    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, editable, returnKeyType, keyboardType, onFocus, onBlur, selectionColor, error, focusId, inputRef, inputButton, buttonType, disableButton, buttonLoading } = { ...props };

    // handle send otp
    function _handleSendOtp() {
        props.onSendOtp(buttonType);
    }

    // Function - toggling countries modal
    const _toggleCountriesModal = (status) => {
        Keyboard.dismiss();
        setShowModal(status);
    }

    // Function - handling country selection
    const _handleSelectCountry = (item) => {
        setCountryCode(item.country_code);
        props.onChangeCountryCode && props.onChangeCountryCode(item.country_code);
    }

    return (
        <View>

            {/* text input label */}
            {(label) &&
                <View style={[props.isV2 && [Styles.marginLeft12, Styles.alignSelfFlexStart, Styles.paddingHorizontal4, { marginBottom: -CONSTANTS.Width8, backgroundColor: props.isLoginBg ? props.isLoginBg : COLORS.WHITE, zIndex: 999 }]]}>
                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, props.isV2 ? [Styles.fontSize12, Styles.lineHeight15] : [Styles.paddingBottom8]]}
                        numberOfLines={1}
                        ellipsizeMode={'tail'}>
                        {label}
                    </Text>
                </View>
            }

            {/* text input */}
            <View style={[Styles.row, Styles.borderWidth2, Styles.height52, Styles.borderRadius12, Styles.paddingHorizontal14, (focusId == id) ? Styles.borderColorBlue : Styles.borderColorGrey]}>

                {/* country code */}
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter]}
                        disabled={props.isCountriesDisabled && props.isCountriesDisabled}
                        onPress={() => _toggleCountriesModal(true)}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorMirage, Styles.paddingRight4]}>
                            {countryCode}
                        </Text>
                        <Icon name={'chevron-down'}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLACK_COW} />
                    </TouchableOpacity>
                </View>

                <View style={[Styles.flexOne, Styles.height52]}>
                    <TextInput style={[Styles.flexOne, Styles.poppinsRegular, Styles.fontSize14, Styles.colorBlack, Styles.paddingLeft12, Styles.alignItemsCenter, Styles.height48,]}
                        placeholder={placeholder}
                        autoCorrect={false}
                        spellCheck={false}
                        value={value}
                        allowFontScaling={false}
                        editable={editable != undefined ? editable : true}
                        ref={inputRef}
                        returnKeyType={returnKeyType != undefined ? returnKeyType : 'done'}
                        keyboardType={keyboardType != undefined ? keyboardType : 'default'}
                        autoComplete='off'
                        autoCompleteType='off'
                        autoFocus={false}
                        maxLength={countryCode == '+91' ? 10 : undefined}
                        onChangeText={onChangeText}
                        onSubmitEditing={onSubmitEditing}
                        selectionColor={COLORS.LAVENDER_GREY}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        cursorColor={COLORS.BLACK}
                        onFocus={() => onFocus(id)}
                        onBlur={() => onBlur()}
                    />
                </View>

                {
                    (inputButton) &&
                    (buttonLoading ?
                        <View style={[Styles.justifyCenter]}>
                            <ActivityIndicator size={'small'} color={COLORS.BLUE} />
                        </View>
                        :
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            disabled={disableButton}
                            onPress={_handleSendOtp}
                            style={[Styles.justifyCenter]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue,
                            Styles.borderBottomWidth1, Styles.borderColorBlue]}>{(buttonType == 1) ? 'Send OTP' : 'Edit'}</Text>
                        </TouchableOpacity>)
                }
            </View>

            {/* error */}
            {props.hideError ?
                null :
                <View style={[Styles.height24, Styles.marginTop4]}>
                    {
                        (error != undefined && error.length != 0) &&
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorRed]}
                                numberOfLines={1}>
                                {'* '}{error}
                            </Text>
                        </View>
                    }
                </View>
            }


            {/* countries modal */}
            {
                (showModal) &&
                <CountriesModal show={showModal}
                    data={COUNTRIES}
                    countryCode={countryCode}
                    onClose={() => _toggleCountriesModal(false)}
                    onSelect={_handleSelectCountry} />
            }
        </View>
    )
}

PhoneTextInput.defaultProps = {
    disableButton: false,
    buttonLoading: false,
    validInput: false,
    inputButton: false,
    buttonType: 1,
    approxInput: false,
    approxValue: 0
}
