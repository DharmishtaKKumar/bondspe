/* 
    File: external-otp.js
    Description: external otp card file
    Author URI : https://evoqins.com
    Integration: react-native-toast-message, @react-navigation/native
    Version: V1.1
*/

import React, { useEffect, useState, createRef } from "react";
import { View, Text, TouchableOpacity, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Modal, Platform, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { useSelector } from 'react-redux';

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { OTPInput } from "../../Components/FormElement";
import ExternalFundStatus from "./external-fund-status";
import { Service } from "../../../Service";
import { toastConfig } from "../../../Navigator/route";

export default function ExternalFundOtp(props) {

    // useSelector variable
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);

    const [apiLoading, setApiLoading] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [second, setSecond] = useState(0);
    const [invalidOtp, setInvalidOtp] = useState(false);
    const [successModal, setSuccessModal] = useState(false);
    const [CASSignature, setCASSignature] = useState(props.CASSignature);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);

    // keyboard event listener
    useEffect(() => {
        setSecond(30); 
        const keyboardWillShowListener = Keyboard.addListener("keyboardDidShow", (e) => {
            setKeyboardOffsetHeight(e.endCoordinates.height);
        });

        const keyboardWillHideListener = Keyboard.addListener("keyboardDidHide", () => {
            setKeyboardOffsetHeight(0);
        });

        return () => {
            keyboardWillHideListener.remove();
            keyboardWillShowListener.remove();
        };
    }, []);
    

    //setting initial client data
    useEffect(() => {
        setCASSignature(props.CASSignature);
    }, [props.CASSignature]);

    // Set seconds
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        }
    }, [second]);

    // handle resend otp
    function _handleResendOtp() {
        if (second == 0) {
            _resendMFCentralOTP();
        }
    }

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    //handling update otp
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status == true) {
            setOtp(data);
        } else {
            setOtp('');
        }
    }

    //validating the otp input
    const _validateFields = () => {
        if (otp.length == 0) {
            setOtpError('Enter the OTP');
            return false;
        }
        else if (otp.length != 6) {
            setOtpError('Provide valid OTP');
            return false;
        }
        return true;
    }

    //handling confirm button
    const _handleConfirm = () => {
        const is_valid = _validateFields();
        if (is_valid == true) {
            setApiLoading(true);
            _serviceCasInitiate();
        }
    }

    // API - mf-services/cas/initiate
    async function _serviceCasInitiate() {
        console.log('CASSignature :: ',CASSignature)
        let get = false;
        let api = 'mf-services/cas/consent';
        let token = null;
        let params = {
            otp: otp,
            req_id: CASSignature.req_id,
            otp_ref: CASSignature.otp_ref,
            user_subject_reference: CASSignature.user_subject_reference,
            client_ref_no: CASSignature.client_ref_no
        };

        try {
            let response = await Service(get, api, params, token);
            console.log('response CAS Consent', response, params)
            if (response.status_code == 200) {
                setTimeout(()=> {
                    _getStatement();
                    setApiLoading(true);
                }, 15000);
                
            } else {
                
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
            
        } catch (error) {
            console.log('api error', error);
        }
    };

    //API - to get the external data
    async function _getStatement() {
        let get = false;
        let api = 'mf-services/cas/get-statement';
        let token = null;
        let params = {
            req_id: CASSignature.req_id,
            client_ref_no: CASSignature.client_ref_no
        };

        try {
            let response = await Service(get, api, params, token);
            console.log('get statement response', response);
            if (response.status_code == 200) {
                setApiLoading(false);
                props.onNextStep(); // show success modal
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log('api error', error)
        }
    }

    // API - resend OTP
    async function _resendMFCentralOTP() {
        let get = false;
        let api = 'mf-services/cas/initiate';
        let token = null;
        let params = {
            pan: props.pan
        };

        try {
            let response = await Service(get, api, params, token);
            if (response.status_code == 200) {
                setCASSignature(response.data); // update OTP ref and other info
                setOtp('');
                setSecond(30);

            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => _goBack()}>

            <TouchableWithoutFeedback>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne, Styles.backgrokundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>

                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                Enter OTP
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _goBack()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    style={[Styles.backgroundColorTealishBlue, Styles.colorBlack, Styles.borderRadius38, Styles.padding4]} />
                            </TouchableOpacity>
                        </View>

                        <View style={[Styles.paddingTop24]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                An OTP has been sent to your registered {(PROFILE.phone.country_code == '+91') ? 'mobile number' : 'Email ID'}.{' '}
                                {
                                    (PROFILE.phone.country_code == '+91') ?
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlue]}>
                                            {props.countryCode} {props.number}{' '}
                                        </Text>
                                        :
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlue]}>
                                            {PROFILE.email}
                                        </Text>
                                }
                            </Text>
                        </View>

                        <View style={[Styles.paddingTop24]}>
                            <OTPInput onChangeOTP={_handleUpdateOtp}
                                type={1}
                                length={6}
                                maxLength={6}
                                label={"Enter your OTP*"}
                                error={otpError}
                                pinInvalid={invalidOtp} />

                            <View style={[Styles.row]}>
                                    {
                                        (second > 0) &&
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                                Time remaining {second}{(second > 1) ? ' seconds' : ' second'}
                                            </Text>
                                    }

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    disabled={second > 0}
                                    onPress={_handleResendOtp}
                                    style={[(second != 0) && Styles.paddingLeft8, Styles.column, Styles.paddingTop4]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, (second == 0) ? Styles.colorBlue : Styles.colorGrey]}>
                                        Re-send OTP
                                    </Text>
                                    <View style={[Styles.borderBottomWidth1, (second == 0) ? Styles.borderColorBlue : Styles.borderColorGrey]} />
                                </TouchableOpacity>
                            </View>

                        </View>

                        <View style={[Styles.rowCenter, Styles.paddingTop24,]}>
                            <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                <SecondaryButton
                                    label={'Cancel'}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_goBack} />
                            </View>

                            <View style={[Styles.flexOne]}>
                                <PrimaryButton
                                    label={"Confirm"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleConfirm}/>
                            </View>
                        </View>

                    </View>
                </View>

           
            </KeyboardAvoidingView>

          {/* full page loader when importing external portfolio */}
          {
                (apiLoading == true) &&
                    <View style={[Styles.positionCenter]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                        <View style= {[Styles.paddingTop12]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                Fetching your investments from MFCentral       
                            </Text>
                        </View>
                    </View>
            }
            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>

    )
}