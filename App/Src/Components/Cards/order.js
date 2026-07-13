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
import { _amountInWords } from "../../../Helper";

export default memo(OrderCard);
function OrderCard(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);
    const [isSwitchFund, setIsSwitchFund] = useState(false);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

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

    // Inline Component - tag
    const Tag = (tag) => {
        return (
            <View style={[Styles.paddingHorizontal8, Styles.borderRadius16, { backgroundColor: '#E9E9EB' }, Styles.marginRight4]}>
                <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight18, { color: '#7A7C88' }]}>
                    {tag?.label}
                </Text>
            </View>
        )
    }

    return (

        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.flexOne, Styles.borderRadius16, Styles.marginBottom8, Styles.paddingVertical8, props.isDetail != true && [Styles.backgroundColorSmokeWhite, Styles.marginHorizontal16]]}
            disabled={(isSwitchFund == false) ? props.icon != true : isSwitchFund == false}
            hitSlop={CONSTANTS.normalHitSlop}
            onPress={() => _handleNavigation()}>

            <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.flexOne, Styles.paddingHorizontal16]}>
                <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                    {
                        (data?.icon != null) &&
                        <Image source={{ uri: data.icon }}
                            resizeMode={'contain'}
                            style={[Styles.heightWidth32]} />
                    }
                </View>

                <View style={[Styles.flexOne, Styles.marginLeft8]}>
                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween, Styles.flexOne]}>
                        <Text style={[Styles.fontSize10, Styles.poppinsRegular, Styles.lineHeight14, Styles.colorBlack, Styles.flexOne]}>
                            {data.name}
                        </Text>

                        <Text style={[Styles.fontSize10, Styles.interSemiBold, Styles.lineHeight14, Styles.colorBlack, Styles.textAlignRight]}>
                            ₹{_amountInWords(data?.amount)}
                        </Text>
                    </View>

                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop6]}>
                        <View style={[Styles.rowCenter, Styles.flexWrap]}>
                            {
                                (data?.tags || [])?.map((item, index) => {
                                    if (!props.isDetail) {
                                        const count = `+${data?.tags?.length - 2}`;
                                        if (index > 1) return (<Tag label={count} />);
                                    }
                                    return (
                                        <Tag label={item} />
                                    )
                                })
                            }

                            {/* {
                                (data?.basket_order == true) && <Tag label={'Basket'} />
                            } */}
                        </View>

                        {
                            (props.isDetail != true) && (
                                <Text style={[Styles.fontSize8, Styles.interMedium, Styles.lineHeight12, { color: '#44475B' }]}>
                                    {data?.order_date}
                                </Text>
                            )
                        }
                    </View>
                </View>
            </View>

            <View style={[Styles.padding16]}>

                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                    <View>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }]}>
                            {(data?.basket_order == false && data?.is_goal == false) ? 'Folio no' : 'Date'}
                        </Text>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, Styles.colorBlack]}>
                            {(data?.basket_order == false && data?.is_goal == false) ? data?.folio_number ?? '-' : data?.order_date ?? '-'}
                        </Text>
                    </View>

                    <View style={[Styles.marginTop6]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }, Styles.textAlignRight]}>
                            Order ID
                        </Text>
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, Styles.colorBlack, Styles.textAlignRight]}>
                            {data?.order_id}
                        </Text>
                    </View>
                </View>

                {
                    (data?.basket_order == false && data?.is_goal == false) && (
                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop6]}>
                            <View>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }]}>
                                    NAV
                                </Text>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, Styles.colorBlack]}>
                                    {data?.nav ?? '-'}
                                </Text>
                            </View>
                            <View>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }, Styles.textAlignRight]}>
                                    Units
                                </Text>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, Styles.colorBlack, Styles.textAlignRight]}>
                                    {data?.units ?? '-'}
                                </Text>
                            </View>
                        </View>
                    )
                }
            </View>

            {/* {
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

            } */}

            {
                (props.isDetail != true || (props.isDetail == true && (data?.basket_order == true || data?.is_goal == true))) && (
                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingTop12, Styles.paddingHorizontal16, props.isDetail != true && [{ borderTopWidth: CONSTANTS.Width1, borderTopColor: '#E4E9F1' }]]}>
                        {
                            (data?.type != 'Switch') && (
                                <View>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }]}>
                                        Payment status
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, data?.payment_status == 'Failed' ? [{ color: '#A52306' }] : ((props.status == 'Processing') || (props.status == 'Partially Success') || (props.status == 'Pending')) ? [{ color: '#DCAF06' }] : [{ color: '#006048' }]]}>
                                        {data?.payment_status}
                                    </Text>
                                </View>
                            )
                        }

                        <View>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#586274' }, Styles.textAlignRight]}>
                                Order status
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interSemiBold, data?.order_status == 'Failed' ? [{ color: '#A52306' }] : ((props.status == 'Processing') || (props.status == 'Partially Success') || (props.status == 'Pending')) ? [{ color: '#DCAF06' }] : [{ color: '#006048' }], Styles.textAlignRight]}>
                                {data?.order_status}
                            </Text>
                        </View>
                    </View>
                )
            }

            {/* <View style={[Styles.spaceBetween, Styles.row, Styles.padding16]}>
                {
                    (data.type != "Switch") &&
                    <Details title={'Payment status'}
                        status={data.payment_status}
                        type={2} />
                }

                <Details title={'Order status'}
                    status={data.order_status}
                    type={2} />
            </View> */}

            {
                (data.payment_status == 'Failed') &&
                <View style={[Styles.paddingHorizontal16, Styles.row, Styles.alignItemsCenter, Styles.backgroundColorPeach, Styles.borderRadius24, Styles.marginHorizontal16, Styles.paddingVertical8, Styles.marginTop16]}>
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
        </TouchableOpacity>
    )
}