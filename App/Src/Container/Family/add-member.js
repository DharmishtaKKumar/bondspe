/* File : edit-bank.js
 * Description :  edit-bank screen
 *  Author URI : https://evoqins.com
 * Integrations :react-native-toast-message,@react-navigation/native
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, ScrollView, KeyboardAvoidingView, StatusBar, Keyboard, Platform, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useIsFocused } from '@react-navigation/native';
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomTextInput, PhoneInput } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { KYCStatusModal, VerifyOTPModal } from "../../Components/Modal";
import { ToastView } from "../../Components/Toast";
import { Service } from "../../../Service";

export default function AddMember(props) {

    //useNavigation variable
    const navigation = useNavigation();

    //useRef variables
    const clientIdRef = useRef();
    const panRef = useRef();
    const phoneNumRef = useRef();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [clientId, setClientId] = useState('');
    const [clientIdError, setClientIdError] = useState('');
    const [pan, setPan] = useState('');
    const [panError, setPanError] = useState('');
    const [phoneNum, setPhoneNum] = useState('');
    const [phoneNumError, setPhoneNumError] = useState();
    const [showOtpModal, setShowOtpModal] = useState(false);
    const [memberOtp, setMemberOtp] = useState('');
    const [successModal, setSuccessModal] = useState(false);
    const [failureModal, setFailureModal] = useState(false);
    const [toastMsg, setToastMsg] = useState(null);
    const [countryCode, setCountryCode] = useState(props.route.params?.country_code ? props.route.params?.country_code : '+91');

    useEffect(() => {
        setClientIdError('');
    }, [clientId]);

    useEffect(() => {
        setPanError('');
    }, [pan]);

    useEffect(() => {
        setPhoneNumError('');
    }, [phoneNum]);

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    // handle modal close
    const _onClose = () => {
        navigation.goBack();
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    //Function to request otp
    const _handleOtpRequest = () => {
        let valid = _validateFiled();
        if (valid) {
            // navigation.goBack();
            // setShowOtpModal(true);
            setApiLoading(true);
            _addFamily();
        }
    }

    //Function to close the otp modal
    const _handleCloseOtpModal = (status) => {
        setShowOtpModal(false);
    }

    //Function to handle invest otp modal
    function _handleInvestOtpModal(otp) {
        setMemberOtp(otp);
        setShowOtpModal(false);
        // setSuccessModal(true);
        // navigation.popToTop();
    }

    // handle failure modal
    function _handleFailureModal() {
        setFailureModal(false);
        navigation.goBack();
    }

    // handel nominee modal
    function _handleSuccessModal() {
        setSuccessModal(false);
        navigation.popToTop();
    }

    // Function - handling country selection
    const _handleCountryCode = (code) => {
        setCountryCode(code);
        setPhoneNum('');
    }

    // Function to validate the fields
    const _validateFiled = () => {
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        if (clientId.length == 0) {
            setClientIdError('Please enter the client Id');
            clientIdRef.current.focus();
            return false;
            // } 
            // else if (clientId.length > 0 && clientId.length < 10) {
            //     setClientIdError('Please enter a valid client Id');
            //     clientIdRef.current.focus();
            //     return false;
        } else if (pan.length == 0) {
            setPanError('Provide your PAN card number to continue');
            panRef.current.focus();
            return false;
        } else if (!pan_regex.test(pan)) {
            setPanError('Please provide a valid PAN number');
            panRef.current.focus();
            return false;
        } else if (phoneNum.length == 0) {
            setPhoneNumError('Please enter phone number');
            phoneNumRef.current.focus();
            return false;
        } else if (countryCode == '+91' && phoneNum.length != 10) {
            phoneNumRef.current.focus();
            setPhoneNumError('Phone number can only be ten digits');
            return false;
        }
        return true;
    }

    //API -  to add the family member
    async function _addFamily() {
        let country_code = countryCode;
        let is_get = false;
        let api = 'family/add';
        let params = {
            client_id: clientId,
            pan: pan,
            country_code: country_code,
            phone_number: phoneNum,
        }
        try {
            Keyboard.dismiss();
            let response = await Service(is_get, api, params);
            console.log('response |', response, params);
            
            if (response.status_code == 200) {
                setShowOtpModal(true);
                Toast.show({ type: 'success', text1: 'OTP send successfully on your device' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            // console.log('api error')
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexGrowOne]}>
           

            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd]}>

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, { maxHeight: '80%' }]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                            Add family member
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={_onClose}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={[Styles.flexGrowOne]}
                        keyboardShouldPersistTaps={'always'}
                        bounces={false}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={[Styles.flexGrowOne]}
                        overScrollMode={'never'}>

                        <View style={[Styles.paddingHorizontal16]}>
                            <CustomTextInput id={'clientId'}
                                label={'Client ID*'}
                                placeholder={'IFSH1985'}
                                value={clientId}
                                focusId={focusId}
                                editable={true}
                                inputRef={clientIdRef}
                                keyboardType={"default"}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                returnKeyType={'next'}
                                autoCompleteType={'off'}
                                error={clientIdError}
                                selectionColor={COLORS.GREY}
                                maxLength={10}
                                onFocus={() => _onFocusAnimation('clientId')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => panRef.current.focus()}
                                onChangeText={value => {
                                    setClientId(value);
                                }} />

                            <CustomTextInput id={'pan'}
                                label={'PAN*'}
                                placeholder={'EHU890IK7'}
                                value={pan}
                                focusId={focusId}
                                autoCapitalize='characters'
                                editable={true}
                                inputRef={panRef}
                                keyboardType={'default'}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                returnKeyType={'next'}
                                autoCompleteType={'off'}
                                error={panError}
                                selectionColor={COLORS.GREY}
                                maxLength={10}
                                onFocus={() => _onFocusAnimation('pan')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => phoneNumRef.current.focus()}
                                onChangeText={value => {
                                    setPan(value);
                                }} />

                            <PhoneInput id={'phoneNum'}
                                isCountriesDisabled={false}
                                label={'Phone number*'}
                                placeholder={'9876543210'}
                                value={phoneNum}
                                focusId={focusId}
                                editable={true}
                                inputRef={phoneNumRef}
                                returnKeyType={'done'}
                                keyboardType={'number-pad'}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                multiline={false}
                                maxLength={10}
                                error={phoneNumError}
                                onFocus={() => _onFocusAnimation('phoneNum')}
                                onBlur={() => _onBlurAnimation()}
                                onSubmitEditing={() => Keyboard.dismiss()}
                                onChangeText={(value) => {
                                    setPhoneNum(value);
                                }}
                                onChangeCountryCode={_handleCountryCode}
                            />
                        </View>

                        <View style={[Styles.row, Styles.margksinTop16, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                            <Icon name={'info-circle'}
                                size={CONSTANTS.Width20}
                                color={COLORS.GOLDEN_ORANGE}
                                style={[Styles.marginRight8]} />
                            <Text style={[Styles.width258, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange]}>
                                Adding a family member to receive your assets simplifies the transfer process when needed.
                            </Text>
                        </View>

                    </ScrollView>

                    <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.marginBottom16]}>
                        <PrimaryButton label={"Request OTP"}
                            // isDisabled={false}
                            onPress={() => _handleOtpRequest()} />
                    </View>
                </View>
            </View>


            {
                (showOtpModal) &&
                <VerifyOTPModal show={showOtpModal}
                    type={'ADD_FAM'}  // has to change according to type
                    toastMsg={toastMsg}
                    countryCode={countryCode}
                    phoneNumber={phoneNum}
                    loadingStatus={apiLoading}
                    onClose={() => _handleCloseOtpModal(false)}
                    onPress={_handleInvestOtpModal}
                />
            }

            {/* failure modal */}
            {
                (failureModal) &&
                <KYCStatusModal show={failureModal}
                    status={2} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={'Failed'}
                    description={'Your bank detail is not updated. Please try again later'}
                    onSelect={_handleFailureModal} />
            }

            {/* success modal */}
            {
                (successModal) &&
                <KYCStatusModal show={successModal}
                    status={1} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={'Family member added successfully'}
                    description={`Family member added successfully. Start exploring your family member investments.`}
                    onSelect={_handleSuccessModal} />
            }

            {/* ToastView */}
            <ToastView />
             </KeyboardAvoidingView>
        </SafeAreaView>
    )
}