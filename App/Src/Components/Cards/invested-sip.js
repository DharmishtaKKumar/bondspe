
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
import { PrimaryButton, SecondaryButton } from "../Button";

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
                image: props.data.image,
                title: props.data.title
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
        <View style={[Styles.flexOne, {margin : 16}]}>
            <View style={[ Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                <View style={[Styles.flexOne, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.row]}>
                    {/* fund or goal image */}
                    {
                        props.data.type == 'FUND' ?
                            <Image source={require('../../../Assets/images/birla.png')}
                                style={[Styles.heightWidth44]} />
                            :
                            <Image source={require('../../../Assets/images/house_goal.png')}
                                style={[Styles.heightWidth44]} />
                    }

                    {/* fund or goal name */}
                    <View style={[Styles.flexOne,  Styles.paddingLeft8, Styles.paddingRight8]}>
                        <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                            {props.data.title} 
                        </Text>
                    </View>
                </View>

                <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                    <Details type= {2}
                        title={'Created on'}
                        value={props.data.created} />

                    <View style={[Styles.width1, Styles.backgroundColorLightViolet, Styles.height18, Styles.marginTop16]} />

                    <Details type= {2}
                        title={'Next SIP date'}
                        value={props.data.sipdate} />
                </View>
                {/* line */}
                < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

                <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                    <Details type={1}
                        amount={'Amount'} />
                    <Details type= {2}
                        symbol={'₹'}
                        value={props.data.amount} />
                </View>

                {/* buttons for cancel and edit the SIPs */}
                <View style={[ Styles.row, Styles.paddingTop24, Styles.paddingBottom24, Styles.paddingLeft16]}>
                    <View style={[Styles.flexTwo, Styles.paddingRight8]}>
                        <SecondaryButton label={'Cancel SIP'}
                            onPress={() => _cancelSip()} />
                    </View>

                    <View style={[Styles.flexTwo]}>
                        <PrimaryButton label={"Edit SIP"}
                            onPress={() => _editSip()} />
                    </View>
                </View>
            </View>
        </View>
    )
}