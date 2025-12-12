/*
    File: executed-sip.js
    Description: executed sip card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

//manual imports 
import { Styles } from "../../../Theme";
import { useNavigation } from "@react-navigation/native";
import { _amountInWords } from "../../../Helper";

export default function ExecutedSIPCard(props) {

    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);

    const _handleNavigaton = () => {
        navigation.navigate('sipDetails', {id: data.sip_id});
    }

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={props.isLast && [Styles.alignItemsFlexEnd]}>
                <Text style={[Styles.fontSize14, Styles.interRegular, Styles.lineHeight22, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <Text style={[Styles.fontSize14,  Styles.interMedium, Styles.lineHeight22, Styles.colorBlack,
                (props.value == 'Failed') ? [{color: '#A52306'}] :
                    ((props.value == 'Processing') || (props.value == 'Pending')) ? [Styles.colorOrangeYellow] :
                        (props.value == 'Success') ? [{color: '#006048'}] : (props.value == 'Partially Success') ? Styles.colorWheel : {color: '#23262F'}]}>
                    {props.value}
                </Text>
            </View>
        )
    }

    return (
         <TouchableOpacity activeOpacity={0.8}
            onPress={()=> _handleNavigaton()}>
            {
                (props.cardStyle == 1) ?
                    <View View style={[Styles.borderRadius16, Styles.row, Styles.marginHorizontal16, Styles.marginBottom8, Styles.padding8, Styles.backgroundColorSmokeWhite]}>
                        <View>
                            <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                <Image source={{ uri: data.icon }}
                                    style={[Styles.heightWidth30]}
                                    resizeMode={'contain'} />
                            </View>
                        </View>

                        <View style= {[Styles.flexOne]}>
                            <View style={[Styles.flexOne, Styles.spaceBetween, Styles.row, Styles.paddingLeft8]}>
                                <Text style={[Styles.fontSize10, Styles.width210, Styles.poppinsRegular, Styles.lineHeight14, {color: 'rgba(35, 38, 47, 1)'}]}>
                                    {data.name}
                                </Text>
                                <View style= {[Styles.marginLeft4]}>
                                    <Text style={[Styles.fontSize10, Styles.interSemiBold, Styles.lineHeight14, {color: 'rgba(35, 38, 47, 1)'}]}>
                                        ₹{_amountInWords(data.amount)}
                                    </Text>
                                </View>
                            </View>

                            <View style= {[Styles.row, Styles.flexOne, Styles.spaceBetween, Styles.paddingLeft8, Styles.marginTop6]}>
                                {
                                    (data?.type) &&
                                        <View style={[Styles.borderRadius10, Styles.paddingHorizontal8, Styles.paddingVertical2, { backgroundColor: 'rgba(233, 233, 235, 1)' }]}>
                                            <Text style={[Styles.fontSize9, Styles.interMedium, {color: '#7C7E8C'}]}>
                                                {data?.type ?? '-'}
                                            </Text>
                                        </View>
                                }


                                <View style= {[Styles.paddingVertical2,]}>
                                    <Text style={[Styles.fontSize9, Styles.lineHeight12, Styles.interMedium, {color: '#006048'}]}>
                                       Executed on: {data?.executed_date}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                :
                    <View style={[Styles.marginHorizontal16, Styles.borderRadius16, Styles.marginBottom8, Styles.backgroundColorSmokeWhite]}>

                        <View style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, (data.name.length < 35) ? Styles.alignItemsCenter : null]}>
                            {/* fund or goal image */}
                            <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                <Image source={{ uri: data.icon }}
                                    style={[Styles.heightWidth30]}
                                    resizeMode={'contain'} />
                            </View>

                            {/* fund or goal name */}
                            <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight24, {color: '#23262F'}]}>
                                    {data.name}
                                </Text>
                            </View>
                        </View>


                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingVertical16, Styles.paddingHorizontal16]}>
                            <Details
                                title={'Created on'}
                                value={props.data.created ?? '-'} />

                            <Details
                                isLast
                                title={'Executed date'}
                                value={data.executed_date} />
                        </View>

                         <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                            <Details
                                title={'SIP amount'}
                                value={'₹'+_amountInWords(data.amount)} />

                            <Details
                                isLast
                                title={'Status'}
                                value={data.status} />
                         </View>
                        {
                            (data.status == 'Failed' && data.failure_reason != null) &&
                            <View style={[Styles.paddingHorizontal16, Styles.backgroundColorPeach, Styles.borderRadius24, Styles.marginHorizontal16, Styles.paddingVertical4, Styles.marginBottom16]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, {color: '#A52306'}]}>
                                    {data.failure_reason}
                                </Text>
                            </View>
                        }
                    </View>
            }
        </TouchableOpacity>
    )
}