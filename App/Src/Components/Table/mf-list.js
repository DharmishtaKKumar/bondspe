/* 
    File: mf-list.js
    Description: mutual funds list screen
    Author URI : https://evoqins.com
    Integration:NA
    Version: V1.1
*/

import React, { Fragment, useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles, CONSTANTS } from '../../../Theme';
import { _formatToRupees } from '../../../Helper';

export default function MFTable(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variable
    const [data, setData] = useState(props.data);

    // set initial data
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // handle fund detail 
    function _handleFundDetail(data) {
        // navigation.navigate('fundDetail', { data: data, status: true });
        navigation.navigate('fundDetail', {
            fundId: data.mf_id
        })
    }
    
    return (
        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingHorizontal16]}>
            <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, Styles.paddingVertical16]}>
                <Text style={[Styles.flexSix, Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack,]}>
                    Fund name
                </Text>
                <Text style={[Styles.flexThree, Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.textAlignCenter]}>
                    Allocation
                </Text>
                {
                    (props.type == 1) &&
                    <Text style={[Styles.flexThree, Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.textAlignCenter]}>
                        Amount
                    </Text>
                }

            </View>

            <FlatList data={data}
                bounces={false}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                horizontal={false}
                overScrollMode={'never'}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item }) => {

                    return (
                        <Fragment>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _handleFundDetail(item)}
                                style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, Styles.marginBottom16]}>
                                <View style={[Styles.flexSix]}>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack,]}>
                                        {(item.fundName) ? item.fundName : item.scheme_name}
                                    </Text>
                                </View>
                                <Text style={[Styles.flexThree, Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.textAlignCenter]}>
                                    {(item.allocation) ? item.allocation : item.percentage}%
                                </Text>
                                {
                                    (props.type == 1) &&
                                    <Text style={[Styles.flexThree, Styles.interMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter]}>
                                        ₹
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack]}>
                                            {_formatToRupees(item.amount)}
                                        </Text>
                                    </Text>
                                }
                            </TouchableOpacity>
                        </Fragment>
                    )
                }} />
        </View>
    )
}
