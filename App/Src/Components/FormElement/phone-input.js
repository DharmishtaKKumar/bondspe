
/* 
    File: phone-input.js
    Description: Phone input component
    Author URL:
    Integration:
    Version:V1.1
*/

import React, { useEffect, useState } from 'react';
import { View, TextInput, Text } from 'react-native';

// manual import
import { COLORS, Styles } from '../../../Theme';


export default function PhoneTextInput(props) {

    const [value, setValue] = useState('');

    useEffect(()=> {
        if (props.value != undefined) {
            setValue(props.value)
        }
    },[props.value])

    // common props for text input
    let { error } = { ...props };
    return (
        <View style={[]}>

            {/* text input label */}
            {(props.label) &&
                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {props.label}
                </Text>
            }

            {/* text input */}
            <View style={[Styles.height52,Styles.row,Styles.alignItemsCenter,Styles.borderWidth1, Styles.borderRadius12, Styles.borderColorGrey, Styles.paddingHorizontal14]}>

                {/* country code */}
                <Text style={[Styles.poppinsRegular, Styles.fontSize14,Styles.lineHeight20 ,Styles.colorBlack, Styles.borderRight1,Styles.borderColorLightGrey,Styles.paddingRight8, ]}>
                    +91
                </Text>

                <TextInput style={[Styles.gilroySemiBold, Styles.fontSize14,Styles.lineHeight20,Styles.paddingLeft8]}
                    selectionColor={COLORS.SPANNISH_GRAY}
                    placeholderTextColor={COLORS.DARK_GREY}
                    placeholder={props.placeholder}
                    autoCorrect={false}
                    spellCheck={false}
                    value={value}
                    allowFontScaling={false}
                    editable={props.editable != undefined ? props.editable : true}
                    ref={props.inputRef}
                    returnKeyType={props.returnKeyType != undefined ? props.returnKeyType : 'done'}
                    keyboardType={props.keyboardType != undefined ? props.keyboardType : 'default'}
                    autoComplete='off'
                    autoCompleteType='off'
                    autoFocus={false}
                    maxLength={props.maxLength != undefined ? props.maxLength : 50}
                    onChangeText={(value) => {
                        setValue(value);
                        props.onChangeText(value);
                    }}
                    numberOfLines={props.multiline == true ? null : 1}
                />
            </View>

            {/* error */}
            {props.hideError ?
                null :
                <View style={[Styles.height24,,Styles.marginTop4]}>
                    {
                        (error != undefined && error.length != 0) &&
                        <View>
                            <Text style={[Styles.gilroyRegular, Styles.fontSize12, Styles.colorRed, Styles.lineHeight14]}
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
