/* 
    File: external-portfolio.js
    Description: external portfolio card file
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, TouchableOpacity, TouchableWithoutFeedback, SafeAreaView, StatusBar, KeyboardAvoidingView, ScrollView, Modal } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { CustomTextInput, OTPInput } from "../../Components/FormElement";
import { ExternalFundOtp } from "../../Components/Modal";

export default function ExternalFundsModal(props) {

    //navigation 
    const navigation = useNavigation();
    const panRef = useRef();
    const numberRef = useRef();


    const [apiLoading, setApiLoading] = useState(false);
    const [panNumber, setPanNumber] = useState('');
    const [panNumberError, setPanNumberError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [validInput, setValidInput] = useState(false);
    const [number, setNumber] = useState('');
    const [numberError, setNumberError] = useState('');
    const [validNumber, setValidNumber] = useState(false);
    const [externalOtpModal, setExternalOtpModal] = useState(false);

    // clear error message
    useEffect(() => {
        setPanNumberError('');
        setValidInput(false);
    }, [panNumber]);

    // clear number error
    useEffect(() => {
        if (/^[6-9]\d{10}$/gi.test(number)) {
            setValidNumber(true);
        } else {
            setValidNumber(false);
        }
        setNumberError('');
    }, [number]);

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // validating all the fields
    const validateFields = () => {
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        if (panNumber.length == 0) {
            setPanNumberError('PAN card number is required');
            panRef.current.focus();
            return false;
        }
        if (panNumber.length != 10) {
            setPanNumberError('Enter a valid PAN number');
            panRef.current.focus();
            return false;
        }
        if (!pan_regex.test(panNumber)) {
            setPanNumberError('Enter a valid PAN number');
            panRef.current.focus();
            return false;
        }
        else if (number.length == 0) {
            setNumberError('Number cannot be empty');
            return false;
        }
        if (/^[6-9]\d{9}$/gi.test(number) == false) {
            setNumberError('Number is not valid');
            return false;
        }
        return true;
    };


    const _goBack = () => {
        navigation.goBack();
    }

    const _handleApplyButton = () => {
        const is_valid = validateFields();
        if (is_valid == true) {
            setExternalOtpModal(true, {
                number:number,
            })
        }
    }

    const _closeExternalOtpModal = (status) => {
        setExternalOtpModal(status);
    }


    return (
        <SafeAreaView style={[Styles.flexOne]}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>

                        {/* heading of the page */}
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                            Import external portfolio
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.backgroundColorSmokeWhite, Styles.paddingHorizontal16, Styles.paddingVertical12]}>
                        <View style={[Styles.row]}>
                            <Image source={require("../../../Assets/images/external_portfolio.png")}
                                resizeMode="contain"
                                style={[Styles.Width58, Styles.height65]} />
                            <View style={[Styles.column, Styles.paddingLeft12, Styles.marginRight16]}>
                                <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                                    Please enter your PAN number
                                </Text>
                                <Text style={[Styles.fontSize12, Styles.poppinsMedium, Styles.lineHeight20, Styles.colorBlack, Styles.alignSelfCenter, Styles.marginRight16]}>
                                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                        <CustomTextInput id={'pan'}
                            label={'Enter your PAN number*'}
                            placeholder={'EHU890IK7'}
                            value={panNumber}
                            autoCapitalize='characters'
                            focusId={focusId}
                            editable={true}
                            inputRef={panRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('pan')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => numberRef.current.focus()}
                            returnKeyType={'done'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={panNumberError}
                            maxLength={10}
                            validInput={validInput}
                            onChangeText={value => {
                                setPanNumber(value);
                            }} />
                    </View>

                    <View style={[Styles.paddingHorizontal16]}>
                        <CustomTextInput id={'number'}
                            label={'Phone number*'}
                            placeholder={'7878787878'}
                            value={number}
                            focusId={focusId}
                            editable={true}
                            inputRef={numberRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('number')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => numberRef.current.focus()}
                            returnKeyType={'done'}
                            keyboardType={'number-pad'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={numberError}
                            maxLength={10}
                            disableButton={validNumber}
                            onChangeText={(value) => {
                                setNumber(value);
                            
                                // setNumber(value);
                            }} />
                    </View>

                    <View style={[Styles.row, Styles.paddingHorizontal16, Styles.backgroundColorLightOrange, Styles.paddingVertical16, Styles.marginHorizontal16, Styles.borderRadius16]}>
                        <Icon name='info-circle'
                            size={CONSTANTS.Width20}
                            style={[Styles.colorGoldenOrange, Styles.paddingRight8]} />
                        <View style={[Styles.marginRight24]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.poppinsRegular, Styles.colorGoldenOrange, Styles.alignSelfCenter]}>
                                Please make sure the phone has linked with the PAN
                            </Text>
                        </View>
                    </View>

                    {/* cancel and apply button */}
                    <View style={[Styles.row, Styles.paddingTop32, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingBottom16, Styles.justifyFlexEnd, Styles.backgroundColorWhite]}>
                        <View style={[Styles.flexOne, Styles.marginRight8]}>
                            <SecondaryButton
                                label={'Cancel'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _goBack()}
                            />
                        </View>
                        <View style={[Styles.flexOne]}>
                            <PrimaryButton
                                label={'Apply'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _handleApplyButton()}
                            />
                        </View>
                    </View>
                </View>
            </View>
            
                
            {
                externalOtpModal == true &&
                <ExternalFundOtp show={externalOtpModal}
                    onClose={() => _closeExternalOtpModal(false)} />
            }
            
        </SafeAreaView >
    )
}