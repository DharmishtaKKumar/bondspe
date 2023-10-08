
/*
    File: invested-sip.js
    Description: invested sip card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import CancelSIPModal from "../Modal/cancel-SIP";

export default function InvestedSipCard(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);
    const [apiLoading, setApiLoading] = useState(false);
    const [cancelSipmodal, setCancelSipmodal] = useState(false);

    useEffect(() => {
        setData(props.data);
    }, [])


    const _cancelSip = () => {
        setCancelSipmodal(true)
    }

    const _editSip = () => {
        navigation.navigate('editSip', {
            data: {
                image: props.data.image,
                title: props.data.title
            }
        })
    };

    const _closeCancelSipModal = (status) => {
        setCancelSipmodal(status);
    }

    //  INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={{}}>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, Styles.colorLiteLightGrey, props.titleStyle && props.titleStyle]}>
                    {props.title}
                </Text>

                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.InterMedium, Styles.colorBlack]}>
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight26, Styles.colorBlack]}>
                        {props.value}
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <View>

            <View style={[Styles.flexOne, Styles.marginHorizontal16, Styles.marginTop8]}>
                <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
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
                        <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                            <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                                {props.data.title}
                            </Text>
                        </View>
                    </View>

                    <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                        <Details title={'Created on'}
                            value={props.data.created} />

                        <View style={[Styles.width1, Styles.backgroundColorLightViolet, Styles.height18, Styles.marginTop16]} />

                        <Details title={'Next SIP date'}
                            titleStyle={[Styles.colorGreen]}
                            value={props.data.sipdate} />
                    </View>
                    {/* line */}
                    < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

                    {/* amount */}
                    <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                        <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, props.title == 'Next SIP date' ? Styles.colorGreen : Styles.colorLiteLightGrey]}>
                            Amount
                        </Text>
                        <View style={[Styles.row]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.InterMedium, Styles.colorBlack]}>
                                ₹ {''}
                            </Text>
                            <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight26, Styles.colorBlack]}>
                                {props.data.amount}
                            </Text>
                        </View>
                    </View>

                    {/* buttons for cancel and edit the SIPs */}
                    <View style={[Styles.row, Styles.paddingTop24, Styles.paddingBottom24, Styles.paddingLeft82, Styles.paddingRight16]}>
                        <View style={[Styles.flexOne, Styles.paddingRight8]}>
                            <SecondaryButton type={1}
                                label={'Cancel SIP'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _cancelSip()} />
                        </View>

                        <View style={[Styles.flexOne]}>
                            <PrimaryButton type={1}
                                label={"Edit SIP"}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _editSip()} />
                        </View>
                    </View>
                </View>
            </View>

            {
                cancelSipmodal == true &&
                <CancelSIPModal show={cancelSipmodal}
                    onClose={() => _closeCancelSipModal(false)} />
            }
        </View>
    )

}