/*
    File: start-investment.js
    Description: auth flow initial investment and mandate creation screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image, Keyboard } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { AmountChip, Chip } from '../../Components/Chip';
import { AmountTextInput, OTPInput, RadioGroup } from '../../Components/FormElement';
import { InfoModal, SIPDatesModal } from '../../Components/Modal';
import { PrimaryButton } from '../../Components/Button';
import { _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';

const YES_NO = [
    {
        id: 1,
        display_name: 'Yes'
    },
    {
        id: 2,
        display_name: 'No'
    },
];

const INFORMATION = [
    "For first SIP order, a mandate will be created automate monthly recurring transactions.",
    "The mandate is for Rs. 1 lakhs, which will be used for future rebalancing and other SIP.",
    "We won't deduct any extra money other than the SIP order amount using the mandate.",
    "Once the mandate has been created, you can proceed with the first installment.",
];

export default function StartInvestment({ route }) {

    // navigation variables
    const navigation = useNavigation();

    // reference variables
    const SIPAmountRef = useRef();
    const otpRef = useRef();

    // useState variables
    const [focusId, setFocusId] = useState('');
    const [SIPAmount, setSIPAmount] = useState('');
    const [SIPAmountError, setSIPAmountError] = useState('');
    const [sipCalendarVisible, setSipCalendarVisible] = useState(false);
    const [sipDatesAllowed, setSipDatesAllowed] = useState([]);
    const [sipDate, setSipDate] = useState(1);
    const [suffixes, setSuffixes] = useState('');
    const [firstInstallment, setFirstInstallment] = useState(1);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false);
    const [showpaymentSuccessModal, setShowpaymentSuccessModal] = useState(false);

    useEffect(() => {
        _logAppsFlyerEvent(AF_EVENTS.INVESTMENT_SETUP_VIEWED);
        let today = new Date();
        let tomorrow = today.getDate() + 1;
        setSipDate(tomorrow);
        let arr = Array.from({ length: 28, }, (_, i) => i + 1);
        setSipDatesAllowed(arr);
    }, []);

    useEffect(() => {
        setSIPAmountError('');
    }, [SIPAmount]);

    // set suffixes date
    useEffect(() => {
        _setSuffixesDate();
    }, [sipDate]);

    useEffect(() => {
        setOtpError('');
        if (otp.length > 3) {
            Keyboard.dismiss();
        }
    }, [otp])

    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        setOtp(data);
        setInvalidOtp(false);
    }

    const _resendOTP = () => {
        //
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

    // handling sip date picker
    function _handleDatePicker(date) {
        setSipDate(date.toString());
        setSipCalendarVisible(false);
    }

    // handling primary button
    const _handlePrimaryButton = () => {
        _logAppsFlyerEvent(AF_EVENTS.CREATE_MANDATE_CLICKED);
        if (route.params.from == 'NOMINEE') {
            navigation.navigate('selectBankAuth');
        } else {
            setShowpaymentSuccessModal(true);
        }
    }

    const _viewHome = () => {
        setShowpaymentSuccessModal(false);
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    showsVerticalScrollIndicator={false}>

                    <View style={[Styles.padding16, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorOrngoonGreen]}>
                            Start Investment
                        </Text>
                    </View>

                    <View style={[Styles.paddingHorizontal16]}>
                        <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginTop6, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                            <Image source={require('../../../Assets/images/birla.png')}
                                resizeMode={'contain'}
                                style={[Styles.heightWidth48]} />

                            <View style={[Styles.marginLeft16, Styles.flexOne]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.flexOne]}>
                                    Aditya Birla Sun Life Digital India Fund Direct Growth
                                </Text>

                                <View style={[Styles.marginTop8, Styles.rowCenter]}>
                                    {
                                        ['Equity', 'Small cap'].map((item, index) => {
                                            return (
                                                <Chip index={index}
                                                    name={item}
                                                    disabled={true}
                                                    viewStyle={[Styles.marginRight8]} />
                                            )
                                        })
                                    }
                                </View>
                            </View>
                        </View>

                        <View style={[Styles.paddingVertical16, Styles.marginTop16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>

                            <View style={[Styles.paddingHorizontal16]}>
                                <AmountTextInput id={'sip_amount'}
                                    type={1}
                                    label={'SIP amount'}
                                    placeHolder={'0'}
                                    value={SIPAmount}
                                    focusId={focusId}
                                    error={SIPAmountError}
                                    inputRef={SIPAmountRef}
                                    keyboardType={'number-pad'}
                                    maxLength={8}
                                    returnKeyType={'done'}
                                    onFocus={() => setFocusId('sip_amount')}
                                    onEndEditing={() => setFocusId('')}
                                    onChangeText={(value) => {
                                        setSIPAmount(value);
                                    }} />
                            </View>
                            {/* amount chip */}
                            <AmountChip chipsViewStyle={[Styles.borderColorBlue]}
                                chipsTextStyle={[Styles.colorBlue]}
                                onSelectAmount={(amount) => setSIPAmount(amount)} />

                            <View style={[Styles.alignItemsCenter]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => setSipCalendarVisible(true)}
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

                            <RadioGroup data={YES_NO}
                                type={1}
                                wrapperStyle={[Styles.marginTop16]}
                                label={"Would you like to proceed with the first instalment at this time?"}
                                addMargin={true}
                                selectedItem={firstInstallment}
                                onSelectItem={(id, type) => setFirstInstallment(id)} />
                        </View>

                        {
                            (route.params?.mandate_status == true) ? (
                                <View>
                                    <View style={[Styles.marginVertical16]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorOrngoonGreen]}>
                                            Purchase Confirmation OTP
                                        </Text>
                                    </View>

                                    <View style={[Styles.paddingVertical16, Styles.marginBottom16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                        <View style={[Styles.marginBottom12, Styles.paddingHorizontal16]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLightBlack]}>
                                                An OTP has been sent to your registered mobile number. <Text style={[Styles.poppinsMedium, Styles.colorBlue]}>+91 7558 667 667</Text>
                                            </Text>
                                        </View>

                                        <OTPInput reference={otpRef}
                                            label={"Enter OTP *"}
                                            error={otpError}
                                            maxLength={4}
                                            pinInvalid={invalidOtp}
                                            onChangeOTP={_handleUpdateOtp} />

                                        <View style={[Styles.paddingHorizontal16]}>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => _resendOTP()}
                                                style={[Styles.marginBottom12]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlue]}>
                                                    Resend OTP{'  '}<Text style={[Styles.poppinsMedium, Styles.colorBlack]}>In 30 Seconds</Text>
                                                </Text>
                                            </TouchableOpacity>

                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                                                *In accordance with regulatory, 2FA verification is required in order to create an order.
                                            </Text>
                                        </View>
                                    </View>

                                    {
                                        (route.params.from == 'BANK' && route.params.mandate_status == true) && (
                                            <View style={[Styles.rowCenter, Styles.padding8, Styles.borderRadius16, Styles.backgroundColorYellowWishGreen, Styles.marginBottom57]}>
                                                <Icon name={'verify'}
                                                    size={CONSTANTS.Width16}
                                                    color={COLORS.DARK_MINT_GREEN}
                                                    style={[Styles.marginRight8]} />

                                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkMintGreen]}>
                                                    Your mandate has been successfully created. Now, you can proceed with the first instalment
                                                </Text>
                                            </View>
                                        )
                                    }
                                </View>
                            ) : (
                                <View style={[Styles.marginTop16, Styles.marginBottom57, Styles.padding16, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                                    <View style={[Styles.rowCenter, Styles.marginBottom12]}>
                                        <Icon name={'info-circle'}
                                            size={CONSTANTS.Width16}
                                            color={COLORS.GOLDEN_ORANGE}
                                            style={[Styles.marginRight8]} />

                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight16, Styles.colorGoldenOrange]}>
                                            Information
                                        </Text>
                                    </View>

                                    {
                                        INFORMATION.map((item, index) => {
                                            return (
                                                <View key={index}
                                                    style={[index != INFORMATION.length - 1 && [Styles.marginBottom10]]}>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLightBlack]}>
                                                        {`${index + 1}. `}{item}
                                                    </Text>
                                                </View>
                                            )
                                        })
                                    }
                                </View>
                            )
                        }
                    </View>
                </ScrollView>

                <View style={[Styles.padding16]}>
                    <PrimaryButton label={route.params.from == 'NOMINEE' ? "Select your bank" : 'Invest Now'}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _handlePrimaryButton()} />
                </View>

                {/* sip calender modal */}
                {
                    (sipCalendarVisible) &&
                    <SIPDatesModal show={sipCalendarVisible}
                        datesAllowed={sipDatesAllowed}
                        defaultDate={sipDate}
                        isEdit={false}
                        onClose={() => setSipCalendarVisible(false)}
                        onSelectDate={_handleDatePicker} />
                }

                {
                    (showpaymentSuccessModal) && (
                        <InfoModal show={showpaymentSuccessModal}
                            image={require('../../../Assets/images/success.png')}
                            title={'Payment successful'}
                            titleStyle={[Styles.colorDarkGreen]}
                            description={'Your order is in the process; it will reflect in your account in T+3 days.'}
                            primaryBtnTxt={'View Home'}
                            onPrimarySubmit={_viewHome} />
                    )
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}