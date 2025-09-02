/*
    File: import-fund.js
    Description: import external fund card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

//manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import constants from "../../../Theme/constants";

export default function ImportFundCard(props) {

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={constants.forceInset}>

            <View style={[Styles.borderRadius16, Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginHorizontal16, Styles.marginTop24, Styles.marginBottom16, Styles.backgroundColorHawkesBlue]}>

                <View style={[Styles.Width194]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight18, Styles.colorBlack]}>
                        Import external portfolio
                    </Text>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorLightBlack, Styles.paddingTop4]}>
                        Import & manage your external portfolio in just 5 minutes.
                    </Text>

                    {
                        (props.data.external_portfolio_imported == false) ?

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.borderRadius16, Styles.backgroundColorBlue, Styles.Width90, Styles.height30, Styles.marginTop24]}
                                onPress={props.onPress}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorWhite, Styles.paddingVertical8, Styles.textAlignCenter]}>
                                    Import
                                </Text>
                            </TouchableOpacity>
                        :
                            <>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorBlack, Styles.paddingTop16]}>
                                    Last updated: <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight22]}>{props.data.external_portfolio_imported_on}</Text>
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.borderRadius16, Styles.backgroundColorBlue, Styles.Width90, Styles.height30, Styles.marginTop16, Styles.center]}
                                    onPress={props.onPress}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorWhite, Styles.textAlignCenter]}>
                                        Refresh
                                    </Text>
                                </TouchableOpacity>
                            </>
                    }
                </View>

                <View style={[Styles.marginTopMinus24]}>
                    <Image source={require('../../../Assets/images/cloud_money.png')}
                        resizeMode='contain'
                        style={[Styles.width104, Styles.height84]} />
                </View>
            </View>

        </SafeAreaView>
    )
}