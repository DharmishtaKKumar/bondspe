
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
import { _formatToRupees } from "../../../Helper";
import { UpdateNomineeModal } from "../Modal";
import { useSelector } from "react-redux";

export default function PortfolioCard(props) {

    // navigation variable
    const navigation = useNavigation();
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    //useState variables
    const [portfolio, setPortfolio] = useState(props.portfolio);
    const [apiLoading, setApiLoading] = useState(false);
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);

    useEffect(() => {
        setPortfolio(props.portfolio);
    }, []);

    // handle fund card
    function _handlePortfolioCard(type, data) {
        // (data.current_amount != 0) &&
        if (type == 3 && !PROFILE?.nominee_updated) {
            setShowUpdateNomineeModal(true);
            return false;
        }
        props.onPress(type, data);
    }

    const  _handleUpdateNominee = (status) => {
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
                style={[Styles.width328, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}
                onPress={() => _handlePortfolioCard(1, portfolio)}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                    {/* image */}
                    {
                        (portfolio.type !== 'Basket') ?
                            <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                <Image source={{ uri: portfolio.icon }}
                                    style={[Styles.heightWidth32]}
                                    resizeMode='contain' />
                            </View>
                            :
                            <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                <Image source={{ uri: portfolio.icon }}
                                    style={[Styles.heightWidth32]}
                                    resizeMode='contain' />
                            </View>

                    }


                    {/* title */}
                    <View style={[Styles.width210, Styles.paddingLeft8]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width224]}>
                            {portfolio.name}
                        </Text>
                    </View>
                    {
                        (portfolio.current_amount != 0) &&
                        <View style={[Styles.paddingLeft32]}>
                            <Icon name={'back-arrow'}
                                style={[Styles.transForm180, Styles.colorBlack]} />
                        </View>
                    }

                </View>

                {/* portfolio type */}
                <View style={[Styles.paddingHorizontal16, Styles.flexOne, Styles.alignItemsFlexStart, Styles.marginTop8]}>
                    <View style={[Styles.borderRadius12, Styles.paddingHorizontal12, Styles.backgroundColorMixedBlue]}>
                        <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorWhite]}>
                            {portfolio.type}
                        </Text>
                    </View>
                </View>

                {/* current and invested  */}
                <View style={[Styles.row, Styles.marginTop16, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                    <Details title={'Current'}
                        value={portfolio.current_amount_text} />
                    <Details title={'Invested'}
                        value={portfolio.invested_amount_text} />
                </View>

                {/* return and xirr */}
                <View style={[Styles.row, Styles.marginTop16, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                    <Details title={'Returns'}
                        value={portfolio.returns_amount_text}
                        textColor={true}
                        sub_value={(portfolio.returns_percentage != 0) ? portfolio.returns_percentage : '0'} />
                    
                    <Details title={'XIRR'}
                        textColor={true}
                        value={portfolio.xirr}
                        percentage={true} />
                </View>

                {/* redeem and invest buttons */}
                {
                    (props.button == true) ?
                        <View style={[Styles.row, Styles.alignSelfFlexEnd, Styles.justifyFlexEnd, Styles.marginTop24, Styles.paddingBottom16, Styles.marginRight16]}>
                            <View style={[Styles.paddingRight8, Styles.width118, (portfolio.current_amount < 1) && Styles.opacity48]}>
                                <SecondaryButton type={1}
                                    label={'Redeem'}
                                    loading={apiLoading}
                                    isDisabled={(portfolio.current_amount < 1)}     // Redeem button disabled if "current_amount" is less than 1
                                    onPress={() => _handlePortfolioCard(2, portfolio)} />
                            </View>

                            <View style={[Styles.width118]}>
                                <PrimaryButton type={1}
                                    label={"Invest more"}
                                    loading={apiLoading}
                                    isDisabled={false}
                                    onPress={() => _handlePortfolioCard(3, portfolio)} />
                            </View>
                        </View>
                        :
                        <View style={[Styles.paddingBottom16]} />
                }

            </TouchableOpacity>

            {
                (showUpdateNomineeModal) &&
                <UpdateNomineeModal show= {showUpdateNomineeModal}
                    handleClose= {_handleUpdateNominee}/>
            }
        </View >
    )
};

