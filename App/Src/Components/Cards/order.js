/*
    File: invested-sip.js
    Description: invested sip card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, memo, useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default memo(OrderCard);
function OrderCard(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);
    const [isSwitchFund, setIsSwitchFund] = useState(false);

    useEffect(() => {
        if (props.data.switch_in) {
            setIsSwitchFund(true)
        } else {
            setIsSwitchFund(false);
        }
    }, [props.data]);

    //handle order detail navigation
    const _handleNavigation = () => {
        navigation.navigate('orderDetail', {
            data: data,
            is_switch_fund: isSwitchFund
        })
    }

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={props.type == 1 ? [Styles.row] : [Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular, (props.title == 'NAV') ? [Styles.interRegular] : [Styles.poppinsRegular]]}>
                    {props.title}
                </Text>
                {
                    props.type == 2 ?
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                            {
                                props.status == 'Failed' ?
                                    <Icon name={'close-circle'}
                                        color={COLORS.TOMATO_RED}
                                        size={CONSTANTS.Width16}
                                        style={[Styles.paddingRight8]} />
                                    :
                                    (props.status == 'Processing') || (props.status == 'Partially Success') || (props.status == 'Pending') ?

                                        <Icon name={'clock'}
                                            color={COLORS.ORANGE_YELLOW}
                                            size={CONSTANTS.Width16}
                                            style={[Styles.paddingRight8]} />
                                        :

                                        <Icon name={'valid-check'}
                                            color={COLORS.DARK_GREEN}
                                            size={CONSTANTS.Width16}
                                            style={[Styles.paddingRight8]} />
                            }

                            <Text style={[Styles.fontSize14, Styles.paddingTop2, Styles.lineHeight22, props.status == 'Failed' ? [Styles.colorTomatoRed] : ((props.status == 'Processing') || (props.status == 'Partially Success') || (props.status == 'Pending')) ? [Styles.colorOrangeYellow] : [Styles.colorGreen], Styles.poppinsMedium]}>
                                {props.status == 'Pending' ? 'Processing' : props.status}
                            </Text>
                        </View>
                        :
                        <View style={[Styles.row]}>
                            {
                                (props.symbol != null) &&
                                <Text style={[Styles.fontSize14, Styles.lineHeight19, Styles.interMedium, Styles.colorBlack]}>
                                    {props.symbol} {''}
                                </Text>
                            }
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack, Styles.interSemiBold]}>
                                {props.value}
                            </Text>
                        </View>
                }
            </View>
        )
    }

    return (

        <View style={[Styles.paddingHorizontal16]}>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                disabled={(isSwitchFund == false) ? props.icon != true : isSwitchFund == false}
                hitSlop={CONSTANTS.normalHitSlop}
                onPress={() => _handleNavigation()}>

                <View style={[Styles.borderRadius16, Styles.marginBottom16, Styles.backgroundColorSmokeWhite]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingHorizontal18]}>
                        {
                            (data?.icon != null) &&
                            <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                <Image source={{ uri: data.icon }}
                                    resizeMode={'contain'}
                                    style={[Styles.heightWidth32]} />
                            </View>
                        }

                        <View style={[Styles.flexOne, Styles.alignSelfCenter, (data?.icon != null) && Styles.paddingLeft8]}>
                            <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                                {data.name}
                            </Text>
                        </View>

                        {   // for Goal related orders
                            (props.icon == true || isSwitchFund == true) &&  // data.icon will be 'null' for Fund related order
                            <Icon name={'child-arrow'}
                                size={CONSTANTS.Width24}
                                style={[Styles.colorBlack, Styles.transForm270, Styles.marginLeft16]} />

                        }

                    </View>

                    <View style={[Styles.padding16]}>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                            <Details
                                type={1}
                                title={'Date: '}
                                value={data.order_date} />
                            <View style={[Styles.borderRadius16, Styles.backgroundColorMixedBlue, Styles.paddingHorizontal8, Styles.paddingVertical4, Styles.center]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorWhite]}>
                                    {data.order_no}
                                </Text>
                            </View>
                        </View>
                    </View>

                    {
                        (props.fund == true) ?
                            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                                <Details title={'Amount'}
                                    // symbol={`₹`}
                                    value={data.amount_text != null ? data.amount_text : '-'} />
                                <Details title={'Type'}
                                    value={data.type != null ? data.type : '-'} />
                                <Details title={'NAV'}
                                    value={data.nav != null ? data.nav : '-'} />
                            </View>
                            :
                            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                                <Details title={'Amount'}
                                    // symbol={`₹`}
                                    value={data.amount_text != null ? data.amount_text : '-'} />
                                <Details title={'Type'}
                                    value={data.type != null ? data.type : '-'} />
                            </View>

                    }


                    {/* line */}
                    <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

                    <View style={[Styles.spaceBetween, Styles.row, Styles.padding16]}>
                        {
                            (data.type != "Switch") &&
                            <Details title={'Payment status'}
                                status={data.payment_status}
                                type={2} />
                        }

                        <Details title={'Order status'}
                            status={data.order_status}
                            type={2} />
                    </View>

                    {
                        (data.payment_status == 'Failed') &&
                        <View style={[Styles.paddingHorizontal16, Styles.row, Styles.alignItemsCenter, Styles.backgroundColorPeach, Styles.borderRadius24, Styles.marginHorizontal16, Styles.paddingVertical8, Styles.marginBottom16]}>
                            <Icon name={'info-circle'}
                                color={COLORS.TOMATO_RED}
                                size={CONSTANTS.Width20}
                                style={[Styles.paddingRight8]} />

                            <View style={[Styles.width242]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorTomatoRed]}>
                                    {data.failure_reason}
                                </Text>
                            </View>
                        </View>
                    }
                </View>
            </TouchableOpacity>

        </View >
    )
}