
/*
    File: nominees.js
    Description:  nominees screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React from 'react';
import { Text, View, KeyboardAvoidingView, SafeAreaView, TouchableOpacity } from 'react-native';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";

const nomineeDetail = [
    {
        id: 1,
        name: 'Deepa',
        allocation: '50%'
    },
    {
        id: 2,
        name: 'Rekha',
        allocation: '50%'
    }
];

export default function Nominees() {
    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* custom header */}
                <CustomHeader type={1}
                    label={"Nominee"} />

                <View style={[Styles.paddingTop28, Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween]}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                        Nominee details
                    </Text>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.column, Styles.paddingTop6]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                            Edit
                        </Text>
                        <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                    </TouchableOpacity>
                </View>

                {
                    nomineeDetail.map((item, index) => {
                        return (
                            <View key={index}>
                                <View style={[Styles.marginHorizontal16, Styles.marginTop16, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorDarkBlue]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Nominee name
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {item.name}
                                    </Text>

                                    <View style={[Styles.row, Styles.paddingTop16, Styles.spaceBetween]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                            Allocation%
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            {item.allocation}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        )
                    })
                }
        </KeyboardAvoidingView>
        </SafeAreaView >
    )

}
