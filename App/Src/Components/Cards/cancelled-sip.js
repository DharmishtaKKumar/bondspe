/* 
    File: cancelled-sip.js
    Description: cancelled sip card 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { Fragment, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

// manual import
import { Styles } from '../../../Theme';
import { useNavigation } from '@react-navigation/native';
import { _amountInWords } from '../../../Helper';

export default function CancelledSIPCard(props) {

    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);

    const _handleNavigaton = () => {
        navigation.navigate('sipDetails', { data: data });
    }

    // INLINE COMPONENT for the cancelled card details
    const Details = (props) => {
        return (
            <View style={props.isLast && [Styles.alignItemsFlexEnd,]}>
                <View>
                    <Text style={[Styles.fontSize14, Styles.interRegular, Styles.lineHeight22, Styles.colorLiteLightGrey]}>
                        {props.title}
                    </Text>
                </View>
                <View>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interMedium, (props.title == 'Status') ? { color: '#A52306' } : { color: '#23262F' }]}>
                        {props.value}
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <TouchableOpacity activeOpacity={0.8}
            onPress={() => _handleNavigaton()}>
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

                        <View style={[Styles.flexOne]}>
                            <View style={[Styles.flexOne, Styles.spaceBetween, Styles.row, Styles.paddingLeft8]}>
                                <Text style={[Styles.fontSize10, Styles.width210, Styles.poppinsRegular, Styles.lineHeight14, { color: 'rgba(35, 38, 47, 1)' }]}>
                                    {data.name}
                                </Text>
                                <View style={[Styles.marginLeft4]}>
                                    <Text style={[Styles.fontSize10, Styles.interSemiBold, Styles.lineHeight14, { color: 'rgba(35, 38, 47, 1)' }]}>
                                        ₹{_amountInWords(data.amount)}
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.row, Styles.flexOne, Styles.spaceBetween, Styles.paddingLeft8, Styles.marginTop6]}>
                                {
                                    (data?.type) ?
                                        <View style={[Styles.borderRadius10, Styles.paddingHorizontal8, Styles.paddingVertical2, { backgroundColor: 'rgba(233, 233, 235, 1)' }]}>
                                            <Text style={[Styles.fontSize9, Styles.lineHeight12, Styles.interMedium, { color: '#7C7E8C' }]}>
                                                {data?.type ?? '-'}
                                            </Text>
                                        </View>
                                        : <View />
                                }

                                {
                                    (data?.cancel_status != 'Cancelled') ?
                                        <View style={[Styles.borderWidth2, Styles.borderRadius4, Styles.paddingHorizontal4, Styles.paddingVertical2, { backgroundColor: '#FFEBE7', borderColor: '#A52306' }]}>
                                            <Text style={[Styles.fontSize9, Styles.lineHeight12, Styles.interMedium, { color: '#A52306' }]}>
                                                Cancellation in progress
                                            </Text>
                                        </View>
                                        :
                                        <View style={[Styles.borderRadius4, Styles.paddingHorizontal4, Styles.paddingVertical2]}>
                                            <Text style={[Styles.fontSize9, Styles.lineHeight12, Styles.interMedium, { color: '#A52306' }]}>
                                                Cancelled on: {data.cancelled}
                                            </Text>
                                        </View>
                                }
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
                                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight24, { color: '#23262F' }]}>
                                    {data.name}
                                </Text>
                            </View>
                        </View>

                        <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                            <Details
                                title={'Created on'}
                                value={props.data.created} />

                            <Details
                                isLast
                                title={'Cancelled Date'}
                                value={data.cancelled} />

                        </View>

                        <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                            <Details
                                title={'SIP Amount'}
                                value={'₹' + _amountInWords(data.amount)} />


                            <Details
                                isLast
                                title={'Status'}
                                value={data?.cancel_status != 'Cancelled' ? 'Cancellation in progress' : 'Cancelled'} />
                        </View>
                    </View>
            }
        </TouchableOpacity>
    )
}