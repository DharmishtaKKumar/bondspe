/*
    File: amount-chip.js
    Description:  amount chip component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { Fragment } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';


// manual import

import { Styles, CONSTANTS } from '../../../Theme';
import { _amountInWords } from '../../../Helper';



export default function AmountChip(props) {

    // handle selected amount 
    function _handleSelectedAmount(amount) {
        props.onSelectAmount(amount);
    }

    return (
        <Fragment>
            <FlatList data={props.data}
                bounces={false}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                overScrollMode={'never'}
                keyExtractor={(item, i) => `key-${i}`}
                scrollEnabled={false}
                style={[Styles.paddingLeft16]}
                renderItem={({ item }) => {
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.marginBottom16]}
                            onPress={() => { _handleSelectedAmount(item.amount) }}>
                            <View style={[Styles.borderWidth2, Styles.borderRadius8, Styles.borderColorBlue, Styles.marginRight8]}>
                                <Text style={[Styles.InterMedium, Styles.fontSize14, Styles.lineHeight19, Styles.colorBlue, Styles.paddingHorizontal12, Styles.paddingVertical8]}>
                                    ₹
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