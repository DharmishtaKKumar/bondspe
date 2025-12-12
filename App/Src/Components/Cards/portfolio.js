
/* 
    File: portfolio.js
    Description: portfolio card file
    Author URI : https://evoqins.com
    Integration: @react-navigation/native
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { _amountInWords, _formatToRupees } from "../../../Helper";
import { useSelector } from "react-redux";

export default function PortfolioCard(props) {

    // navigation variable
    const navigation = useNavigation();
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    //useState variables
    const [portfolio, setPortfolio] = useState(props.portfolio);
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        setPortfolio(props.portfolio);
    }, []);

    // handle fund card
    function _handlePortfolioCard(type, data) {
        // (data.current_amount != 0) &&
        props.onPress(type, data);
    }

    const _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }


    // INLINE COMPONENT for the card details
    const Details = (props) => {
        let value_color = Styles.colorBlack;

        if (props.textColor === true) {
            if (Number(props.value) >= 0) {
                value_color = Styles.colorGreen;
            } else if (Number(props.value) < 0) {
                value_color = Styles.colorTomatoRed;
            }
            if (Number(props.sub_value) >= 0) {
                value_color = Styles.colorGreen;
            } else if (Number(props.sub_value) < 0) {
                value_color = Styles.colorTomatoRed;
            }
        }
        return (
            <View style={[Styles.column, Styles.Width140]}>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.interMedium, Styles.colorBlack]}>
                            {props.symbol}
                        </Text>
                    }
                    <Text style={[Styles.fontSize16, Styles.interSemiBold, Styles.lineHeight26, value_color]}>
                        {props.value}
                        {
                            (props.percentage == true) &&
                            <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight26, value_color]}>
                                %
                            </Text>
                        }
                        {
                            (props.sub_value) &&
                            <Text style={[Styles.fontSize12, Styles.poppinsSemiBold, Styles.lineHeight26, value_color, Styles.marginLeft11]}>
                                ({(props.sub_value > 0) && '+'} {props.sub_value}%)
                            </Text>
                        }
                    </Text>
                </View>
            </View >
        )
    }

    return (
        <View style={[Styles.flexOne]}>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                hitSlop={CONSTANTS.normalHitSlop}
                style={[Styles.flexOne, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.padding16]}
                onPress={() => _handlePortfolioCard(1, portfolio)}>
                <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween, Styles.flexOne]}>

                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.flexOne]}>
                        {/* image */}
                        <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                            <Image source={{ uri: portfolio.icon }}
                                style={[Styles.heightWidth32]}
                                resizeMode='contain' />
                        </View>

                        {/* title */}
                        <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.flexOne]}>
                                {portfolio.name}
                            </Text>
                        </View>
                    </View>

                    {
                        (portfolio?.is_sip == true) && (
                            <View style={[Styles.borderWidth2, Styles.borderColorBlue, Styles.marginLeft16, Styles.borderRadius4, Styles.paddingHorizontal4, Styles.paddingVertical2, { backgroundColor: '#E4E9FF' }]}>
                                <Text style={[Styles.fontSize9, Styles.lineHeight12, Styles.interMedium, Styles.colorBlack]}>
                                    SIP
                                </Text>
                            </View>
                        )
                    }
                </View>

                {
                    (portfolio?.tags?.length > 0) && (
                        <View style={[Styles.rowCenter, Styles.marginTop8]}>
                            {
                                portfolio?.tags?.map((item, index) => {
                                    return (
                                        <View key={index}
                                            style={[Styles.marginRight8, Styles.borderRadius20, Styles.paddingHorizontal8, { backgroundColor: '#E9E9EB' }]}>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.interRegular, { color: '#7C7E8C' }]}>
                                                {item}
                                            </Text>
                                        </View>
                                    )
                                })
                            }
                        </View>
                    )
                }

                {/* current and invested  */}
                <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop16]}>
                    <View>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }]}>
                            Current
                        </Text>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, portfolio?.returns_amount < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                            {_amountInWords(portfolio?.current_amount)}
                        </Text>
                    </View>
                    <View>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }, Styles.textAlignRight]}>
                            Invested
                        </Text>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, Styles.colorBlack, Styles.textAlignRight]}>
                            {_amountInWords(portfolio?.invested_amount)}
                        </Text>
                    </View>
                </View>

                {/* return and xirr */}
                <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop16]}>
                    <View>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }]}>
                            Returns
                        </Text>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, portfolio?.returns_amount < 0 ? [Styles.colorTomatoRed] : { color: '#006048' }]}>
                            {portfolio?.returns_amount_text}{`  ${portfolio?.returns_percentage > 0 ? '+' : ''}`}{portfolio?.returns_percentage_text}
                        </Text>
                    </View>

                    {
                        (portfolio?.xirr_status == true) && (
                            <View>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }, Styles.textAlignRight]}>
                                    XIRR
                                </Text>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, Styles.colorBlack, Styles.textAlignRight]}>
                                    {portfolio.xirr_text}
                                </Text>
                            </View>
                        )
                    }
                </View>

                {/* redeem and invest buttons */}
                {
                    (props.button == true) ?
                        <View style={[Styles.row, Styles.alignSelfFlexEnd, Styles.justifyFlexEnd, Styles.marginTop16]}>
                            <View style={[Styles.paddingRight8, Styles.width118, (portfolio.current_amount < 1) && Styles.opacity48]}>
                                <SecondaryButton type={1}
                                    label={'Redeem'}
                                    loading={apiLoading}
                                    btnStyle={[Styles.height40]}
                                    isDisabled={(portfolio.current_amount < 1)}     // Redeem button disabled if "current_amount" is less than 1
                                    onPress={() => _handlePortfolioCard(2, portfolio)} />
                            </View>

                            <View style={[Styles.width118]}>
                                <PrimaryButton type={1}
                                    label={"Invest more"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    btnStyle={[Styles.height40]}
                                    onPress={() => _handlePortfolioCard(3, portfolio)} />
                            </View>
                        </View>
                        :
                        <View style={[Styles.paddingBottom16]} />
                }

            </TouchableOpacity>
        </View>
    )
};

