

/* File : detail.js
 * Description : basket-detail screen file
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, ScrollView } from "react-native";



// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { SectionTitle } from "../../Components/FormElement";
import { ProgressBarCard } from "../../Components/Cards";

// demo data
const DEMO_DATA = [
    {
        id: 1,
        label: 'Large cap',
        allocation: '45%',
        colour: '#1C359F'
    },
    {
        id: 2,
        label: 'Mid cap',
        allocation: '25%',
        colour: '#8B9EEB'
    },
    {
        id: 3,
        label: 'Small cap',
        allocation: '15%',
        colour: '#C5CEF5'
    },
    {
        id: 4,
        label: 'Other',
        allocation: '15%',
        colour: '#D6DDFB'
    }
];

// fund allocation data
const FUND_ALLOCATION_DATA = [
    {
        id: 1,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
    {
        id: 2,
        fundName: 'Union Flex Cap Fund Direct Growth',
        allocation: '25%',
        amount: '25000'
    },
    {
        id: 3,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '15%',
        amount: '15000'
    },
    {
        id: 4,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
    {
        id: 5,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
]

export default function Detail() {

    // useState variable
    const [apiLoading, setApiLoading] = useState(false);

    // handle invest now
    function _handleInvestNow() {
        console.log('this is handle now button');
    }

    // handle fund detail
    function _handleFundDetail(data) {
        // navigation.navigate('fundDetail', { data: data, status: true });

    }
    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Invest in Smart Beta"} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
                keyboardShouldPersistTaps={'always'}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* title */}
                    

                    {/* Progress Bar */}
                    <View style={[Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginHorizontal16]}>
                        <ProgressBarCard data={DEMO_DATA}
                            type={2}
                            enableHorizontalMargin={true} />
                    </View>

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop24]}
                        title={'Mutual funds & allocations'} />

                    <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.marginHorizontal16]}>
                        <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, Styles.paddingVertical16]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, { flex: 6 }]}>
                                Fund name
                            </Text>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.textAlignCenter, { flex: 3 }]}>
                                Allocation
                            </Text>
                        </View>

                        <FlatList data={FUND_ALLOCATION_DATA}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item }) => {

                                return (
                                    <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, Styles.marginBottom16]}>
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => { _handleFundDetail(item) }}
                                            style={{ flex: 6 }}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack,]}>
                                                {item.fundName}
                                            </Text>
                                        </TouchableOpacity>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.textAlignCenter, { flex: 3 }]}>
                                            {item.allocation}
                                        </Text>
                                    </View>
                                )
                            }} />

                    </View>

                    {/* invest now button */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginVertical32]}>
                        <PrimaryButton label={"Invest Now"}
                            loading={apiLoading}
                            onPress={_handleInvestNow} />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}