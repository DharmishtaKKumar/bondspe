/* 
    File: otp-input.js
    Description: OTP input component
     Author URI : https://evoqins.com
    Integration:NA
    Version:V1.1
*/

import React, { useEffect, useRef, useState, memo } from 'react';
import { View, Text, TextInput, TouchableOpacity, Keyboard } from 'react-native';

// Manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";


export default memo(OTPInput);
function OTPInput(props) {

    // UseState variables
    const [value, setValue] = useState('');
    const [selected, setSelected] = useState(null);
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    // Input ref
    const inputRef = useRef();

    // Back handler
    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true); // or some other action
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false); // or some other action
            }
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }, []);

    useEffect(() => {
        if (props.onFocus == null) {
            setKeyboardVisible(false);
        } else if (props.onFocus === false) {
            inputRef.current.blur();
        } else {
            inputRef.current.focus();
        }
    }, [props.onFocus]);


    //Call back for values
    useEffect(() => {
        // initially focused
        // setSelected(value.length + 1);
        if (props.length != 6) {
            setSelected(value.length + 1);
            // update props
            if (value.length > 3) {
                props.onChangeOTP(true, value);
                setSelected(null);
                Keyboard.dismiss();
            } else {
                props.onChangeOTP(false, value);
            }
        } else {
            setSelected(value.length + 1);
            // update props
            if (value.length > 5) {
                props.onChangeOTP(true, value);
                setSelected(null);
                Keyboard.dismiss();
            } else {
                props.onChangeOTP(false, value);
            }
        }

    }, [value]);

    useEffect(() => {
        if (props.pinInvalid) {
            setValue("")
        }
    }, [props.pinInvalid]);

    // Focus on click
    function _focusFields() {
        if (props.length != 6) {
            if (value.length == 0) {
                setSelected(1);
            } else if (value.length == 4) {
                setSelected(4);
                // TODO
                inputRef.current.blur();
                inputRef.current.focus();

            } else {
                setSelected(value.length + 1);
            }
        } else {
            if (value.length == 0) {
                setSelected(1);
            } else if (value.length == 6) {
                setSelected(6);
                // TODO
                inputRef.current.blur();
                inputRef.current.focus();

            } else {
                setSelected(value.length + 1);
            }
        }
        // note: directly not interact with keyboard 
        if (isKeyboardVisible == false) {
            inputRef.current.blur();
            inputRef.current.focus();
        }
    }

    return (
        <View style={[props.type == 1 ? null : Styles.paddingHorizontal16]}>
            {
                (props.label != undefined) &&
                <Text style={[Styles.fontSize14, Styles.colorBlack, Styles.lineHeight24, Styles.paddingBottom8, (props.type == 1) ? [Styles.poppinsSemiBold] : [Styles.poppinsMedium]]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {props.label}
                </Text>
            }
            <View style={[Styles.height56]}>
                <View style={[Styles.row, Styles.position]}>

                    {/* Input one */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.height52, (props.length == 6 ? Styles.Width40 : Styles.Width48), Styles.borderRadius12, Styles.borderWidth2, Styles.center, (selected == 1 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                        onPress={() => _focusFields()}>
                        {(!value.charAt(0)) ? null : <Text style={[Styles.poppinsMedium, Styles.colorBlack, Styles.paddingVertical16, Styles.fontSize14, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>

                    {/* Input Two */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.height52, (props.length == 6 ? Styles.Width40 : Styles.Width48), Styles.borderRadius12, Styles.center, (props.length == 6 ? Styles.marginLeft8 : Styles.marginLeft16), Styles.borderWidth2, (selected == 2 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                        onPress={() => _focusFields()}>
                        {(!value.charAt(1)) ? null : <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, , Styles.paddingVertical16, Styles.textAlignCenter]} >*</Text>}
                    </TouchableOpacity>

                    {/* Input Three */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.height52, (props.length == 6 ? Styles.Width40 : Styles.Width48), Styles.borderRadius12, Styles.center, (props.length == 6 ? Styles.marginLeft8 : Styles.marginLeft16), Styles.borderWidth2, (selected == 3 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                        onPress={() => _focusFields()}>
                        {(!value.charAt(2)) ? null : <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, , Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>

                    {/* Input Four */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.height52, (props.length == 6 ? Styles.Width40 : Styles.Width48), Styles.borderRadius12, Styles.center, (props.length == 6 ? Styles.marginLeft8 : Styles.marginLeft16), Styles.borderWidth2, (selected == 4 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                        onPress={() => _focusFields()}>
                        {(!value.charAt(3)) ? null : <Text style={[Styles.textAlignCenter, Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, , Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>

                    {
                        (props.length == 6) &&
                        <View style={[Styles.row]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.height52, Styles.Width40, Styles.borderRadius12, Styles.center, Styles.marginLeft8, Styles.borderWidth2, (selected == 5 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                                onPress={() => _focusFields()}>
                                {(!value.charAt(4)) ? null : <Text style={[Styles.textAlignCenter, Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, , Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.height52, Styles.Width40, Styles.borderRadius12, Styles.center, Styles.marginLeft8, Styles.borderWidth2, (selected == 6 && (inputRef.current != null && inputRef.current.isFocused())) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                                onPress={() => _focusFields()}>
                                {(!value.charAt(5)) ? null : <Text style={[Styles.textAlignCenter, Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, , Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                            </TouchableOpacity>
                        </View>
                    }
                </View>

                {/* Text input */}
                <TextInput value={value}
                    ref={inputRef}
                    caretHidden={true}
                    autoFocus={props.onFocus == undefined}
                    keyboardType={'number-pad'}
                    secureTextEntry={true}
                    returnKeyType={'done'}
                    allowFontScaling={false}
                    maxLength={props.maxLength}
                    style={[Styles.Width32, { color: 'transparent', height: 56 }]}
                    onSubmitEditing={() => setSelected(null)}
                    selectionColor={COLORS.LAVENDER_GREY}
                    placeholderTextColor={COLORS.LAVENDER_GREY}
                    cursorColor={COLORS.PRIMARY_COLOR}
                    onChangeText={(text) => {
                        setValue(text);
                    }} />
            </View>

            {/* Error */}
            {
                <View style={[Styles.height24, Styles.marginTop4]}>
                    {
                        (props.error != undefined && props.error.length != 0) &&
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize9, Styles.colorRed, Styles.lineHeight14]}
                                numberOfLines={2}>
                                {'* '}{props.error}
                            </Text>
                        </View>
                    }
                </View>
            }
        </View>

    );
}


// OTPInput.defaultProps = {
//     maxLength: 4
// }