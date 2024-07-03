
/* 
    File: phone-input.js
    Description: Phone input component
    Author URI : https://evoqins.com
    Integration:
    Version:V1.1
*/

import React from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';


export default function PhoneTextInput(props) {

    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, editable, returnKeyType, keyboardType, onFocus = () => { }, onBlur = () => { }, selectionColor, error, focusId, inputRef, inputButton, buttonType, disableButton } = { ...props };


    // handle send otp
    function _handleSendOtp() {
        props.onSendOtp(buttonType);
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
                    <TextInput style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorBlack, Styles.paddingRight8, Styles.lineHeight20]}
                        value={'+91'}
                        editable={false}
                        allowFontScaling={false} />
                    <View>
                        <View style={[Styles.height24, Styles.backgroundColorLevenderGrey, Styles.width1]} />
                    </View>
                </View>
                <View style={[Styles.flexOne, Styles.height52]}>
                    <TextInput style={[Styles.flexOne, Styles.poppinsRegular, Styles.fontSize14, Styles.colorBlack, Styles.paddingLeft8, Styles.alignItemsCenter, Styles.height48, { lineHeight: 20 }]}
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
