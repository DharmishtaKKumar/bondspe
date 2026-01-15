/* File : edit-sip.js
 * Description : edit sip file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useEffect, useState, useRef, createRef } from "react";
import { View, Text, StatusBar, BackHandler, TouchableOpacity, Image, ActivityIndicator, ScrollView, Platform, KeyboardAvoidingView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, StackActions } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { useIsFocused } from '@react-navigation/native';

//manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AmountTextInput, SectionTitle, OTPInput } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { SIPDatesModal, VerifyOTPModal } from "../../Components/Modal";
import { _get2FAOtp } from "../../../Helper";
import { IFSHIndicator } from "../../Components/Activity-Indicator";

export default function EditSip(props) {

    //navigation 
    const navigation = useNavigation();

    // useRef variable
    const sipRef = useRef();
    const scrollRef = useRef();
    const otpRef = createRef();

    // useState variables
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [editData, setEditData] = useState(null);
    const [sip, setSip] = useState(0);
    const [sipId, setSipId] = useState(null);
    const [focusId, setFocusId] = useState('');
    const [sipError, setSipError] = useState('');
    const [sipCalendarVisible, setSipCalendarVisible] = useState(false);
    const [sipDatesAllowed, setSipDatesAllowed] = useState([]);
    const [sipDate, setSipDate] = useState(1);
    const [suffixes, setSuffixes] = useState('');
    const [investOtp, setInvestOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [second, setSecond] = useState(0);
    const [showOtpModal, setShowOtpModal] = useState(false);

    // initial get data and request for otp
    useEffect(() => {
        setPageLoadingStatus(true);
        let data = props.route.params?.data;
        // _requestOtp();
        setEditData(data);
        setSipId(data.sip_id);
        setSip(data.amount);
        setSipDate(data.date);

        const sip_Date_array = data?.sip_date?.split(',').map(Number); // Split the string and convert to numbers
        setSipDatesAllowed(sip_Date_array);
        setPageLoadingStatus(false);
    }, []);

    // preventing hardware back button when api is in progress
    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true)
        return () => backHandler.remove()
    }, [])

    // initial call for set suffix date
    useEffect(() => {
        _setSuffixesDate();
    }, [sipDate]);

    // clear sip error
    useEffect(() => {
        setSipError('');
    }, [sip]);

    // clear otp error
    // useEffect(() => {
    //     setOtpError('');
    // }, [otp]);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        }
    }, [second]);

    useEffect(() => {
        if (investOtp != '') {
            _updateSipData(investOtp);
        }
    }, [investOtp]);

    //handling goback
    const _goBack = () => {
        navigation.goBack();
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle sip calender
    function _handleSipCalender() {
        setSipCalendarVisible(true);
    }

    // handling sip date picker
    function _handleDatePicker(date) {
        setSipDate(date.toString());
        setSipCalendarVisible(false);
    }

    // handle edit sip
    function _handleEditSip() {
        let valid = _validateField();
        if (valid) {
            setInvestOtp('');
            setShowOtpModal(true);
            // _updateSipData();
        }
    }

    //handle close otp modal
    const _handleCloseOtpModal = (status) => {
        setShowOtpModal(false);
    }

    //handle otp modal 
    function _handleInvestOtpModal(otp) {
        setInvestOtp(otp);
        // setShowOtpModal(false);
    }

    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status == true) {
            setOtp(data);
        } else {
            setOtp('');
        }
    };

    // handle request otp
    async function _handleResendOtp(params) {
        // handle re-send otp
        // _requestOtp();
    }

    // function to set the suffixes after the date
    const _setSuffixesDate = () => {
        if (sipDate == 1 || sipDate == 21) {
            setSuffixes('st');
        } else if (sipDate == 2 || sipDate == 22) {
            setSuffixes('nd');
        } else if (sipDate == 3 || sipDate == 23) {
            setSuffixes('rd');
        } else {
            setSuffixes('th');
        }
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    //validation
    const _validateField = () => {
        if (sip == 0) {
            setSipError('Please provide the SIP amount to proceed');
            return false;
            // } if (otp.length == 0) {
            //     setOtpError('Please enter the OTP');
            //     return false;
            // } else if (otp.length < 3) {
            //     setOtpError('Please enter a valid OTP');
            //     return false;
            // }
        }
        return true;
    }

    // API - get otp
    async function _requestOtp() {
        try {
            let response = await _get2FAOtp('Edit SIP');
            console.log('reponse otp>>>', response);
            if (response.status_code == 200) {
                setSecond(30);
                Toast.show({ type: 'success', text1: 'OTP send successfully on your device' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            Toast.show({ type: 'failure', text1: err });
        }
    };

    // API - edit sip
    async function _updateSipData() {
        setApiLoading(true);
        let get = false;
        let api = 'sip/edit';
        let params = {
            sip_id: sipId,
            sip_date: sipDate,
            amount: sip,
            otp: investOtp,
            type: null,  // null => To edit active sip,     ACTIVATE => For activating cancelled sips
        }

        try {
            let response = await Service(get, api, params);
            console.log('response ... sip', JSON.stringify(response), params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                setTimeout(() => {
                    const popAction = StackActions.pop(1);
                    navigation.dispatch(popAction);
                    setApiLoading(false);
                }, 1200);
                setShowOtpModal(false);
                // else if (response.message == 'OTP is not matching. Check the OTP and try again.') {
                //     Toast.show({ type: 'failure', text1: response.message });
                //     setApiLoading(false);
                // } else if (response.message == 'Unable to process your request now') {
                //     Toast.show({ type: 'failure', text1: response.message });
                //     setApiLoading(false);
                // } else if (response.message == 'No active mandate found') {
                //     Toast.show({ type: 'failure', text1: response.message });
                //     setApiLoading(false);
                //     _checkMandate();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setInvestOtp('');
                setApiLoading(false);
            }
        } catch (err) {
            setApiLoading(false);
            // console.log('err', err);  
        }
    };

    // API - check mandate-url
    async function _checkMandate() {
        let get = false;
        let api = 'mandate/check';
        let params = {
            create: true,
            Platform: 'mobile'
        };

        try {
            let response = await Service(get, api, params, undefined, true);
            console.log('check mandate edit', JSON.stringify(response), params);

            if (response.status_code == 200) {
                if (response.data.mandate_url != null) {
                    navigation.navigate("webview", {
                        type: 2,
                        url: response.data.mandate_url,
                        title: 'Create Bank Mandate for SIP',
                        navigateId: "manageSip",
                        isGoback: false,
                    });
                    setApiLoading(false);
                }
            } else {
                setApiLoading(false);
                Toast.show({ type: 'failure', text1: response.message });
                // 401 or 400
            }

        } catch (err) {
            console.log('err', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.flexOne]}>

                <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
                    {
                        (pageLoading) ?
                            <View style={[Styles.flexGrowOne, Styles.center]}>
                                {/* <ActivityIndicator color={COLORS.BLUE}
                                    size={CONSTANTS.Width24} /> */}
                                <IFSHIndicator />
                            </View>
                            :

                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                contentContainerStyle={[Styles.flexGrowOne, Styles.backgroundTransparent, Styles.justifyFlexEnd]}
                                ref={scrollRef}
                                showsVerticalScrollIndicator={false}>
                                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                                    <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>

                                        {/* heading of the page */}
                                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                            Edit SIP
                                        </Text>

                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _goBack()}
                                            style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]}>
                                            <Icon name={'close'}
                                                size={CONSTANTS.Width20}
                                                color={COLORS.BLACK} />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[Styles.marginLeft16, Styles.marginRight16, Styles.marginBottom24, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingVertical12]}>

                                            <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                                <Image source={{ uri: editData.icon }}
                                                    style={[Styles.heightWidth32]}
                                                    resizeMode="contain" />
                                            </View>

                                            <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsSemiBold, Styles.colorBlack,]}>
                                                    {editData.name}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>

                                    <View style={[Styles.paddingHorizontal16]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                            Monthly SIP amount
                                        </Text>
                                        <AmountTextInput id={'sip'}
                                            type={1}
                                            placeHolder={'0'}
                                            value={sip}
                                            error={sipError}
                                            editable={true}
                                            focusId={focusId}
                                            inputRef={sipRef}
                                            maxLength={8}
                                            keyboardType={'number-pad'}
                                            returnKeyType={'done'}
                                            onFocus={() => _onFocusAnimation('sip')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onSubmitEditing={() => sipRef.current.blur()}
                                            onChangeText={(value) => {
                                                setSip(value);
                                            }} />
                                    </View>

                                    <View style={[Styles.marginTop16]}>
                                        <SectionTitle title={'Select the SIP date'} />
                                    </View>
                                    {/* <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                        <SectionTitle title={'Purchase confirmation OTP'} />

                                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingBottom16, Styles.marginHorizontal16]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight19, Styles.colorLightBlack, Styles.padding16]}>
                                                An OTP has been sent to your registered mobile number.{' '}
                                            </Text>
                                            <OTPInput reference={otpRef}
                                                label={"Enter your OTP *"}
                                                error={otpError}
                                                onFocus={false}
                                                onChangeOTP={_handleUpdateOtp} />

                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.marginBottom8]}>
                                                {
                                                    (second > 0) ?
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack]}>
                                                            Time remaining {second} {(second > 1) ? 'seconds' : 'second'}
                                                        </Text>
                                                        :
                                                        <View />
                                                }
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    disabled={second > 0}
                                                    onPress={_handleResendOtp}>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.underLine, (second != 0) ? Styles.colorLiteLightGrey : Styles.colorBlue]}>
                                                        Re-send OTP
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>

                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.paddingHorizontal16, Styles.colorLiteLightGrey]}>
                                                *In accordance with regulatory, 2FA verification is required in order to create an order.
                                            </Text>
                                        </View>
                                    </View> */}

                                    < View style={[Styles.alignItemsCenter]}>
                                        <TouchableOpacity
                                            activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={_handleSipCalender}
                                            style={[Styles.row, Styles.paddingHorizontal16, Styles.paddingVertical4, Styles.backgroundColorPeriwinkle, Styles.borderRadius24, Styles.center]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                SIP date {sipDate}{suffixes} of every month
                                            </Text>
                                            <Icon name={'child-arrow'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.BLACK}
                                                style={[Styles.marginLeft8]} />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[Styles.marginTop32, Styles.marginBottom16, Styles.paddingHorizontal16]}>
                                        <PrimaryButton label={"Request OTP"}
                                            loading={apiLoading}
                                            isDisabled={false}
                                            onPress={_handleEditSip} />
                                    </View>
                                </View>
                            </ScrollView>
                    }
                </View >
            </KeyboardAvoidingView >

            {/* sip calender modal */}
            <SIPDatesModal show={sipCalendarVisible}
                datesAllowed={sipDatesAllowed}
                defaultDate={sipDate}
                isEdit={true}
                onClose={() => setSipCalendarVisible(false)}
                onSelectDate={_handleDatePicker} />

            {
                (showOtpModal) &&
                <VerifyOTPModal show={showOtpModal}
                    type={'Edit SIP'}
                    loadingStatus={apiLoading}
                    onClose={() => _handleCloseOtpModal(false)}
                    onPress={_handleInvestOtpModal}
                />
            }

        </SafeAreaView >

    )
}