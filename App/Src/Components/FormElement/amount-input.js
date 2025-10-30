/*
 *   File : amount-input.js
 *   Author URI : https://evoqins.com
 *   Description : amount input component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TextInput } from 'react-native'
import { _formatToRupees } from "../../../Helper/converter";

//manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(AmountTextInput);
function AmountTextInput(props) {

    // useState variables
    const [value, setValue] = useState('');
    const [maxLength, setMaxLength] = useState(null);

    useEffect(() => {
        if (props.value != undefined) {
            setValue(props.value);
        }
    }, [props.value]);

    useEffect(() => {
        let extended_length = props.maxLength == 7 ? 2 : 3
        setMaxLength(props.maxLength + extended_length);
    }, [props.maxLength]);

    useEffect(() => {
        let formatted_value = value == '' ? '' : typeof (value) != 'string' ? value.toString().replace(/[^0-9]/g, '') : value.replace(/[^0-9]/g, '');
        let extraLength = formatted_value.length - props.maxLength;
        formatted_value = formatted_value.length > props.maxLength ? formatted_value.slice(0, -extraLength) : formatted_value;
        if (Number(formatted_value) != 0) {
            formatted_value = _formatToRupees(formatted_value);
            setValue(formatted_value);
        }
    }, [value]);

    // text input functions for focus
    function _onfocus() {
        props.onFocus();
    }

    // text input functions for focus
    function _onBlur() {
        props.onEndEditing();
    }

    return (
        <View>
            {
                props.label &&
                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, props.isV2 ? [Styles.marginLeft12, Styles.alignSelfFlexStart, Styles.paddingHorizontal4, { marginBottom: -CONSTANTS.Width8, backgroundColor: props.labelBGColor ? props.labelBGColor : COLORS.WHITE, zIndex: 999 }] : [Styles.marginBottom8]]}>
                    <Text style={[(props.type == 1) ? [Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14] : [Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24], Styles.colorBlack, props.isV2 && [Styles.fontSize12, Styles.lineHeight15]]}>
                        {props.label}
                    </Text>

                    {
                        props.rightLabel &&
                        <Text style={[Styles.colorBlack, Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight14]}>
                            {props.rightLabel}
                        </Text>
                    }
                </View>
            }
            <View style={[Styles.flexOne, Styles.height48, Styles.row, Styles.alignItemsCenter, Styles.borderWidth1, Styles.borderRadius12, Styles.paddingHorizontal16, (props.focusId == props.id) ? Styles.borderColorBlue : Styles.borderColorGrey]}>
                {(props.type == 1) &&
                    <Text style={[Styles.interMedium, Styles.fontSize18, Styles.lineHeight20, Styles.colorBlack, Styles.marginRight8]}>
                        ₹
                    </Text>
                }

                <View style={[Styles.row, Styles.flexOne, Styles.height48, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingTop4]}>
                    <TextInput value={value}
                        ref={props.inputRef}
                        keyboardType={props.keyboardType && props.keyboardType}
                        returnKeyType={props.returnKeyType && props.returnKeyType}
                        editable={props.editable != undefined ? props.editable : true}
                        maxLength={props.maxLength && maxLength}
                        placeholder={props.placeHolder && props.placeHolder}
                        autoCorrect={false}
                        spellCheck={false}
                        allowFontScaling={false}
                        style={[Styles.colorBlack, Styles.height48, Styles.flexOne,
                        (props.type == 1) ? [Styles.height48, Styles.poppinsMedium, Styles.fontSize18, Styles.lineHeight20, Styles.justifyCenter] : [Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20]
                        ]}
                        onSubmitEditing={props.onSubmitEditing}
                        selectionColor={COLORS.LAVENDER_GREY}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        cursorColor={COLORS.PRIMARY_COLOR}
                        onFocus={() => _onfocus()}
                        onBlur={() => _onBlur()}
                        onChangeText={(val) => {
                            let new_val = val.replace(/[^\w\s]/gi, '');
                            new_val = Number(new_val) == 0 ? new_val : new_val.slice(0, props.maxLength).replace(/^0+/, '');
                            props.onChangeText(Number(new_val));
                            setValue(val);
                        }} />
                    {

                        (props.approxInput) &&
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight22, Styles.colorLiteLightGrey]}>
                                Approx. unit :{' '}
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack]}>
                                {props.approxValue}
                            </Text>
                        </View>
                    }

                </View>

            </View>
            <View style={[Styles.height24]}>
                {
                    props.error.length != 0 &&
                    <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                        numberOfLines={1}>
                        {'* '}{props.error}
                    </Text>
                }
            </View>
        </View>
    );
}

