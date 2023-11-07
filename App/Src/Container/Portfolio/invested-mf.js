/*
    File: invested-mf.js
    Description:  invested-mf screen for portfolio
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/


import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, ScrollView, KeyboardAvoidingView, Fragment, ActivityIndicator } from 'react-native';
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
import { _formatToRupees } from '../../../Helper';
import fund from '../../Components/Cards/fund';


export default function InvestedMf(props) {

    const navigation = useNavigation();

    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    // const [type, setType] = useState(props.type);
    const [fundSummary, setFundSummary] = useState(props.route.params.investedCard);
    const [mfid, setMfid] = useState((props.route.params.investedCard?.mf_id != undefined) ? props.route.params.investedCard.mf_id : null);
    const [investmentType, setInvestmentType] = useState(props.route.params.type);

    useEffect(() => {
        setFundSummary(props.investedCard);
        console.log('investedCard', props.investedCard)
    }, [])

    useEffect(() => {
        setPageLoadingStatus(true);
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
            console.log('dahboard response????', { params }, JSON.stringify(response))

            if (response.status_code == 200) {
                setFundSummary(response.data);
            } else {

            }
            setPageLoadingStatus(false);
        } catch (err) {
            console.log('err', err);
            setPageLoadingStatus(false);
        }
    }


    const _handleMangeSip = () => {
        navigation.navigate('manageSip');
    }

    const _handleRedeem = () => {

    }

    const _handleInvest = () => {
        // navigation.navigate('invested-goaldetail')
        navigation.navigate('investmentSummary', { mf_id: mfid, type: 'MF', is_invest_more: true });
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
                        <Text style={[Styles.fontSize12, Styles.paddingTop2, Styles.lineHeight20, Styles.interMedium, Styles.colorBlack]} >
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, Styles.colorBlack]}>
                        {props.symbol == '₹' ? _formatToRupees(props.value) : props.value}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                            {props.year}
                        </Text>
                    </Text>
                </View>
            </View>
        )
    };

    const ProcessingAmountCard = (props) => {
        let processing_data = props.data;
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}
                onPress={() => _handleOrder()}>
                <View style={[Styles.row, Styles.spaceBetween]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.center, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.backgroundColorOrangeYellowLight]}>
                        <Icon name={'clock'}
                            size={CONSTANTS.Width16}
                            color={COLORS.ORANGE_YELLOW}
                            style={[Styles.paddingRight8]} />
                        <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorOrangeYellow]}>
                            Processing amount
                        </Text>
                    </View>
                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width28}
                        color={COLORS.BLACK}
                        style={[Styles.transForm270]} />

                </View>
                <View style={[Styles.paddingTop8, Styles.paddingLeft2]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight22, Styles.interMedium, Styles.colorBlue]}>
                        {processing_data.total_text}
                        <Text style={[Styles.fontSize10, Styles.lineHeight21, Styles.ItalicRegular, Styles.colorLiteLightGrey]}>
                            {' '}(Will get invested in T+3 days)
                        </Text>
                    </Text>

                </View>
            </TouchableOpacity >
        )
    };


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <CustomHeader type={1}
                label={"Invested fund details"} />

            {
                (pageLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                    :
                    <>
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

                                        <Image source={{ uri: fundSummary.icon }}
                                            style={[Styles.Width32, Styles.height34]}
                                            resizeMode='contain' />


                                        <View style={[ Styles.paddingLeft20]}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width242]}>
                                                {fundSummary.name} 
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.marginVertical8, Styles.paddingLeft62]}>
                                        <Chip name={'Equity '}
                                            disabled={true} />
                                        <View style={[Styles.marginLeft8]}>
                                            <Chip name={'Small cap'}
                                                disabled={true} />
                                        </View>
                                    </View>
                                </View>

                                {   // Processing-amount
                                    (fundSummary.summary?.processing_amount != undefined && Number(fundSummary.summary?.processing_amount?.total) > 0) &&
                                    <View style={[Styles.marginTop16]}>
                                        <ProcessingAmountCard data={fundSummary.summary?.processing_amount} />
                                    </View>
                                }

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
                                                value={fundSummary.summary.invested_amount} />
                                        </View>
                                        <View style={[Styles.flexOne]}>
                                            <Details label={'Current'}
                                                symbol={'₹'}
                                                value={fundSummary.summary.current_amount} />
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.paddingTop16]}>
                                        <View style={[Styles.flexOne]}>
                                            {/* <Details label={'Returns'}
                                                symbol={'₹'}
                                                value={'53.02 +0.9%'} /> */}
                                            <View>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                    Returns
                                                </Text>
                                                <View style={[Styles.row]}>
                                                    <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop2, (Number(fundSummary.summary.returns_amount) > 0) ? [Styles.colorGreen] : (Number(fundSummary.summary.returns_amount) < 0) ? [Styles.colorTomatoRed] : [Styles.colorBlack]]}>
                                                        {fundSummary.summary.returns_amount_text}{' '}
                                                        <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight20, Styles.marginTop4]}>
                                                            {(Number(fundSummary.summary.returns_amount) >= 0) ? '+' : '-'}{fundSummary.summary.returns_percentage_text}
                                                        </Text>
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={[Styles.flexOne]}>
                                            <Details label={'XIRR'}
                                                value={fundSummary.summary.xirr_text} />
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.paddingTop16]}>
                                        <View style={[Styles.flexOne]}>
                                            <Details label={'Avg. NAV '}
                                                symbol={'₹'}
                                                value={fundSummary.summary.average_nav} />
                                        </View>
                                        <View style={[Styles.flexOne]}>
                                            <Details label={'Units'}
                                                value={fundSummary.summary.units} />
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.paddingTop16]}>
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                Cur. NAV {''} ({fundSummary.summary.nav_date})
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop2, (Number(fundSummary.summary.returns_amount) > 0) ? [Styles.colorGreen] : (Number(fundSummary.summary.returns_amount) < 0) ? [Styles.colorTomatoRed] : [Styles.colorBlack]]}>
                                                {fundSummary.summary.returns_amount_text}{' '}
                                                <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight20, Styles.marginTop4]}>
                                                    {(Number(fundSummary.summary.current_nav) >= 0) ? '+' : '-'}{fundSummary.summary.nav_returns_text}
                                                </Text>
                                            </Text>
                                        </View>
                                    </View>

                                </View>

                                {
                                    (fundSummary.active_sip == true) &&
                                    <>
                                        <View style={[Styles.paddingVertical16]}>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                Active SIP's
                                            </Text>
                                        </View>

                                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                                            <MfActiveSip />
                                        </View>
                                    </>
                                }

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
                    </>
            }
        </SafeAreaView >
    )
}