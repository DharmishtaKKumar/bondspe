

/* 
    File: cancelled-sip.js
    Description: cancelled sip card 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';

export default function CancelledSIPCard(props) {

    //useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [])
    // console.log('cancelled', data)

    // INLINE COMPONENT for the cancelled card details
    const Details = (props) => {
        return (
            <View style={[Styles.column]}>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, props.title == 'Cancelled on' ? Styles.colorTomatoRed : Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.InterMedium, Styles.colorBlack]}>
                            {props.symbol} {' '}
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
        <View style={[Styles.marginTop8, Styles.marginHorizontal16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
            <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.row]}>
                {
                    props.data.type == 'FUND' ?
                        <Image source={require('../../../Assets/images/birla.png')}
                            style={[Styles.heightWidth44]} />
                        :
                        <Image source={require('../../../Assets/images/house_goal.png')}
                            style={[Styles.heightWidth44]} />
                }
                <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                    <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                        {props.data.title}
                    </Text>
                </View>
            </View>

            < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                <Details
                    title={'Amount'}
                    symbol={'₹'}
                    value={props.data.amount} />

                <Details
                    title={'Created on'}
                    value={props.data.created} />
            </View>

            <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                <Details
                    title={'SIP date'}
                    value={props.data.sipdate} />

                <Details
                    title={'Cancelled on'}
                    value={props.data.cancelledon} />
            </View>
        </View>
    )
}