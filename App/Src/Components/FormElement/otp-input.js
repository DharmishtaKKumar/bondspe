
/* 
    File: otp-input.js
    Description: OTP input component
     Author URI : https://evoqins.com
    Integration:NA
    Version:V1.1
*/

import React, { useRef, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Keyboard } from 'react-native';


// Manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function OTPInput(props) {
    
    // reference variable
    const initialRender = useRef(true);

    // UseState variables
    const [value, setValue] = useState('');
    const [selected, setSelected] = useState(null);
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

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
        if (initialRender.current == false) {
            setSelected(value.length + 1);

            // update props
            if (value.length > 3) {
                props.onChangeOTP(true, value);
                setSelected(null);
                Keyboard.dismiss();
            } else {
                props.onChangeOTP(false, value);
            }
        }
        initialRender.current = false;
    }, [value]);

    useEffect(() => {
        if (props.pinInvalid) {
            setValue("")
        }
    }, [props.pinInvalid]);

    useEffect(() => {
        if (props.isMultiple == true) {
            setIsFocused(props.id == props.focusId);
            setSelected(value.length != 4 ? value.length + 1 : 4);
        }
    }, [props.focusId]);

    // Focus on click
    function _focusFields(ref) {
        if (value.length == 0) {
            setSelected(1);
        } else if (value.length == 4) {
            setSelected(4);
        } else {
            setSelected(value.length + 1);
        }

        if (props.isMultiple == true) {
            props.onFocus(props.id);
        }

        // note: directly not interact with keyboard 
        if (isKeyboardVisible == false) {
            ref.current.blur();
            ref.current.focus();
        }
        initialRender.current = false;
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
                        style={[Styles.height52, Styles.Width48, Styles.borderRadius12, Styles.borderWidth2, Styles.center, selected == 1 && (props.isMultiple == true ? isFocused : true) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                        onPress={() => _focusFields(props.reference)}>
                        {(!value.charAt(0)) ? null : <Text style={[Styles.poppinsMedium, Styles.colorBlack, Styles.paddingVertical16, Styles.fontSize14, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>

                    {/* Input Two */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.height52, Styles.Width48, Styles.borderRadius12, Styles.center, Styles.marginLeft16, Styles.borderWidth2, selected == 2 && (props.isMultiple == true ? isFocused : true) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                        onPress={() => _focusFields(props.reference)}>
                        {(!value.charAt(1)) ? null : <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, , Styles.paddingVertical16, Styles.textAlignCenter]} >*</Text>}
                    </TouchableOpacity>

                    {/* Input Three */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.height52, Styles.Width48, Styles.borderRadius12, Styles.center, Styles.marginLeft16, Styles.borderWidth2, selected == 3 && (props.isMultiple == true ? isFocused : true) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                        onPress={() => _focusFields(props.reference)}>
                        {(!value.charAt(2)) ? null : <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, , Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>

                    {/* Input Four */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.height52, Styles.Width48, Styles.borderRadius12, Styles.center, Styles.marginLeft16, Styles.borderWidth2, selected == 4 && (props.isMultiple == true ? isFocused : true) ? Styles.borderColorBlue : Styles.borderColorGrey]}
                        onPress={() => _focusFields(props.reference)}>
                        {(!value.charAt(3)) ? null : <Text style={[Styles.textAlignCenter, Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, , Styles.paddingVertical16, Styles.textAlignCenter]}>*</Text>}
                    </TouchableOpacity>
                </View>

                {/* Text input */}
                <TextInput value={value}
                    ref={props.reference}
                    caretHidden={true}
                    autoFocus={false}
                    keyboardType={'number-pad'}
                    secureTextEntry={true}
                    returnKeyType={'done'}
                    allowFontScaling={false}
                    maxLength={props.maxLength}
                    style={[Styles.Width32, { color: 'transparent', height: 56 }]}
                    onFocus={() => _focusFields(props.reference)}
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
                                numberOfLines={1}>
                                {'* '}{props.error}
                            </Text>
                        </View>
                    }
                </View>
            }
        </View>

    );
}


OTPInput.defaultProps = {
    maxLength: 4
}