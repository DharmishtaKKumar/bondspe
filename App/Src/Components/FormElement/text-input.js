/* File : text-input.js
 * Description : text input component
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/



import React, { Fragment } from 'react';
import { View, Text, TextInput } from 'react-native';

// manual import
import { Styles } from "../../../Theme";


export default function CustomTextInput(props) {

    let { id, label, value, placeholder, onChangeText, onSubmitEditing, placeholderTextColor, editable, autoFocus, returnKeyType, keyboardType, secureTextEntry, autoCompleteType, maxLength, onFocus = () => { }, onBlur = () => { }, selectionColor, error, focusId, inputRef, disabled } = { ...props };

    return (
        <Fragment>
            {/* label */}
            {
                (label != undefined) &&
                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.paddingBottom8]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {label ? label : placeholder}
                </Text>
            }

            {/* text input */}
            <TextInput style={[Styles.height52, Styles.paddingHorizontal16, Styles.paddingVertical16, Styles.borderRadius12, Styles.borderWidth1, Styles.borderColorGrey]}
                selectionColor={selectionColor}
                placeholderTextColor={placeholderTextColor}
                autoCorrect={false}
                spellCheck={false}
                value={value}
                editable={editable}
                ref={inputRef}
                onFocus={() => onFocus(id)}
                returnKeyType={returnKeyType}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                maxLength={maxLength}
                autoCompleteType={autoCompleteType}
                importantForAutofill={'no'}
                onBlur={onBlur()}
                autoFocus={autoFocus}
                textAlignVertical={props.multiline == true ? 'top' : 'center'}
                placeholder={placeholder}
                onChangeText={onChangeText}
                onSubmitEditing={onSubmitEditing}
                {...props} />

            {/* error */}
            {
                <View style={[Styles.height24, Styles.marginTop4]}>
                    {
                        (error != undefined && error.length != 0) ?
                            <Text style={[Styles.poppinsRegular, Styles.fontSize9, Styles.colorRed, Styles.lineHeight14]}
                                numberOfLines={1}>
                                {'* '}{error}
                            </Text>
                            :
                            <View />
                    }
                </View>
            }
        </Fragment>
    );
}