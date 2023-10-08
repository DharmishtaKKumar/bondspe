
/*
    File: invested-sip.js
    Description: invested sip card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function OrderCard(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, []);

    const _handleNavigation = () => {
        navigation.navigate('orderDetail', {
            data: {
                image: props.data.image,
                title: props.data.title,
                ind: props.data.ind,
                date: props.data.date,
                amount: props.data.amount,
                type: props.data.type,
                payment: props.data.payment,
                order: props.data.order
            }
        })
    }

    // INLINE COMPONENET for the card details
    const Details = (props) => {
        return (
            <View style={props.type == 1 ? [Styles.row] : [Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular]}>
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
                                    props.status == 'Pending' ?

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

                            <Text style={[Styles.fontSize14, Styles.paddingTop2, Styles.lineHeight22, props.status == 'Failed' ? [Styles.colorTomatoRed] : props.status == 'Pending' ? [Styles.colorOrangeYellow] : [Styles.colorGreen], Styles.poppinsMedium]}>
                                {props.status}
                            </Text>
                        </View>
                        :
                        <View style={[Styles.row]}>
                            {
                                (props.symbol != null) &&
                                <Text style={[Styles.fontSize14, Styles.lineHeight19, Styles.InterMedium, Styles.colorBlack]}>
                                    {props.symbol} {''}
                                </Text>
                            }
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                {props.value}
                            </Text>
                        </View>
                }
            </View>
        )
    }

    return (
        <View style={[Styles.paddingHorizontal16]}>
            <View style={[Styles.borderRadius16, Styles.marginBottom16, Styles.backgroundColorSmokeWhite]}>
                <View style={[Styles.row,Styles.alignItemsCenter,Styles.paddingTop16,Styles.paddingHorizontal18]}>
                    <Image source={props.data.image}
                        style={[Styles.heightWidth44]} />

                    <View style={[Styles.flexOne, Styles.paddingLeft8, Styles.alignSelfCenter]}>
                        <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                            {props.data.title}
                        </Text>
                    </View>

                    {
                        (props.icon == true) &&
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _handleNavigation()}>
                            <Icon name={'child-arrow'}
                                size={CONSTANTS.Width24}
                                style={[Styles.colorBlack, Styles.transForm270, Styles.marginLeft16]} />
                        </TouchableOpacity>
                    }

                </View>

                <View style={[Styles.padding16]}>
                    <View style={[Styles.row, Styles.spaceBetween,Styles.alignItemsCenter]}>
                        <Details
                            type={1}
                            title={'Date: '}
                            value={props.data.date} />
                        <View style={[Styles.borderRadius16, Styles.backgroundColorMixedBlue, Styles.paddingHorizontal8,Styles.paddingVertical4, Styles.center]}>
                            <Text style={[Styles.fontSize12,Styles.lineHeight16, Styles.poppinsMedium, Styles.colorWhite]}>
                                {props.data.ind}
                            </Text>
                        </View>
                    </View>
                </View>

                {
                    (props.fund == true) ?
                        <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                            <Details title={'Amount'}
                                symbol={`₹`}
                                value={props.data.amount} />
                            <Details title={'Type'}
                                value={props.data.type} />
                            <Details title={'NAV'}
                                value={props.data.nav} />
                        </View>
                        :
                        <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                            <Details title={'Amount'}
                                symbol={`₹`}
                                value={props.data.amount} />
                            <Details title={'Type'}
                                value={props.data.type} />
                        </View>

                }


                {/* line */}
                < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

                <View style={[Styles.spaceBetween, Styles.row, Styles.padding16]}>
                    <Details title={'Payment status'}
                        status={props.data.payment}
                        type={2} />
                    <Details title={'Order status'}
                        status={props.data.order}
                        type={2} />
                </View>

                {
                    (props.data.order == 'Failed') &&
                    <View style={[Styles.paddingHorizontal16, Styles.row, Styles.alignItemsCenter, Styles.backgroundColorPeach, Styles.borderRadius24, Styles.marginHorizontal16, Styles.paddingVertical8, Styles.marginBottom16]}>
                        <Icon name={'info-circle'}
                            color={COLORS.TOMATO_RED}
                            size={CONSTANTS.Width20}
                            style={[Styles.paddingRight8]} />
                        <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorTomatoRed]}>
                            Failed due to server problem
                        </Text>
                    </View>
                }
            </View>
        </View >
    )
}