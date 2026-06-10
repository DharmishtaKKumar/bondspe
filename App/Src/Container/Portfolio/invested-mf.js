/*
    File: invested-mf.js
    Description:  invested-mf screen for portfolio
    Author URL: https://evoqins.com
    Integration: @react-navigation/native, react-native-toast-message
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PrimaryButton, SecondaryButton } from '../../Components/Button';
import { Chip } from '../../Components/Chip';
import { CustomHeader } from '../../Components/Header';
import { ActiveSip } from '../../Components/Table';
import { Service } from '../../../Service';
import { _formatToRupees } from '../../../Helper';
import { useSelector } from 'react-redux';
import { UpdateNomineeModal } from '../../Components/Modal';
import { IFSHIndicator } from '../../Components/Activity-Indicator';

export default function InvestedMf(props) {

    // navigation variable
    const navigation = useNavigation();
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // useState variables
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [fundSummary, setFundSummary] = useState('');
    const [mfid, setMfid] = useState((props.route.params.investedCard.mf_id));
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);

    // initial get dashboard data
    useEffect(() => {
        setPageLoadingStatus(true);
        _dashboardFund();
    }, []);

    // handle redeem
    const _handleRedeem = () => {
        navigation.navigate('redeem', {
            goal_id: mfid,
            type: 'Fund'
        });
    }

    // handle investment
    const _handleInvest = () => {
        if (!PROFILE?.nominee_updated) {
            setShowUpdateNomineeModal(true);
            return false;
        }
        navigation.navigate('investmentSummary', {
            mf_id: mfid,
            type: 'MF',
            is_invest_more: true
        });
    }

    const _handleManageSIP = () => {
        navigation.navigate('manageSip');
    }

    const _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }

    // API- get dashboard fund
    const _dashboardFund = async () => {
        let get = false;
        let api = 'dashboard/fund';
        let params = {
            mf_id: mfid,
            family_detail_id: props.route.params.investedCard?.member_id,
        };

        try {
            let response = await Service(get, api, params, undefined, true);
            console.log(api, "response |", { params }, JSON.stringify(response));

            if (response.status_code == 200) {
                setFundSummary(response.data);
                setPageLoadingStatus(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setTimeout(() => {
                    navigation.goBack();
                }, 2000);
            }
        } catch (err) {
            setPageLoadingStatus(false);
        }
    }

    //handle navigation to order screen
    const _handleProcessingAmt = () => {
        navigation.navigate('orders')
    }

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View>
                <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey, Styles.poppinsRegular]}>
                    {props.label} {' '}<Text style={[Styles.interRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>{props.subLabel}</Text>
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize12, Styles.paddingTop2, Styles.lineHeight20, Styles.interMedium, Styles.colorBlack]} >
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, Styles.colorBlack]}>
                        {/* {props.symbol == '₹' ? _formatToRupees(props.value) : props.value} */}
                        {props.value}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                            {props.year}
                        </Text>
                    </Text>
                </View>
            </View>
        )
    };

    // INLINE COMPONENT for processing amount card
    const ProcessingAmountCard = (props) => {
        let processing_data = props.data;
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}
                onPress={() => _handleProcessingAmt()}>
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
                            {' '}(Will be processed in T+3 Days)
                        </Text>
                    </Text>

                </View>
            </TouchableOpacity >
        )
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <CustomHeader type={1}
                label={"Invested fund details"} />

            {
                (pageLoading) ?
                    <View style={[Styles.flexOne, Styles.center]}>
                        {/* <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} /> */}
                        <IFSHIndicator />
                    </View>
                    :
                    <View style={[Styles.flexOne]}>
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            showsVerticalScrollIndicator={false}>

                            <View style={[Styles.paddingHorizontal16]}>
                                <View style={[Styles.width328, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                                        <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                            <Image source={{ uri: fundSummary?.icon }}
                                                style={[Styles.heightWidth32]}
                                                resizeMode='contain' />
                                        </View>


                                        <View style={[Styles.paddingLeft20]}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width242]}>
                                                {fundSummary?.name}
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={[Styles.row, Styles.marginVertical8, Styles.paddingLeft62]}>

                                        {
                                            (fundSummary.option_name != null) &&
                                            <View style={[Styles.marginRight8]}>
                                                <Chip name={fundSummary.option_name}
                                                    disabled={true} />
                                            </View>
                                        }

                                        {
                                            (fundSummary.asset_category != null) &&
                                            <View>
                                                <Chip name={fundSummary.asset_category}
                                                    disabled={true} />
                                            </View>
                                        }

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
                                                value={(fundSummary.summary.invested_amount).toFixed(2)} />
                                        </View>
                                        <View style={[Styles.flexOne]}>
                                            <Details label={'Current'}
                                                symbol={'₹'}
                                                value={(fundSummary.summary.current_amount).toFixed(2)} />
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.paddingTop16]}>
                                        <View style={[Styles.flexOne]}>
                                            <View>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                    Returns
                                                </Text>
                                                <View style={[Styles.row]}>
                                                    <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop2, (Number(fundSummary.summary.returns_amount) > 0) ? [Styles.colorGreen] : (Number(fundSummary.summary.returns_amount) < 0) ? [Styles.colorTomatoRed] : [Styles.colorBlack]]}>
                                                        {fundSummary.summary.returns_amount_text}{' '}
                                                        <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight20, Styles.marginTop4, (fundSummary.summary.returns_percentage) >= 0 ? [Styles.colorGreen] : [Styles.colorTomatoRed]]}>
                                                            ({(Number(fundSummary.summary.returns_percentage) >= 0) && '+'}{fundSummary.summary.returns_percentage_text})
                                                        </Text>
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                        {/* <View style={[Styles.flexOne]}>
                                            <Details label={'XIRR'}
                                                value={fundSummary.summary.xirr_text} />
                                        </View> */}
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                XIRR
                                            </Text>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, (fundSummary.summary.xirr_text >= '0') ? Styles.colorGreen : [Styles.colorTomatoRed]]}>
                                                {fundSummary.summary.xirr_text}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.paddingTop16]}>
                                        <View style={[Styles.flexOne]}>
                                            <Details label={'Avg.'}
                                                subLabel={'NAV'}
                                                symbol={'₹'}
                                                value={(fundSummary.summary.average_nav).toFixed(2)} />
                                        </View>
                                        <View style={[Styles.flexOne]}>
                                            <Details label={'Units'}
                                                value={fundSummary.summary.units} />
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.paddingTop16]}>
                                        <View style={[Styles.flexOne]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                Cur. <Text style={[Styles.interRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>NAV</Text>  {''} ({fundSummary.summary.nav_date})
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop2, (Number(fundSummary.summary.current_nav) > 0) ? [Styles.colorGreen] : (Number(fundSummary.summary.current_nav) < 0) ? [Styles.colorTomatoRed] : [Styles.colorBlack]]}>
                                                {fundSummary.summary.current_nav_text}{' '}
                                                <Text style={[Styles.interSemiBold, Styles.fontSize10, Styles.lineHeight20, Styles.marginTop4, (fundSummary.summary.nav_returns) >= 0 ? [Styles.colorGreen] : [Styles.colorTomatoRed]]}>
                                                    ({(Number(fundSummary.summary.nav_returns) >= 0) && '+'}{fundSummary.summary.nav_returns_text})
                                                </Text>
                                            </Text>
                                        </View>
                                    </View>

                                </View>

                                {
                                    (fundSummary?.summary?.active_sip == true) &&
                                    <View style={[Styles.marginBottom16]}>
                                        <View style={[Styles.marginTop16, Styles.marginBottom4]}>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                Active SIP's
                                            </Text>
                                        </View>

                                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                                            <ActiveSip data={fundSummary?.summary?.active_sips} />
                                        </View>

                                        <View style={[Styles.marginTop18]}>
                                            <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginBottom14]} />

                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingRight16]}
                                                onPress={_handleManageSIP}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                    Manage SIP
                                                </Text>
                                                <Icon name={'back-arrow'}
                                                    size={CONSTANTS.Width12}
                                                    style={[Styles.transForm180, Styles.colorBlack]} />
                                            </TouchableOpacity>

                                            <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop14]} />
                                        </View>
                                    </View>
                                }

                                {
                                    (fundSummary?.transactions?.length > 0) && (
                                        <View style={[Styles.marginBottom16]}>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.marginBottom24]}>
                                                Transaction history
                                            </Text>

                                            {
                                                fundSummary?.transactions?.map((item, index, arr) => {
                                                    return (
                                                        <View key={index}
                                                            style={[index != arr?.length - 1 && [Styles.marginBottom16]]}>
                                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom4]}>
                                                                <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                                    {item?.type == 'Withdraw' ? 'Withdrawal' : 'Invested'}
                                                                </Text>
                                                                <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                                    {item?.amount_text}
                                                                </Text>
                                                            </View>
                                                            <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                                                <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack]}>
                                                                    {item?.invested_date}
                                                                </Text>
                                                                <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack]}>
                                                                    {item?.units} units / {item?.nav} NAV
                                                                </Text>
                                                            </View>
                                                        </View>
                                                    )
                                                })
                                            }

                                            <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop8]} />
                                        </View>
                                    )
                                }
                            </View>
                        </ScrollView>

                        {/* redeem and invest button */}
                        {
                            (props.route.params.investedCard?.member_id == null || props.route.params.investedCard?.member_id == undefined) && (
                                <View style={[Styles.row, Styles.paddingTop8, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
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
                            )
                        }
                    </View>
            }

            {
                (showUpdateNomineeModal) &&
                <UpdateNomineeModal show={showUpdateNomineeModal}
                    handleClose={_handleUpdateNominee} />
            }
        </SafeAreaView >
    )
}