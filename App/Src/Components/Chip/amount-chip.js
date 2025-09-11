/*
    File: amount-chip.js
    Description:  amount chip component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { Fragment, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';

// manual import
import { Styles, CONSTANTS } from '../../../Theme';
import { _amountInWords } from '../../../Helper';

// amount data
const AMOUNT_DATA = [
    {
        id: 1,
        amount: '2000'
    },
    {
        id: 2,
        amount: '5000'
    },
    {
        id: 3,
        amount: '10000'
    },
    {
        id: 4,
        amount: '25000'
    },
    {
        id: 5,
        amount: '100000'
    }
];

export default function AmountChip(props) {

    //useState variable
    const [selectedAmt, setSelectedAmt] = useState()

    // handle selected amount 
    function _handleSelectedAmount(amount) {
        setSelectedAmt(amount);
        props.onSelectAmount(amount);
    }

    return (
        <Fragment>
            <FlatList data={AMOUNT_DATA}
                bounces={false}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                overScrollMode={'never'}
                keyExtractor={(item, i) => `key-${i}`}
                scrollEnabled={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.paddingLeft16]}
                renderItem={({ item }) => {
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.marginBottom16]}
                            onPress={() => { _handleSelectedAmount(item.amount) }}>
                            <View style={[Styles.borderWidth2, Styles.borderRadius8, (item.amount == selectedAmt) ? Styles.borderColorBlue : Styles.borderColorLiteLightGrey, Styles.marginRight8, props.chipsViewStyle && props.chipsViewStyle]}>
                                <Text style={[Styles.interMedium, Styles.fontSize14, Styles.lineHeight19, (item.amount == selectedAmt) ? Styles.colorBlue : Styles.colorLiteLightGrey, Styles.paddingHorizontal12, Styles.paddingVertical8, props.chipsTextStyle && props.chipsTextStyle]}>
                                    ₹{' '}
                                    <Text style={[Styles.poppinsRegular]}>
                                        {_amountInWords(item.amount)}
                                    </Text>
                                </Text>
                            </View>
                        </TouchableOpacity>
                    )
                }} />
        </Fragment>
    )
}