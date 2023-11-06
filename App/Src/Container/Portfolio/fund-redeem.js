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

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomTextInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { VerifyRedeemOTPModal, KYCStatusModal } from '../../Components/Modal';
import { Chip } from '../../Components/Chip';

export default function FundRedeem() {

    // navigation variable
    const navigation = useNavigation();

    // useRef variables
    const unitRef = useRef();

    // useState variable
    const [unit, setUnit] = useState('');
    const [focusId, setFocusId] = useState('');
    const [unitError, setUnitError] = useState('');
    const [apiLoading, setApiLoading] = useState(false);
    const [redeemAll, setRedeemAll] = useState(false);
    const [redeemAllError, SetRedeemAllError] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showKYCStatus, setShowKYCStatus] = useState(false);

    // handle redeem all
    useEffect(() => {
        if (redeemAll == true) {
            setUnit('100');
        } else {
            setUnit('');
        }
    }, [redeemAll]);

    // clear unit error
    useEffect(() => {
        setUnitError('');
    }, [unit]);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // handle redeem 
    function _handleRedeem() {
        setRedeemAll(!redeemAll);
    }

    // handle request otp
    function _handleRequestOtp() {
        const is_valid = validateFields();
        console.log('is_valid status   ::=>', is_valid);
        if (is_valid) {
            console.log('show modal :;=>')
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
        if (unit.length == 0) {
            setUnitError('unit is required');
            return false;
        }
        return true;
    }

    // handle modal
    function _handleModal(status) {
        if (status == false) {
            setShowKYCStatus(true);
        }
        setShowModal(false);
    }
    console.log('status ::=>', showKYCStatus);

    // handel success modal
    function _handleKycModal() {
        setShowKYCStatus(false);
        // navigation.navigate('home');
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

                                <View style={[Styles.row]}>
                                    {/* image */}
                                    <Image source={require('../../../Assets/images/birla.png')}
                                        style={[Styles.heightWidth44]}
                                        resizeMode='contain' />

                                    {/* title */}
                                    <View style={[Styles.width210, Styles.paddingLeft8]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width203]}>
                                            Aditya Birla Sun Life Digital India Fund Direct Growth
                                        </Text>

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
                                            value={`16,000`} />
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
                                    }} />
                            </View>

                            {/* redeem all units radio button */}
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom24]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleRedeem}>
                                    <Icon name={(redeemAll) ? 'box-check' : 'box-uncheck'}
                                        size={CONSTANTS.Width24}
                                        color={(redeemAll) ? COLORS.BLUE : (redeemAllError) ? COLORS.RED : COLORS.LIVER}
                                        style={[Styles.width24]} />
                                </TouchableOpacity>

                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack, Styles.marginLeft8]}>
                                    Redeem all units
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


                            <KYCStatusModal show={showKYCStatus}
                                status={1} // 1- Success, 2- Failure
                                kycStatus={false}
                                title={'Redeem request successful'}
                                description={`Lorem Ipsum has been the industry's standard dummy text ever since.`}
                                onSelect={_handleKycModal} />

                            {/* verify redeem otp modal */}
                            <VerifyRedeemOTPModal
                                show={showModal}
                                onClose={_handleModal} />



                        </View>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}