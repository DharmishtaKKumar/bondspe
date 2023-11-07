/*
    File: fund-redeem.js
    Description:  fund-redeem screen for portfolio
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/


import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, ScrollView, KeyboardAvoidingView, Fragment } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomTextInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { VerifyRedeemOTPModal, KYCStatusModal } from '../../Components/Modal';
import { Chip } from '../../Components/Chip';
import { Service } from '../../../Service';
import { _get2FAOtp } from '../../../Helper';
import { ToastView } from "../../Components/Toast";
import { AmountTextInput } from '../../Components/FormElement';

export default function FundRedeem(props) {

    // navigation variable
    const navigation = useNavigation();

    // useRef variables
    const unitRef = useRef();
    const redeemAmountRef = useRef();

    // useState variable
    const [unit, setUnit] = useState(0);
    const [focusId, setFocusId] = useState('');
    const [unitError, setUnitError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [redeemAll, setRedeemAll] = useState(false);
    const [redeemAllError, SetRedeemAllError] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showKycModal, setShowKycModal] = useState(false);
    const [showKycStatus, setShowKycStatus] = useState(1);
    const [data, setData] = useState('');
    const [goalId, setGoalId] = useState(props.route.params.goal_id);
    const [type, setType] = useState(props.route.params.type);
    const [redeemAmount, setRedeemAmount] = useState('');
    const [redeemAmountError, setRedeemAmountError] = useState('');

    // get initial data
    useState(() => {
        console.log('')
        _getGoalRedeemOverview(props.route.params.goal_id);
    }, []);

    // handle redeem all
    useEffect(() => {
        if (redeemAll == true) {
            setRedeemAmount(data.redeemable_amount);
        } else {
            setRedeemAmount('');
            setUnit(0);
        }
    }, [redeemAll]);


    useEffect(() => {
        let per_unit = data.redeemable_amount / 100;
        let calculate_apporox_unit = redeemAmount / per_unit;
        if (redeemAmount > 0) {
            if (redeemAmount > data.redeemable_amount) {
                setRedeemAmountError('Redeem amount should not be greater than approx. amount');
            } else {
                setUnit(calculate_apporox_unit.toFixed(2));
                console.log('calculate_apporox_unit ::=>', calculate_apporox_unit);
            }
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
    }

    // handle request otp
    function _handleRequestOtp() {
        const is_valid = validateFields();
        if (is_valid) {
            _requestOtp();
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
            setRedeemAmountError('redeem amount is required');
            return false;
        }
        return true;
    }

    // handle modal
    function _handleModal(status) {
        if (status == false) {
            setShowKycModal(true);
        }
        setShowModal(false);
    }

    // handel success modal
    function _handleKycModal() {
        setShowKycModal(false);
        // navigation.navigate('home');
    }

    //  handel redeem otp modal
    function _handleRedeemOtpModal({ status, otp }) {
        console.log('_handleRedeemOtpModal ::=>', status, otp);
        if (status == false) {
            console.log('status  ::=>', status);
            _requestOtp();
        } else {
            _handleGoalRedeem(otp);
            console.log('status  ::=>', status, otp);
        }
    }

    // API - send otp 
    async function _getGoalRedeemOverview(id) {
        let is_get = false;
        let api = 'goal/redeem-overview';
        let params = {
            goal_id: id
        }
        try {
            let response = await Service(is_get, api, params);
            console.log('redeem response ::=>', response);
            if (response.status_code == 200) {
                setData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });
        }
    }



    // API - get otp
    async function _requestOtp() {
        console.log('send otp');
        try {
            let response = await _get2FAOtp(type);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'OTP send successfully on your device' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setTimeout(() => {
                setApiLoading(false);
            }, 500);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    // API - get goal redeem overview
    async function _getGoalRedeemOverview(id) {
        let is_get = false;
        let api = 'goal/redeem-overview';
        let params = {
            goal_id: id
        }
        try {
            let response = await Service(is_get, api, params);
            console.log('redeem response ::=>', response);
            if (response.status_code == 200) {
                setData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });
        }
    }

    // API - handle goal redeem

    async function _handleGoalRedeem(otp) {
        let is_get = false;
        let api = 'goal/redeem';
        let params = {
            goal_id: goalId,
            amount: (redeemAll == true) ? null : redeemAmount,
            redeem_all: redeemAll
        }
        try {
            let response = await Service(is_get, api, params);
            console.log('redeem response ::=>', response);
            if (response.status_code == 200) {
                setApiLoading(false);
                setShowModal(false);
                setShowKycModal(true);
                setShowKycStatus(1);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            setShowModal(false);
            Toast.show({ type: 'failure', text1: error });
            setShowKycModal(true);
            setShowKycStatus(2);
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
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>


                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                        <View style={[Styles.backgroundColorWhite, Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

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

                            <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>

                                <View style={[Styles.row, (type == 'Goal') && Styles.alignItemsCenter]}>
                                    {/* image */}
                                    <Image source={require('../../../Assets/images/birla.png')}
                                        style={[Styles.heightWidth44]}
                                        resizeMode='contain' />

                                    {/* title */}
                                    <View style={[Styles.width210, Styles.paddingLeft8]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width203]}>
                                            {data.name}
                                        </Text>

                                        {
                                            (type != "Goal") &&
                                            <View style={[Styles.row, Styles.paddingTop8, Styles.paddingBottom14]}>
                                                <Chip
                                                    name={'Equity'}
                                                    disabled={true} />
                                                <View style={[Styles.marginLeft8]}>
                                                    <Chip
                                                        name={'Small cap'}
                                                        disabled={true} />
                                                </View>
                                            </View>
                                        }

                                    </View>
                                </View>

                                {/* unit and approx. value  */}
                                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop8]}>
                                    <Details
                                        title={'Units'}
                                        value={45.23} />
                                    <View style={[Styles.paddingLeft52]}>
                                        <Details
                                            title={'Approx.value'}
                                            symbol={`₹`}
                                            value={data.redeemable_amount} />
                                    </View>

                                </View>
                                <View style={[Styles.paddingTop16]}>
                                    <Details
                                        title={'Redemption time'}
                                        value={'T+3 working days'} />
                                </View>
                            </View>

                            {/* units to redeem input */}
                            <View style={[Styles.marginTop16]}>

                                {/* 
                                <CustomTextInput id={'unit'}
                                    label={'Units to redeem'}
                                    placeholder={'43'}
                                    value={unit}
                                    autoCapitalize='number-pad'
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={unitRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    returnKeyType={'next'}
                                    keyboardType={'number-pad'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    selectionColor={COLORS.GREY}
                                    approxInput={true}
                                    approxValue={200}
                                    error={unitError}
                                    maxLength={null}
                                    onFocus={() => _onFocusAnimation('unitRef')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onChangeText={value => {
                                        setUnit(value);
                                    }} /> */}
                                <AmountTextInput id={'redeemAmount'}
                                    label={'Redeem'}
                                    placeHolder={'1,000'}
                                    type={1}
                                    value={redeemAmount}
                                    autoCapitalize='none'
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={redeemAmountRef}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    returnKeyType={'next'}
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
                            </View>

                            {/* redeem all units radio button */}
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom24]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleRedeemAll}>
                                    <Icon name={(redeemAll) ? 'box-check' : 'box-uncheck'}
                                        size={CONSTANTS.Width24}
                                        color={(redeemAll) ? COLORS.BLUE : (redeemAllError) ? COLORS.RED : COLORS.LIVER}
                                        style={[Styles.width24]} />
                                </TouchableOpacity>

                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack, Styles.marginLeft8]}>
                                    Redeem all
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

                            <View>
                                <PrimaryButton type={1}
                                    label={"Request OTP"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={_handleRequestOtp} />
                            </View>

                            {
                                (showKycModal) &&
                                <KYCStatusModal show={showKycModal}
                                    status={showKycStatus} // 1- Success, 2- Failure
                                    kycStatus={false}
                                    title={'Redeem request successful'}
                                    description={`Lorem Ipsum has been the industry's standard dummy text ever since.`}
                                    onSelect={_handleKycModal} />
                            }

                            {/* verify redeem otp modal */}
                            {
                                (showModal) &&
                                <VerifyRedeemOTPModal
                                    show={showModal}
                                    onClose={_handleModal}
                                    onPress={_handleRedeemOtpModal} />

                            }


                        </View>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>

            {/* toast view */}
            <ToastView />

        </SafeAreaView >
    )
}