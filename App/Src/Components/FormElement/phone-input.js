
/* 
    File: phone-input.js
    Description: Phone input component
    Author URI : https://evoqins.com
    Integration:
    Version:V1.1
*/

import React, { useEffect, useState } from 'react';
import { View, TextInput, Text } from 'react-native';

// manual import
import { COLORS, Styles } from '../../../Theme';


export default function PhoneTextInput(props) {

    // common props for text input
    let { id, label, value, placeholder, onChangeText, onSubmitEditing, placeholderTextColor, editable, autoFocus, returnKeyType, keyboardType, secureTextEntry, autoCompleteType, autoCapitalize, maxLength, onFocus = () => { }, onBlur = () => { }, selectionColor, error, focusId, inputRef, disabled,multiline} = { ...props };
    return (
        <View style={[]}>

            {/* text input label */}
            {(label) &&
                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label}
                </Text>
            }

            {/* text input */}
            <View style={[Styles.height52, Styles.row, Styles.alignItemsCenter, Styles.borderWidth1, Styles.borderRadius12, Styles.paddingHorizontal14, (focusId == id) ? Styles.borderColorBlue : Styles.borderColorGrey]}>

                {/* country code */}
                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorBlack, Styles.borderRight1, Styles.borderColorLightGrey, Styles.paddingRight8]}>
                    +91
                </Text>
                <TextInput style={[Styles.flexOne, Styles.poppinsRegular, Styles.fontSize14, Styles.paddingLeft8]}
                    selectionColor={COLORS.LIGHT_GREY}
                    placeholderTextColor={COLORS.DARK_GREY}
                    placeholder={placeholder}
                    autoCorrect={false}
                    spellCheck={false}
                    value={value}
                    onFocus={() => onFocus(id)}
                    onBlur={onBlur()}
                    allowFontScaling={false}
                    editable={editable != undefined ? editable : true}
                    ref={inputRef}
                    returnKeyType={returnKeyType != undefined ? returnKeyType : 'done'}
                    keyboardType={keyboardType != undefined ? keyboardType : 'default'}
                    autoComplete='off'
                    autoCompleteType='off'
                    autoFocus={false}
                    maxLength={maxLength != undefined ? maxLength : 50}
                    onChangeText={onChangeText}
                    onSubmitEditing={onSubmitEditing}
                    numberOfLines={multiline == true ? null : 1}
                />
            </View>

            {/* error */}
            {props.hideError ?
                null :
                <View style={[Styles.height24, Styles.marginTop4]}>
                    {
                        (error != undefined && error.length != 0) &&
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize9, Styles.colorRed, Styles.lineHeight14]}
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
