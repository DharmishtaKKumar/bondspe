/* 
    File: mf-active-sip.js
    Description: mf active sip list screen
    Author URI : https://evoqins.com
    Integration:NA
    Version: V1.1
*/

import React from 'react';
import { View, Text, FlatList } from 'react-native';

// manual import
import { Styles } from '../../../Theme';
import { _formatToRupees } from '../../../Helper';

const ACTIVE_SIP = [
    {
        id: 1,
        amount: '45000',
        sipdate: '06 Oct 23',
        nextSip: '09 Oct 23',
    },
    {
        id: 2,
        amount: '40000',
        sipdate: '06 Oct 23',
        nextSip: '21 Oct 23',
    },
];

export default function MfActiveSip(props) {

    //Inline component
    const Title = (props) => {
        return (
            <View>
                <View>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                        {props.title}
                    </Text>
                </View>
            </View>
        )
    }


    return (
        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
            <View style={[Styles.row, Styles.paddingBottom16]}>

                <View style={[Styles.flexOne]}>
                    <Title title={'Amount'} />
                </View>
                <View style={[Styles.flexOne]}>
                    <Title title={'SIP date'} />
                </View>
                <View style={[Styles.flexOne]}>
                    <Title title={'Next SIP date'} />
                </View>
            </View>

            <FlatList data={ACTIVE_SIP}
                bounces={false}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                horizontal={false}
                overScrollMode={'never'}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item }) => {
                    return (
                        <View style={[Styles.row, Styles.paddingBottom16]}>
                            <View style={[Styles.flexOne, Styles.row]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.interMedium, Styles.colorBlack, Styles.marginTopMinus2]} >
                                    {'₹'}
                                </Text>
                                <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                                    {item.amount}
                                </Text>
                            </View>
                            <View style={[Styles.flexOne]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorBlack]}>
                                    {item.sipdate}
                                </Text>
                            </View>
                            <View style={[Styles.flexOne]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight20, Styles.poppinsRegular, Styles.colorDarkGreen]}>
                                    {item.nextSip}
                                </Text>
                            </View>
                        </View>
                    )
                }} />
        </View>
    )
}