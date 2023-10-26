
/* 
    File: portfolio.js
    Description: portfolio card file
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";

export default function PortfolioCard(props) {

    // navigation variable
    const navigation = useNavigation();

    //useState variables
    const [portfolio, setPortfolio] = useState(props.portfolio);
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        setPortfolio(props.portfolio)
        // console.log('portfolio', portfolio)
    }, []);


    // handle redeem
    function _handleRedeem() {
        navigation.navigate('fundRedeem');
    }

    // handle invest more

    function _handleInvestMore() {
        console.log();
    }
    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={[Styles.column, Styles.Width140]}>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interMedium, Styles.colorBlack]}>
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight26, props.value == '53.02 +0.9%' ? Styles.colorGreen : Styles.colorBlack]}>
                        {props.value}
                    </Text>
                </View>
            </View>
        )
    }


    return (
        <View style={[Styles.width328, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                {/* image */}
                <Image source={props.portfolio.image}
                    style={[Styles.Width32, Styles.height34]}
                    resizeMode='contain' />

                {/* title */}
                <View style={[Styles.width210, Styles.paddingLeft20]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width203]}>
                        {portfolio.title}
                    </Text>
                </View>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.paddingLeft40]}>
                    <Icon name={'back-arrow'}
                        style={[Styles.transForm180, Styles.colorBlack]} />
                </TouchableOpacity>
            </View>

            {
                (props.portfolio.type == 'FUND') ?
                    <View style={[Styles.position, Styles.paddingHorizontal16, Styles.paddingTop66]}>
                        <View style={[Styles.borderRadius12, Styles.paddingHorizontal12, Styles.backgroundColorMixedBlue]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorWhite]}>
                                Fund
                            </Text>
                        </View>
                    </View>
                    :
                    <View style={[Styles.position, Styles.paddingHorizontal16, Styles.paddingTop66]}>
                        <View style={[Styles.borderRadius12, Styles.paddingHorizontal12, Styles.backgroundColorMixedBlue]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorWhite]}>
                                Goal
                            </Text>
                        </View>
                    </View>
            }

            {/* current and invested  */}
            <View style={[Styles.row, Styles.paddingTop46, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                <Details
                    title={'Current'}
                    symbol={`₹`}
                    value={props.portfolio.current} />
                <Details
                    title={'Current'}
                    symbol={`₹`}
                    value={props.portfolio.current} />
            </View>

            {/* return and xirr */}
            <View style={[Styles.row, Styles.paddingTop16, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                <Details
                    title={'Returns'}
                    value={props.portfolio.returns} />
                <Details
                    title={'XIRR'}
                    value={props.portfolio.xirr} />
            </View>

            {/* redeem and invest buttons */}
            <View style={[Styles.row, Styles.alignSelfFlexEnd, Styles.justifyFlexEnd, Styles.paddingTop24, Styles.paddingBottom16, Styles.marginRight16]}>
                <View style={[Styles.paddingRight8, Styles.width118]}>
                    <SecondaryButton type={1}
                        label={'Redeem'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handleRedeem} />
                </View>

                <View style={[Styles.width118]}>
                    <PrimaryButton type={1}
                        label={"Invest more"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handleInvestMore} />
                </View>
            </View>
        </View>
    )
};

