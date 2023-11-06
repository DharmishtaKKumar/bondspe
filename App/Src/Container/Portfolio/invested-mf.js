/*
    File: invested-mf.js
    Description:  invested-mf screen for portfolio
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
import { PrimaryButton, SecondaryButton } from '../../Components/Button';
import { VerifyRedeemOTPModal, KYCStatusModal } from '../../Components/Modal';
import { Chip } from '../../Components/Chip';
import { CustomHeader, TabHeader } from '../../Components/Header';
import { FundCard } from '../../Components/Cards';
import { MfActiveSip } from '../../Components/Table';
import { Service } from '../../../Service';



export default function InvestedMf(props) {

    const navigation = useNavigation();

    const [type, setType] = useState(props.type);
    const [mfid, setMfid] = useState(props.route.params.mfId);
    const [data, setData] = useState({});
    const [summary, setSummary] = useState({});

    // console.log('data', data)
    // console.log('summary', summary);

    useEffect(() => {
        _dashboardFund();
    }, []);


    const _dashboardFund = async () => {
        let get = false;
        let api = 'dashboard/fund';
        let params = {
            mf_id: mfid
        };

        try {
            let response = await Service(get, api, params);
            console.log('dahboard response????', response)
            if (response.status_code == 200) {
                let { data } = response;
                setData(data);
                setSummary(data.summary);
            } else {

            }
        } catch (err) {
            console.log('err', err);
        }
    }


    const _handleMangeSip = () => {
        navigation.navigate('manageSip')
    }

    const _handleRedeem = () => {

    }

    const _handleInvest = () => {
        navigation.navigate('invested-goaldetail')
    }

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View>
                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                    {props.label}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize12, Styles.paddingTop2, Styles.lineHeight20, Styles.interMedium, (props.label == `Returns`) ? [Styles.colorGreen] : [Styles.colorBlack]]} >
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, (props.label == `Returns`) ? [Styles.colorGreen] : [Styles.colorBlack]]}>
                        {props.value} {' '}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, (props.label == `Returns`) ? [Styles.colorGreen] : [Styles.colorBlack], Styles.marginTop4]}>
                            {props.percentage}
                        </Text>
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <CustomHeader type={1}
                label={"Invested fund details"} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                style={[Styles.flexOne]}
                showsVerticalScrollIndicator={false}>

                <View style={[Styles.paddingHorizontal16]}>

                    {/* <FundCard data={DATA} /> */}
                    {/* <FundCard data={invested}
                    type={3}/> */}

                    <View style={[Styles.width328, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                            <Image source={{ uri: data.icon }}
                                style={[Styles.Width32, Styles.height34]}
                                resizeMode='contain' />


                            <View style={[Styles.width210, Styles.paddingLeft20]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width203]}>
                                    {/* Aditya Birla Sun Life Digital India Fund Direct Growth */} {data.name}
                                </Text>
                            </View>
                        </View>
                        <View style={[Styles.row, Styles.marginVertical8, (type == 3) ? [Styles.paddingLeft70] : [Styles.paddingLeft62]]}>
                            <Chip name={'Equity '}
                                disabled={true} />
                            <View style={[Styles.marginLeft8]}>
                                <Chip name={'Small cap'}
                                    disabled={true} />
                            </View>
                        </View>
                    </View>

                    <View style={[Styles.paddingTop16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Summary
                        </Text>
                    </View>

                    <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                        <View style={[Styles.row]}>
                            <View style={[Styles.flexOne]}>
                                <Details label={'Invested'}
                                    symbol={'₹'}
                                    value={summary.invested_amount} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <Details label={'Current'}
                                    symbol={'₹'}
                                    value={summary.current_amount} />
                            </View>
                        </View>
                        <View style={[Styles.row, Styles.paddingTop16]}>
                            <View style={[Styles.flexOne]}>
                                <Details label={'Returns'}
                                    symbol={'₹'}
                                    value={summary.returns_amount}
                                    percentage={summary.returns_percentage_text} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <Details label={'XIRR'}
                                    value={summary.xirr_text} />
                            </View>
                        </View>
                        <View style={[Styles.row, Styles.paddingTop16]}>
                            <View style={[Styles.flexOne]}>
                                <Details label={'Avg. NAV '}
                                    symbol={'₹'}
                                    value={'45.25'} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <Details label={'Units'}
                                    value={'65.23'} />
                            </View>
                        </View>
                        <View style={[Styles.row, Styles.paddingTop16]}>
                            <View style={[Styles.flexOne]}>
                                <Details label={'Cur. NAV (24 Jun 2023)'}
                                    symbol={'₹'}
                                    value={'53.02 +0.9%'} />
                            </View>
                        </View>

                    </View>

                    <View style={[Styles.paddingVertical16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Active SIP's
                        </Text>
                    </View>

                    <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                        <MfActiveSip />
                    </View>

                    <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginBottom16, Styles.paddingTop16]} />
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.row, Styles.spaceBetween]}
                        onPress={_handleMangeSip}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Manage SIP
                        </Text>
                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, Styles.transForm270, Styles.marginLeft16]} />
                    </TouchableOpacity>
                    <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginBottom16, Styles.paddingTop16]} />
                </View>
            </ScrollView>

            <View style={[Styles.row, Styles.paddingTop24, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                <View style={[Styles.flexOne, Styles.paddingRight8]}>
                    <SecondaryButton
                        label={'Redeem'}
                        isDisabled={false}
                        onPress={() => _handleRedeem()} />
                </View>

                <View style={[Styles.flexOne]}>
                    <PrimaryButton
                        label={"Invest more"}
                        isDisabled={false}
                        onPress={() => _handleInvest()} />
                </View>
            </View>
        </SafeAreaView >
    )
}