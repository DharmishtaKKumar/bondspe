/* File : custom-input-v2.js
 * Description : custom input v2 component
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { Fragment, memo } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { opacity } from 'react-native-reanimated/lib/typescript/reanimated2/Colors';

export default memo(CustomInputV2);
function CustomInputV2(props) {

    // handle send otp
    function _handleSendOtp() {
        props.onSendOtp(buttonType);
    }

    let { id, label, value, placeholder, onChangeText, onSubmitEditing, addressOpacity, editable, autoFocus, returnKeyType, keyboardType, secureTextEntry, autoCompleteType, caretHidden, autoCapitalize, maxLength, onFocus = () => { }, onBlur = () => { }, error, focusId, inputRef, validInput, inputButton, buttonType, disableButton, approxInput, approxValue } = { ...props };

    return (
        <Fragment>
            {/* label */}
            {
                (label != undefined) &&
                <View style={[Styles.marginLeft12, Styles.alignSelfFlexStart, Styles.paddingHorizontal4, { marginBottom: -CONSTANTS.Width8, backgroundColor: props.isLoginBg ? props.isLoginBg : COLORS.WHITE, zIndex: 999 }]}>
                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.colorBlack, Styles.lineHeight15]}
                        numberOfLines={1}
                        ellipsizeMode={'tail'}>
                        {label ? label : placeholder}
                    </Text>
                </View>
            }

            {/* add popins font */}
            {/* text input */}
            <View style={[

                Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.borderWidth2,
                (props.type == 1) ? [Styles.height148, Styles.paddingTop16] : [Styles.height52, Styles.alignItemsCenter],
                (editable == false && props.addressOpacity == true) && [Styles.opacity64],

                ((validInput && focusId == id) || (validInput)) ? Styles.borderColorDarkGreen : (focusId == id) ? Styles.borderColorBlue : Styles.borderColorLiteLightGrey]}>
                <TextInput style={[(props.type == 1) ? [Styles.height120] : [Styles.justifyCenter, Styles.height52], Styles.fontSize14, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack, Styles.flexOne]}
                    autoCorrect={false}
                    spellCheck={false}
                    allowFontScaling={false}
                    value={value}
                    editable={editable}
                    addressOpacity={props.addressOpacity}
                    ref={inputRef}
                    returnKeyType={returnKeyType}
                    secureTextEntry={secureTextEntry}
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    autoCapitalize={autoCapitalize}
                    autoCompleteType={autoCompleteType}
                    importantForAutofill={'no'}
                    autoFocus={autoFocus}
                    caretHidden={caretHidden}
                    textAlignVertical={props.multiline == true ? 'top' : 'center'}
                    placeholder={placeholder}
                    onChangeText={onChangeText}
                    onSubmitEditing={onSubmitEditing}
                    selectionColor={COLORS.LAVENDER_GREY}
                    placeholderTextColor={COLORS.LAVENDER_GREY}
                    cursorColor={COLORS.PRIMARY_COLOR}
                    onFocus={() => onFocus(id)}
                    onBlur={onBlur()}
                    {...props} />

                {(validInput) &&
                    <Icon name={'valid-check'}
                        size={CONSTANTS.Width16}
                        color={COLORS.DARK_GREEN} />
                }

                {
                    props.icon &&
                    <View style={[props.iconStyle, Styles.alignSelfFlexEnd, Styles.center, Styles.fullHeight]}>
                        <Icon name={props.icon}
                            style={props.iconStyle ? props.iconStyle : null}
                            size={props.iconSize ? props.iconSize : CONSTANTS.Width24}
                            color={props.iconColor ? props.iconColor : COLORS.LIGHT_SILVER} />
                    </View>
                }

                {
                    (inputButton) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        disabled={disableButton}
                        onPress={_handleSendOtp}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue,
                        Styles.borderBottomWidth1, Styles.borderColorBlue]}>{(buttonType == 1) ? 'Send OTP' : 'Edit'}</Text>
                    </TouchableOpacity>
                }
                {

                    (approxInput) &&
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight22, Styles.colorLiteLightGrey]}>
                            Approx.{' '}
                        </Text>
                        <Text style={[Styles.poppinsInter, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack]}>
                            ₹ {''}
                            <Text style={[Styles.poppinsRegular]}>
                                {approxValue}
                            </Text>
                        </Text>

                    </View>
                }
            </View>

            {/* error */}
            {
                (props.hideError != true) && (
                    <View style={[Styles.height24, Styles.marginTop4]}>
                        {
                            (error != undefined && error.length != 0) ?
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, (validInput) ? Styles.colorDarkGreen : Styles.colorRed]}
                                    numberOfLines={1}>
                                    {(validInput) ? error : '* ' + error}
                                </Text>
                                :
                                <View />
                        }
                    </View>
                )
            }
        </Fragment>
    );
}

CustomInputV2.defaultProps = {
    disableButton: false,
    validInput: false,
    inputButton: false,
    buttonType: 1,
    approxInput: false,
    approxValue: 0
}