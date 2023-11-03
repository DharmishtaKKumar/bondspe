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
import { PrimaryButton } from '../../Components/Button';
import { VerifyRedeemOTPModal, KYCStatusModal } from '../../Components/Modal';
import { Chip } from '../../Components/Chip';
import { CustomHeader, TabHeader } from '../../Components/Header';
import { FundCard } from '../../Components/Cards';

const DATA = [
    {

    }
]

export default function InvestedMf(props) {


    const [type, setType] = useState(props.type);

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
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, (props.label == `CHGR`) ? [Styles.colorGreen] : [Styles.colorBlack]]}>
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
            <View style={[Styles.paddingBottom16]}>
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                    {props.title}
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <CustomHeader type={1}
                label={"Invested fund details"} />
            <View style={[Styles.paddingHorizontal16]}>
                {/* <FundCard data={DATA} /> */}
                <View style={[Styles.width328, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>
                        {/* image */}
                        <Image source={require("../../../Assets/images/birla.png")}
                            style={[Styles.Width32, Styles.height34]}
                            resizeMode='contain' />

                        {/* title */}
                        <View style={[Styles.width210, Styles.paddingLeft20]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width203]}>
                                Aditya Birla Sun Life Digital India Fund Direct Growth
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
                            <Details label={'Returns'}
                                symbol={'₹'}
                                value={'53.02 +0.9%'} />
                        </View>
                        <View style={[Styles.flexOne]}>
                            <Details label={'XIRR'}
                                value={'1.98%'} />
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

                <View style={[Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        Active SIP's
                    </Text>
                </View>

                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                    <View style={[Styles.row]}>
                        <View style={[Styles.flexOne]}>
                            <Title title={'Amount'} />
                            <Details label={'Units'} />
                            <Details label={'Units'} />
                        </View>
                        <View style={[Styles.flexOne]}>
                            <Title title={'SIP date'} />
                            <Details label={'06 Oct 23'} />
                            <Details label={'09 Dec 23'} />
                        </View>
                        <View style={[Styles.flexOne]}>
                            <Title title={'Next SIP date'} />
                            <Details label={'06 Nov 23'} />
                            <Details label={'06 Nov 23'} />
                        </View>
                    </View>
                </View>


            </View>

        </SafeAreaView>
    )
}