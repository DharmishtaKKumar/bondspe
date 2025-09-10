/*
    File: start-investment.js
    Description: auth flow initial investment and mandate creation screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { Chip } from '../../Components/Chip';

export default function StartInvestment(props) {
    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <View style={[Styles.padding16, Styles.marginTop16]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorOrngoonGreen]}>
                        Start Investment
                    </Text>
                </View>

                <View style={[Styles.paddingHorizontal16]}>
                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginTop6, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                        <Image source={require('../../../Assets/images/birla.png')}
                            resizeMode={'contain'}
                            style={[Styles.heightWidth48]} />

                        <View style={[Styles.marginLeft16, Styles.flexOne]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.flexOne]}>
                                Aditya Birla Sun Life Digital India Fund Direct Growth
                            </Text>

                            <View style={[Styles.marginTop8, Styles.rowCenter]}>
                                {
                                    ['Equity', 'Small cap'].map((item, index) => {
                                        return (
                                            <Chip index={index}
                                                name={item}
                                                disabled={true}
                                                viewStyle={[Styles.marginRight8]} />
                                        )
                                    })
                                }
                            </View>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}