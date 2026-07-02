/*
    File: redeem.js
    Description:  redeem screen for all investments
    Author URL: https://evoqins.com
    Integration: @react-navigation/native, react-native-toast-message
    Version:V1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { useIsFocused } from '@react-navigation/native';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PrimaryButton } from '../../Components/Button';
import { VerifyOTPModal, OrderStatusModal } from '../../Components/Modal';
import { Chip } from '../../Components/Chip';
import { Service } from '../../../Service';
import { AmountTextInput } from '../../Components/FormElement';
import { ActivityIndicators, IFSHIndicator } from '../../Components/Activity-Indicator';
import { _formatToRupees } from '../../../Helper';

export default function Redeem(props) {

    // navigation variable
    const navigation = useNavigation();

    // useRef variables
    const redeemAmountRef = useRef();

    // useState variable
    const [unit, setUnit] = useState(0);
    const [focusId, setFocusId] = useState('');
    const [overviewLoading, setOverviewLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [redeemAll, setRedeemAll] = useState(false);
    const [redeemAllError, SetRedeemAllError] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showOrderModal, setShowOrderModal] = useState(false);
    const [orderStatus, setOrderStatus] = useState(false);
    const [data, setData] = useState('');
    const [goalId, setGoalId] = useState(props.route.params.goal_id); // investment_id 
    const [type, setType] = useState(props.route.params.type);
    const [redeemAmount, setRedeemAmount] = useState('');
    const [redeemAmountError, setRedeemAmountError] = useState('');
    const [failureMessage, setFailureMessage] = useState('');
    const [orderId, setOrderId] = useState('');

    // get initial data
    useState(() => {
        if (type == 'Goal' || type == 'Basket') {
            _getGoalRedeemOverview(goalId);
        } else if (type == 'Fund') {
            _getFundRedeemOverview(goalId);
        }
    }, [type]);

    // handle redeem all
    useEffect(() => {
        if (redeemAll == true) {
            setRedeemAmount(data.redeemable_amount);
        } else {
            setRedeemAmount(redeemAmount);
            setUnit(0);
        }
    }, [redeemAll]);

    // handle calculation of unit
    useEffect(() => {
        let per_unit = data.redeemable_amount / data.units;
        let calculate_apporox_unit = redeemAmount / per_unit;
        if (redeemAmount > 0) {
            if (redeemAmount > data.redeemable_amount) {
                Toast.show({ type: 'failure', text1: `Maximum amount you can redeem is ₹${_formatToRupees(data.redeemable_amount)}` });
                setUnit(0);
            } else {
                setUnit(calculate_apporox_unit.toFixed(4));
            }
        } else {
            setUnit(0);
        }
    }, [redeemAmount]);

    // clear unit error
    useEffect(() => {
        if (redeemAmount < data.redeemable_amount) {
            setRedeemAmountError('');
        }
    }, [redeemAmount]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // handle redeem 
    function _handleRedeemAll() {
        setRedeemAll(!redeemAll);
        if (redeemAll == true) {
            setRedeemAmount('');
        }
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    // handle request otp
    function _handleRequestOtp() {
        const is_valid = validateFields();
        // when not redeeming all, the amount must be valid first
        if (redeemAll == false && !is_valid) {
            return;
        }
        if (type == 'Goal' || type == 'Basket') {
            // goal/basket: OTP is requested by goal/confirm-redeem (v3) before opening the modal
            setApiLoading(true);
            _requestGoalRedeemOtp();
        } else {
            // MF: OTP is requested by the modal via consent/generate-2fa (v1)
            setShowModal(true);
        }
    }

    // handle close button
    function _handelClose() {
        // navigation.navigate('portfolio');
        navigation.goBack();
    }

    // handle validation
    const validateFields = () => {
        if (Number(redeemAmount) === 0) {
            setRedeemAmountError('Please specify the amount you wish to redeem');
            return false;
        }
        if (Number(redeemAmount < data.min_withdrawal_amount)) {
            setRedeemAmountError(`Minimum withdrawal amount is ₹${_formatToRupees(data.min_withdrawal_amount)}`);
            return false;
        }
        if (Number(redeemAmount) > data.redeemable_amount) {
            setRedeemAmountError(`Maximum amount you can redeem is ₹${_formatToRupees(data.redeemable_amount)}`);
            return false;
        }
        return true;
    }

    // handle modal
    function _handleModal(status) {
        if (status == false) {
            setShowOrderModal(true);
        }
        setShowModal(false);
    }

    // handel success modal
    function _handelOrderModal(status_type) {
        setShowOrderModal(false);
        if (status_type == 1) {
            navigation.popToTop();
            navigation.navigate('orderDetail', {
                data: { 'order_id': orderId }
            });
        } else if (status_type == 3) {
            setShowOrderModal(false);
        } else if (status_type == 2) {
            navigation.navigate('home');
        }
    }

    //  handel redeem otp modal
    function _handleRedeemOtpModal(otp) {
        setApiLoading(true); // call redeem API for respective investments

        if (type == 'Goal' || type == 'Basket') {
            _handleGoalRedeem(otp);
        } else {
            _handleFundRedeem(otp);
        }
    }

    // API - goal/basket redeem: request OTP (goal/confirm-redeem, v3), then open the OTP modal
    async function _requestGoalRedeemOtp() {
        let is_get = false;
        let api = 'goal/confirm-redeem';
        let params = {
            goal_id: goalId,
            amount: (redeemAll == true) ? null : redeemAmount,
            redeem_all: redeemAll,
        };
        try {
            let response = await Service(is_get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setShowModal(true);   // OTP sent by goal/confirm-redeem; modal won't re-request
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            setApiLoading(false);
        }
    }

    // API - get goal and basket redeem overview 
    async function _getGoalRedeemOverview(goal_id) {
        let is_get = false;
        let api = 'goal/redeem-overview';
        let params = {
            goal_id: goal_id
        };

        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setData(response.data);
                setOverviewLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            // Toast.show({ type: 'failure', text1: error });
        }
    }

    // API - get fund redeem overview
    async function _getFundRedeemOverview(id) {
        let is_get = false;
        let api = 'mf/redeem-overview';
        let params = {
            mf_id: id
        }
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setData(response.data);
                console.log('funddate', response.data);
                setOverviewLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // Toast.show({ type: 'failure', text1: error });
        }
    }

    // API - handle goal and basket redeem
    async function _handleGoalRedeem(otp) {
        let is_get = false;
        let api = 'goal/redeem-ondc';   // ONDC v3 - validate OTP + place redemption
        let params = {
            goal_id: goalId,
            amount: (redeemAll == true) ? null : redeemAmount,
            redeem_all: redeemAll,
            otp: otp
        }
        try {
            let response = await Service(is_get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setOrderId(response.data.order_id);
                setOrderStatus(true); // Order success
            } else {
                setFailureMessage(response.message); // Failure message 
                setOrderStatus(false); // Order failed
            }
            setShowModal(false);
            
            setTimeout(() => {
                setApiLoading(false);
                setShowOrderModal(true); // open order status modal
            }, 500);
        } catch (error) {
            setFailureMessage(error);
            setShowModal(false);
            setShowOrderModal(true);
            setOrderStatus(false);
        }
    }

    // API - handle fund redeem
    async function _handleFundRedeem(otp) {
        let is_get = false;
        let api = 'mf/redeem-ondc';   // ONDC v3 - validate OTP + place redemption
        let params = {
            mf_id: goalId,
            amount: (redeemAll == true) ? null : redeemAmount,
            redeem_all: redeemAll,
            otp: otp
        }
        try {
            let response = await Service(is_get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response));
            
            if (response.status_code == 200) {
                setOrderId(response.data.order_id);
                setOrderStatus(true); // Order success
            } else {
                setFailureMessage(response.message); // Failure message 
                setOrderStatus(false); // Order failed
            }
            setShowModal(false);

            setTimeout(() => {
                setShowOrderModal(true); // open order status modal
                setApiLoading(false);
            }, 500);
        } catch (error) {
            // setFailureMessage(error);
            setShowModal(false);
            setShowOrderModal(true);
            setOrderStatus(false);
        }
    }

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={[Styles.column, Styles.Width140]}>
                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.interSemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack]}>
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.interSemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack]}>
                        {props.value}
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.LAVENDER_MIST} />


            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne]}>

                {
                    overviewLoading ?
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            <IFSHIndicator />
                        </View>
                        :
                        <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                            <View style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingTop16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.maxHeightFull95]}>

                                {/* title and close button */}
                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingBottom16]}>
                                    <Text style={[Styles.fontSize18, Styles.poppinsSemiBold, Styles.lineHeight32, Styles.colorBlack]}>
                                        Redeem
                                    </Text>
                                    <View style={[Styles.heightWidth32, Styles.borderRadius32, Styles.backgroundColorTealishBlue, Styles.center]}>
                                        <Icon name={'close'}
                                            onPress={() => _handelClose()}
                                            size={CONSTANTS.Width20}
                                            color={COLORS.BLACK} />
                                    </View>
                                </View>
                                <ScrollView bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    contentContainerStyle={Styles.flexGrowOne}
                                    showsVerticalScrollIndicator={false}>


                                    <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>

                                        <View style={[Styles.row, (type == 'Goal' || type == 'Basket') && Styles.alignItemsCenter]}>
                                            {/* image */}

                                            <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                                <Image source={{ uri: data.icon }}
                                                    style={[Styles.heightWidth32]}
                                                    resizeMode='contain' />
                                            </View>

                                            {/* title */}
                                            <View style={[Styles.marginHorizontal8, { flex: 1 }]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                                    {data.name}
                                                </Text>

                                                {
                                                    (type == "Fund") &&
                                                    <View style={[Styles.row, Styles.paddingTop8, Styles.paddingBottom14]}>

                                                        {
                                                            (data.option_name != null) &&
                                                            <View style={[Styles.marginRight8]}>
                                                                <Chip
                                                                    name={data.option_name}
                                                                    disabled={true} />
                                                            </View>
                                                        }

                                                        {
                                                            (data.asset_category != null) &&
                                                            <View>
                                                                <Chip
                                                                    name={data.asset_category}
                                                                    disabled={true} />
                                                            </View>
                                                        }

                                                    </View>
                                                }

                                            </View>
                                        </View>

                                        {/* unit and approx. value  */}
                                        <View style={[Styles.row, Styles.spaceBetween, (type == 'Goal' || type == 'Basket') ? Styles.paddingTop16 : Styles.paddingTop8]}>
                                            <Details title={'Units'}
                                                value={data.units} />
                                            <View style={[Styles.paddingLeft52]}>
                                                <Details title={'Approx.value'}
                                                    symbol={`₹`}
                                                    value={(data.redeemable_amount)} />
                                            </View>
                                        </View>
                                        <View style={[Styles.paddingTop16]}>
                                            <Details title={'Redemption time'}
                                                value={'T+3 working days'} />
                                        </View>
                                    </View>

                                    {/* units to redeem input */}
                                    <View style={[Styles.marginTop16]}>
                                        {
                                            (redeemAll == false) ?
                                                <AmountTextInput id={'redeemAmount'}
                                                    label={'Amount to redeem'}
                                                    placeHolder={'1,000'}
                                                    type={1}
                                                    autoCapitalize='none'
                                                    focusId={focusId}
                                                    editable={true}
                                                    inputRef={redeemAmountRef}
                                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                                    returnKeyType={'done'}
                                                    keyboardType={'number-pad'}
                                                    secureTextEntry={false}
                                                    autoCompleteType={'off'}
                                                    selectionColor={COLORS.GREY}
                                                    error={redeemAmountError}
                                                    maxLength={8}
                                                    approxInput={true}
                                                    approxValue={unit}
                                                    onFocus={() => _onFocusAnimation('redeemAmount')}
                                                    onEndEditing={() => _onBlurAnimation()}
                                                    onChangeText={(value) => {
                                                        setRedeemAmount(value);
                                                    }} />
                                                :
                                                <View style={[Styles.paddingBottom24]}>
                                                    <View style={[Styles.marginBottom8]}>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                            Amount to redeem
                                                        </Text>
                                                    </View>
                                                    <View style={[Styles.flexOne, Styles.height48, Styles.spaceBetween, Styles.row, Styles.alignItemsCenter, Styles.borderWidth1, Styles.borderRadius12, Styles.paddingHorizontal16, Styles.borderColorBlue]}>
                                                        {/* <View style={[Styles.row, Styles.spaceBetween, Styles.flexOne]}> */}
                                                        <Text style={[Styles.interMedium, Styles.alignSelfCenter, Styles.fontSize18, Styles.lineHeight20, Styles.colorBlack, Styles.marginRight8]}>
                                                            ₹ {(redeemAmount)}
                                                        </Text>

                                                        <Text style={[Styles.poppinsRegular, Styles.alignSelfCenter, Styles.fontSize10, Styles.lineHeight22, Styles.colorLiteLightGrey]}>
                                                            Approx. unit :{' '}
                                                            <Text style={[Styles.poppinsRegular, Styles.alignSelfCenter, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack]}>
                                                                {data.units}
                                                            </Text>
                                                        </Text>
                                                        {/* </View> */}
                                                    </View>
                                                </View>
                                        }

                                    </View>

                                    {/* redeem all units radio button */}
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottomf24, Styles.marginBottom4]}>
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={_handleRedeemAll}
                                            disabled={(data.redeemable_amount <= 0) && true}>
                                            <Icon name={(redeemAll) ? 'box-check' : 'box-uncheck'}
                                                size={CONSTANTS.Width24}
                                                color={(redeemAll) ? COLORS.BLUE : (redeemAllError) ? COLORS.RED : COLORS.LIVER}
                                                style={[Styles.width24]} />
                                        </TouchableOpacity>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack, Styles.marginLeft8]}>
                                            Redeem all
                                        </Text>
                                    </View>


                                    <View style={[Styles.marginBottom24]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, (redeemAll == false) ? Styles.colorBlack : Styles.colorGrey, Styles.paddingLeft2]}>
                                            {/* Min. withdrawal amount: {_formatToRupees(data.min_withdrawal_amount)} */}
                                            Min. withdrawal amount is{' '}
                                            <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight22, (redeemAll == false) ? Styles.colorBlack : Styles.colorGrey]}>
                                                ₹
                                            </Text> {_formatToRupees(data.min_withdrawal_amount)}
                                        </Text>
                                    </View>


                                    <View style={[Styles.row, Styles.backgroundColorLightOrange, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingVertical8, Styles.marginBottom38]}>
                                        <Icon name={'info-circle'}
                                            size={CONSTANTS.Width20}
                                            color={COLORS.GOLDEN_ORANGE}
                                            style={[Styles.marginRight8]} />
                                        <Text style={[Styles.width272, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange]}>
                                            As we don't support immediate withdrawal, your request will be sent to your concerned financial advisor. Once the admin confirms, the order will be triggered.
                                            OTP is required for withdrawal.
                                        </Text>
                                    </View>


                                </ScrollView>

                                <View style={[Styles.paddingTop8, Styles.paddingBottom16]}>
                                    <PrimaryButton type={1}
                                        label={"Request OTP"}
                                        loading={apiLoading}
                                        isDisabled={(data.redeemable_amount <= 0) && true}
                                        onPress={_handleRequestOtp} />
                                </View>

                            </View>
                        </View>


                }
            </KeyboardAvoidingView>

            {/* verify redeem otp modal */}
            {
                (showModal) &&
                <VerifyOTPModal show={showModal}
                    type={type == 'Fund' ? 'MF' : type}   // type of investment
                    skipOtpRequest={type == 'Goal' || type == 'Basket'}   // OTP already sent by goal/confirm-redeem
                    onResend={(type == 'Goal' || type == 'Basket') ? _requestGoalRedeemOtp : undefined}
                    loadingStatus={apiLoading}
                    onClose={_handleModal}
                    onPress={_handleRedeemOtpModal} />
            }

            {/* payment status modal */}
            {
                (showOrderModal) &&
                <OrderStatusModal type={(orderStatus == true) ? 4 : 5}
                    show={showOrderModal}
                    message={(orderStatus == false) && failureMessage}
                    onClose={_handelOrderModal} />
            }
        </SafeAreaView >
    )
}