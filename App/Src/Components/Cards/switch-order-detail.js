/*
    File: switch-order-detail.js
    Description: switch order detail card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { useState, memo, useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default memo(SwitchOrderDetail);
function SwitchOrderDetail(props) {

    //useState variables
    const [data, setData] = useState(props.data);
    const [isSwitchFund, setIsSwitchFund] = useState(false);

    useEffect(() => {
        setData(props.data);
        console.log('dcnjkdsc', props.data);

    }, [props.data]);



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
                            {data.amc}
                        </Text>
                    </View>

                </View>

                <View style={[Styles.paddingHorizontal16, Styles.paddingTop16, Styles.paddingBottom8]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                        <Details
                            type={1}
                            title={'Date: '}
                            value={data.payment_date} />
                        <View style={[Styles.borderRadius16, Styles.backgroundColorMixedBlue, Styles.paddingHorizontal8, Styles.paddingVertical4, Styles.center]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorWhite]}>
                                {data.finvesto_order_id}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular, Styles.poppinsRegular]}>
                        Switch In
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                        {data.switch_in.name}
                    </Text>
                </View>

                <View style={[Styles.row, Styles.padding16, Styles.spaceBetween]}>
                    <Details title={'Units'}
                        // symbol={`₹`}
                        value={data.switch_in.units != null ? data.switch_in.units : '-'} />
                    <Details title={'NAV'}
                        value={data.switch_in.nav != null ? data.switch_in.nav : '-'}
                    />
                </View>

                <View style={[Styles.center]}>
                    <Icon name={'right-arrow'}
                        size={CONSTANTS.Width20}
                        style={[Styles.colorWhite, Styles.justifyCenter, Styles.backgroundColorBlur, Styles.borderRadius42, Styles.transForm90]} />
                </View>

                <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular, Styles.poppinsRegular]}>
                        Switch Out
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                        {data.switch_out.name}
                    </Text>
                </View>

                <View style={[Styles.row, Styles.padding16, Styles.spaceBetween]}>
                    <Details title={'Units'}
                        // symbol={`₹`}
                        value={data.switch_out.units != null ? data.switch_out.units : '-'} />
                    <Details title={'NAV'}
                        value={data.switch_out.nav != null ? data.switch_out.nav : '-'}
                    />
                </View>

                <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                    <Details title={'Amount'}
                       value={data.amount_text != null ? data.amount_text : '-'} 
                    />
                </View>

                {/* <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />  */}
                <View style={[Styles.spaceBetween, Styles.row, Styles.padding16]}>
                    <Details title={'Order status'}
                        status={data.order_status}
                        type={2} />
                </View>

            </View>

        </View >
    )
}