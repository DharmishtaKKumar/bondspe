/*
    File: invested-goaldetail.js
    Description:  invested-goaldetail screen for portfolio
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/


import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, ScrollView, FlatList, KeyboardAvoidingView, Fragment } from 'react-native';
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

const ACTIVE_SIP = [
    {
        id: 1,
        name: 'Franklin India Flexi cap Fund Direct Growth',
        weightage: '60%',
        currentVal: '40000',
    },
    {
        id: 2,
        name: 'IDFC Flexi Cap Fund Direct Growth',
        weightage: '20%',
        currentVal: '20000',
    },
    {
        id: 3,
        name: 'Franklin India Flexi cap Fund Direct Growth',
        weightage: '30%',
        currentVal: '30000',
    },
    {
        id: 4,
        name: 'Franklin India Flexi cap Fund Direct Growth',
        weightage: '40%',
        currentVal: '70000',
    }
];


export default function InvestedGoalDetail(props) {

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
                        {props.value}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                            {props.year}
                        </Text>
                    </Text>
                </View>
            </View>
        )
    }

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


    const _handleRedeem = () => {
    }

    const _handleInvest = () => {
    }


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <CustomHeader type={1}
                label={"Invested goal details"} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                style={[Styles.flexOne]}
                showsVerticalScrollIndicator={false}>
                <View style={[Styles.paddingHorizontal16]}>
                    <View style={[Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.marginTop4]}>
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            <Image source={require("../../../Assets/images/house_goal.png")}
                                resizeMode="contain"
                                style={[Styles.heightWidth44]} />

                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginLeft8]}>
                                Life goal: home
                            </Text>
                        </View>
                    </View>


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
                                    value={'16,000'} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <Details label={'Current'}
                                    symbol={'₹'}
                                    value={'25,000'} />
                            </View>
                        </View>
                        <View style={[Styles.row, Styles.paddingTop16]}>
                            <View style={[Styles.flexOne]}>
                                <Details label={'Total returns'}
                                    symbol={'₹'}
                                    value={'53.02 +0.9%'} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <Details label={'XIRR'}
                                    value={'1.98%'} />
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

                    <View style={[Styles.paddingVertical16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Your investment allocations
                        </Text>
                    </View>

                    <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginBottom24]}>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.flexOne, Styles.paddingVertical8, Styles.paddingHorizontal16,]}>
                            <View style={[Styles.flexFive]}>
                                <Title title={'Fund name'} />
                            </View>
                            <View style={[Styles.flexTwo]}>
                                <Title title={'Weightage'} />
                            </View>
                            <View style={[Styles.flexThree]}>
                                <Title title={'Cur.value'} />
                            </View>
                        </View>
                        <FlatList data={ACTIVE_SIP}
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            overScrollMode={'never'}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.row, Styles.flexOne, Styles.paddingVertical8, Styles.paddingHorizontal16,Styles.alignItemsCenter]}>
                                        <View style={[Styles.flexFive]}>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack]}>
                                                {item.name}
                                            </Text>
                                        </View>
                                        <View style={[Styles.flexTwo, Styles.alignItemsCenter]}>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack]}>
                                                {item.weightage}
                                            </Text>
                                        </View>
                                        <View style={[Styles.flexThree, Styles.row, Styles.justifyCenter]}>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.interMedium, Styles.colorBlack, Styles.marginTopMinus4]} >
                                                ₹
                                            </Text>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                                                {item.currentVal}
                                            </Text>
                                        </View>

                                    </View>
                                )
                            }} />


                    </View>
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
        </SafeAreaView>
    )
}