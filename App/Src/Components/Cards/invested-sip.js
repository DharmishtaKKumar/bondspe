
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
import { Styles, CONSTANTS } from "../../../Theme";

export default function InvestedSipCard(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);


    useEffect(() => {
        setData(props.data);
    }, [])

    const _cancelSip = () => {

    }

    const _editSip = () => {
        navigation.navigate('editSip', {
            data: {
                // id: data.sip_id,
                image: props.data.image,
                title: props.data.title,
                // amount: data.amount,
                // sip_date: data.date,
                // sip_dates: sip_dates_format
            }
        })
    };

    //  INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={[Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, props.title == 'Next SIP date' ? Styles.colorGreen : Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                {
                    //this type 1 is for the amount and its value to be printed in row
                    props.type == 1 ?
                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.InterMedium, Styles.colorLiteLightGrey]}>
                                {props.amount}
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.InterMedium, Styles.colorBlack]}>
                                {props.symbol}
                            </Text>
                            <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight26, Styles.colorBlack]}>
                                {props.value}
                            </Text>
                        </View>
                        :

                        <View style={[Styles.row]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.InterMedium, Styles.colorBlack]}>
                                {props.symbol}
                            </Text>
                            <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight26, Styles.colorBlack]}>
                                {props.value}
                            </Text>
                        </View>
                }
            </View>
        )
    }

    return (
        <View style={[Styles.width328, Styles.borderRadius16, Styles.marginBottom16, Styles.marginLeft16, Styles.backgroundColorSmokeWhite]}>
            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.row]}>

                {
                    props.data.type == 'FUND' ?
                        <Image source={require('../../../Assets/images/birla.png')}
                            style={[Styles.heightWidth44]} />
                        :
                        <Image source={require('../../../Assets/images/house_goal.png')}
                            style={[Styles.heightWidth44]} />
                }

                <View style={[Styles.width244, Styles.paddingLeft8]}>
                    <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                        {props.data.title}
                    </Text>
                </View>
            </View>
            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                <Details
                    title={'Created on'}
                    value={props.data.created} />

                < View style={[Styles.width1, Styles.backgroundColorLightViolet, Styles.height18, Styles.marginTop16]} />

                <Details
                    title={'Next SIP date'}
                    value={props.data.sipdate} />
            </View>

            < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />
            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                <Details
                    type={1}
                    amount={'Amount'} />
                <Details
                    symbol={'₹'}
                    value={props.data.amount} />
            </View>

            {/* buttons for cancel and edit the SIPs */}
            <View style={[Styles.rowCenter, Styles.paddingTop24, Styles.paddingBottom24, Styles.paddingLeft52, Styles.paddingRight16]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _cancelSip()}
                    style={[Styles.flexTwo, Styles.borderRadius24, Styles.borderWidth1, Styles.borderColorTealishBlue, Styles.backgroundColorMilkWhite, Styles.marginRight8]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.paddingVertical12, Styles.lineHeight16, Styles.textAlignCenter, Styles.fontSize14, Styles.colorBlack]}>
                        Cancel SIP
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.flexTwo, Styles.borderRadius24, Styles.backgroundColorBlue]}
                    onPress={() => _editSip()}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.paddingVertical12, Styles.lineHeight16, Styles.textAlignCenter, Styles.colorWhite]}>
                        Edit SIP
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}