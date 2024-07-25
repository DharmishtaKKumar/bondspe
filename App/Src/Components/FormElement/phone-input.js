/* 
    File: phone-input.js
    Description: Phone input component
    Author URI : https://evoqins.com
    Integration:
    Version:V1.1
*/

import React, { useEffect, useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, Keyboard } from 'react-native';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CountriesModal } from '../Modal';
import COUNTRIES from '../../../Helper/countries-list';

export default function PhoneTextInput(props) {

    // useState variables
    const [showModal, setShowModal] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(0);

    useEffect(() => {
        let index = COUNTRIES.findIndex((item) => item.country_code == props.countryCode);
        if (index != -1) {
            setSelectedCountry(index);
        }
    }, [props.countryCode]);

    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, editable, returnKeyType, keyboardType, onFocus = () => { }, onBlur = () => { }, selectionColor, error, focusId, inputRef, inputButton, buttonType, disableButton } = { ...props };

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
        setSelectedCountry(item.id);
        props.onChangeCountryCode && props.onChangeCountryCode(item.country_code);
    }

    return (
        <View>

            {/* text input label */}
            {(label) &&
                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }

            {/* text input */}
            <View style={[Styles.row, Styles.borderWidth1, Styles.height52, Styles.borderRadius12, Styles.paddingHorizontal14, (focusId == id) ? Styles.borderColorBlue : Styles.borderColorGrey]}>
                {/* country code */}
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter]}
                        disabled={props.isCountriesDisabled && props.isCountriesDisabled}
                        onPress={() => _toggleCountriesModal(true)}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize16, Styles.lineHeight24, Styles.colorMirage, Styles.paddingRight4]}>
                            {COUNTRIES[selectedCountry].country_code}
                        </Text>
                        <Icon name={'chevron-down'}
                            size={CONSTANTS.Width20}
                            color={COLORS.DARK_JUNGLE_GREEN} />
                    </TouchableOpacity>
                    {/* <View style={[Styles.height24, Styles.backgroundColorLevenderGrey, Styles.width1]} /> */}
                </View>

                <View style={[Styles.flexOne, Styles.height52]}>
                    <TextInput style={[Styles.flexOne, Styles.poppinsRegular, Styles.fontSize14, Styles.colorBlack, Styles.paddingLeft12, Styles.alignItemsCenter, Styles.height48, { lineHeight: 20 }]}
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
                        maxLength={10}
                        onChangeText={onChangeText}
                        onSubmitEditing={onSubmitEditing}
                        selectionColor={COLORS.LAVENDER_GREY}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        cursorColor={COLORS.BLACK}
                        onFocus={() => onFocus(id)}
                        onBlur={onBlur()}
                    />
                </View>

                {
                    (inputButton) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        disabled={disableButton}
                        onPress={_handleSendOtp}
                        style={[Styles.justifyCenter]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue,
                        Styles.borderBottomWidth1, Styles.borderColorBlue]}>{(buttonType == 1) ? 'Send OTP' : 'Edit'}</Text>
                    </TouchableOpacity>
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
                    selectedId={selectedCountry}
                    onClose={() => _toggleCountriesModal(false)}
                    onSelect={_handleSelectCountry} />
            }
        </View>
    )
}

PhoneTextInput.defaultProps = {
    disableButton: false,
    validInput: false,
    inputButton: false,
    buttonType: 1,
    approxInput: false,
    approxValue: 0
}
