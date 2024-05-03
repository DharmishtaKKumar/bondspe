

/* 
    File: cancelled-sip.js
    Description: cancelled sip card 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState } from 'react';
import { View, Text, Image } from 'react-native';

// manual import
import { Styles } from '../../../Theme';

export default function CancelledSIPCard(props) {

    //useState variables
    const [data, setData] = useState(props.data);

    // INLINE COMPONENT for the cancelled card details
    const Details = (props) => {
        return (
            <View>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <Text style={[Styles.fontSize16, Styles.lineHeight26, (props.title == "Amount") ? Styles.interSemiBold : Styles.poppinsSemiBold, (props.title == 'Cancelled on') ? Styles.colorTomatoRed : Styles.colorBlack]}>
                    {props.value}
                </Text>
            </View>
        )
    }

    return (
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
                    <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                        {data.name}
                    </Text>
                </View>
            </View>

            <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                <Details
                    title={'Amount'}
                    value={data.amount_text} />

                <Details
                    title={'Created on'}
                    value={props.data.created} />
            </View>

            <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                <Details
                    title={'SIP date'}
                    value={data.sip_date} />

                <Details
                    title={'Cancelled on'}
                    value={data.cancelled} />
            </View>
        </View>
    )
}