/*
    File: invested-goal.js
    Description:  invested-goal screen for portfolio
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import Toast from "react-native-toast-message";

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { PrimaryButton, SecondaryButton } from '../../Components/Button';
import { Chip } from '../../Components/Chip';
import { CustomHeader, TabHeader } from '../../Components/Header';
import { ActiveSip } from '../../Components/Table';
import { Service } from '../../../Service';
import { _formatToRupees } from '../../../Helper';
import { useSelector } from 'react-redux';
import { UpdateNomineeModal } from '../../Components/Modal';
import { IFSHIndicator } from '../../Components/Activity-Indicator';

export default function InvestedGoalDetail(props) {

    // navigation variables
    const navigation = useNavigation();
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // useState variables
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [goalId, setGoalId] = useState((props.route.params.investedCard?.goal_id != undefined) ? props.route.params.investedCard.goal_id : null);
    const [basketId, setBasketId] = useState((props.route.params.investedCard?.basket_id != undefined) ? props.route.params.investedCard.basket_id : null);
    const [goalSummaryData, setGoalSummaryData] = useState(props.route.params.investedCard);
    const [investmentType, setInvestmentType] = useState(props.route.params.type);
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);


    // initial  get data
    useEffect(() => {
        setPageLoadingStatus(true);
        _getGoalDashboard();
        console.log('goalSummaryData', goalSummaryData);
    }, []);

    // handle manage sip
    const _handleManageSIP = () => {
        navigation.navigate('manageSip');   // passing filter value will give filtered result
    }

    // handle redeem
    const _handleRedeem = () => {
        navigation.navigate('redeem', {
            goal_id: goalId,
            type: investmentType
        });
    }

    //handle processing amount
    const _handleProcessingAmt = () => {
        navigation.navigate('orders')
    }

    const _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }

    // handle investment
    const _handleInvest = () => {
        if (!PROFILE?.nominee_updated) {
            setShowUpdateNomineeModal(true);
            return false;
        }
        navigation.navigate('investmentSummary', {
            data: goalSummaryData,
            type: 'Basket',
            basket_id: basketId,
            is_invest_more: true
        });
    }

    // API - get portfolio goal detail
    async function _getGoalDashboard() {
        let get = false;
        let api = 'dashboard/goal';
        let params = {
            goal_id: goalId,
            family_detail_id: props.route.params.investedCard?.member_id,
        };

        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                let data = response.data;
                setGoalSummaryData(data);
                setPageLoadingStatus(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setTimeout(() => {
                    navigation.goBack();
                }, 2000);
            };
        } catch (error) {
            // Toast.show({ type: 'failure', text1: error });
            setPageLoadingStatus(false);
        }
    };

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
                        <Text style={[Styles.fontSize12, Styles.paddingTop2, Styles.lineHeight20, Styles.interMedium, (props.label == `Total returns`) ? [Styles.colorGreen] : [Styles.colorBlack]]} >
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, (props.label == `Total returns`) ? [Styles.colorGreen] : [Styles.colorBlack]]}>
                        {/* {props.symbol == '₹' ? _formatToRupees(props.value) : props.value} */}
                        {props.value}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                            {props.year}
                        </Text>
                    </Text>
                </View>
            </View>
        )
    }

    // INLINE COMPONENT for the title
    const Title = (props) => {
        return (
            <View>
                <View>
                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.flexFive]}>
                        {props.title}
                    </Text>
                </View>
            </View>
        )
    }

    // INLINE - Component for the Processing amount card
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
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <CustomHeader type={1}
                label={"Invested basket details"} />

            {
                (pageLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        {/* <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} /> */}
                            <IFSHIndicator type={2} />
                    </View>
                    :
                    <>
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            style={[Styles.flexOne]}
                            showsVerticalScrollIndicator={false}>
                            {
                                (goalSummaryData != undefined) && (
                                    <View style={[Styles.paddingHorizontal16, Styles.flexOne]}>

                                        {/* Goal name */}
                                        <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.marginTop4]}>
                                            <View style={[Styles.row, Styles.alignItemsCenter]}>

                                                <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                                    <Image source={{ uri: goalSummaryData.icon }}
                                                        resizeMode="contain"
                                                        style={[Styles.heightWidth32]} />
                                                </View>

                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8, Styles.flexOne]}>
                                                    {goalSummaryData.name}
                                                </Text>
                                            </View>
                                        </View>

                                        {   // Processing-amount
                                            (goalSummaryData.summary?.processing_amount != undefined && Number(goalSummaryData.summary?.processing_amount?.total) > 0) &&
                                            <View style={[Styles.marginTop16]}>
                                                <ProcessingAmountCard data={goalSummaryData.summary?.processing_amount} />
                                            </View>
                                        }

                                        {/* summary card */}
                                        <View style={[Styles.paddingVertical16]}>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                Summary
                                            </Text>
                                        </View>

                                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                                            <View style={[Styles.row]}>
                                                <View style={[Styles.flexOne]}>
                                                    <Details label={'Invested'}
                                                        symbol={'₹'}
                                                        value={(goalSummaryData?.summary?.invested_amount)?.toFixed(2)} />
                                                </View>
                                                <View style={[Styles.flexOne]}>
                                                    <Details label={'Current'}
                                                        symbol={'₹'}
                                                        value={(goalSummaryData.summary.current_amount).toFixed(2)} />
                                                </View>
                                            </View>
                                            <View style={[Styles.row, Styles.paddingTop16]}>
                                                <View style={[Styles.flexOne]}>
                                                    {/* <Details label={'Total returns'}
                                                // symbol={'₹'}
                                                value={`${goalSummaryData.summary.returns_amount_text} ${goalSummaryData.summary.returns_percentage_text}`} /> */}
                                                    <View>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                            Total returns
                                                        </Text>
                                                        <View style={[Styles.row]}>
                                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop2, (Number(goalSummaryData.summary.returns_amount) > 0) ? [Styles.colorGreen] : (Number(goalSummaryData.summary.returns_amount) < 0) ? [Styles.colorTomatoRed] : [Styles.colorBlack]]}>
                                                                {goalSummaryData.summary.returns_amount_text}{' '}
                                                                <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, (goalSummaryData.summary.returns_percentage >= 0 ? Styles.colorGreen : Styles.colorTomatoRed)]}>
                                                                    ({(Number(goalSummaryData.summary.returns_percentage) >= 0) && '+'}{goalSummaryData.summary.returns_percentage_text})
                                                                </Text>
                                                            </Text>
                                                        </View>
                                                    </View>
                                                </View>
                                                <View style={[Styles.flexOne]}>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                        XIRR
                                                    </Text>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, (goalSummaryData.summary.xirr_text >= '0') ? Styles.colorGreen : Styles.colorTomatoRed]}>
                                                        {goalSummaryData.summary.xirr_text}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>

                                        {
                                            // Active SIP list
                                            (goalSummaryData?.summary.active_sip == true) &&
                                            <>
                                                <View style={[Styles.paddingVertical16]}>
                                                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                        Active SIP's
                                                    </Text>
                                                </View>

                                                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                                                    <ActiveSip data={goalSummaryData?.summary?.active_sips} />
                                                </View>

                                                <View style={[Styles.marginTop18]}>
                                                    <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginBottom14]} />

                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingRight16]}
                                                        onPress={_handleManageSIP}>
                                                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>Manage SIP</Text>
                                                        <Icon name={'back-arrow'}
                                                            size={CONSTANTS.Width12}
                                                            style={[Styles.transForm180, Styles.colorBlack]} />
                                                    </TouchableOpacity>

                                                    <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop14]} />
                                                </View>
                                            </>
                                        }

                                        {/* investment allocations list [Title] */}
                                        <View style={[Styles.paddingVertical16]}>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                Your investment allocations
                                            </Text>
                                        </View>

                                        {/* investment allocations list */}
                                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginBottom24]}>
                                            <View style={[Styles.row, Styles.spaceBetween, Styles.flexOne, Styles.paddingVertical8, Styles.paddingHorizontal16]}>
                                                <View style={[Styles.flex45]}>
                                                    <Title title={'Fund name'} />
                                                </View>
                                                <View style={[Styles.flex30, Styles.alignItemsCenter]}>
                                                    <Title title={'Weightage'} />
                                                </View>
                                                <View style={[Styles.flex30, Styles.alignItemsFlexEnd]}>
                                                    <Title title={'Cur.value'} />
                                                </View>
                                            </View>
                                            <FlatList data={goalSummaryData.funds}
                                                showsHorizontalScrollIndicator={false}
                                                showsVerticalScrollIndicator={false}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                overScrollMode={'never'}
                                                bounces={false}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => navigation.navigate('fundDetail', {
                                                                fundId: item.mf_id
                                                            })}>
                                                            <View style={[Styles.row, Styles.flexOne, Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.alignItemsCenter]}>
                                                                <View style={[Styles.flex45]}>
                                                                    <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack]}>
                                                                        {item.scheme_name}
                                                                    </Text>
                                                                </View>
                                                                <View style={[Styles.flex30, Styles.alignItemsCenter, Styles.justifyCenter]}>
                                                                    <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack]}>
                                                                        {item.allocation_text}
                                                                    </Text>
                                                                </View>
                                                                <View style={[Styles.flex30, Styles.alignItemsFlexEnd]}>
                                                                    <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.interMedium, Styles.colorBlack]}>
                                                                        {item.current_amount_text}
                                                                    </Text>
                                                                </View>

                                                            </View>
                                                        </TouchableOpacity>
                                                    )
                                                }} />
                                        </View>


                                        {
                                            (goalSummaryData?.transactions?.length > 0) && (
                                                <View style={[Styles.marginBottom16]}>
                                                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.marginBottom24]}>
                                                        Transaction history
                                                    </Text>

                                                    {
                                                        goalSummaryData?.transactions?.map((item, index, arr) => {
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
                                )
                            }
                        </ScrollView>

                        {/* redeem and invest buttons */}
                        {
                            (props.route.params.investedCard?.member_id == null || props.route.params.investedCard?.member_id == undefined) && (
                                <View style={[Styles.row, Styles.paddingTop20, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                                    <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                        <SecondaryButton label={'Redeem'}
                                            isDisabled={false}
                                            onPress={() => _handleRedeem()} />
                                    </View>

                                    <View style={[Styles.flexOne]}>
                                        <PrimaryButton label={"Invest more"}
                                            isDisabled={false}
                                            onPress={() => _handleInvest()} />
                                    </View>
                                </View>
                            )
                        }
                    </>
            }

            {
                (showUpdateNomineeModal) &&
                <UpdateNomineeModal show={showUpdateNomineeModal}
                    handleClose={_handleUpdateNominee} />
            }
        </SafeAreaView>
    )
}