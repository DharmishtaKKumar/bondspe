
/*
    File: kyc-summary.js
    Description:  kyc summary screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React from "react";
import { View, Text, Image, SafeAreaView, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual import 
import { CustomHeader } from "../../../Navigator/Tab";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";


const STEP_DATA = [
    {
        id: 1,
        label: 'Email verification & personal details dksddskj'
    },
    {
        id: 2,
        label: 'Address details'
    },
    {
        id: 3,
        label: 'Bank verification'
    },
    {
        id: 4,
        label: 'Nominee addition'
    },
]

const CHECKLIST_DATA = [
    {
        id: 1,
        label: 'Email account logged in for OTP verification.'
    },
    {
        id: 2,
        label: 'Income details'
    },
    {
        id: 3,
        label: 'Permanent and correspondence address.'
    },
    {
        id: 4,
        label: 'Bank details such as account number, account type, and IFSC.'
    },
    {
        id: 5,
        label: 'Nominee name, relation, age and allocation percentage.'
    }
]


export default function KycSummary() {

    // navigation declaration
    const navigation = useNavigation();


    // handel continue button
    function _handleContinue() {
        navigation.navigate('personalDetails');
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account setup"} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                style={[Styles.flexOne]}
                showsVerticalScrollIndicator={false}>

                {/* step header card */}
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4, Styles.paddingLeft19, Styles.paddingRight16,
                Styles.backgroundColorSmokeWhite]}>
                    <Text style={[Styles.width207, Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                        Things to keep in mind when opening an account.
                    </Text>
                    <Image
                        source={require("../../../Assets/images/bulb.png")}
                        resizeMode="contain"
                        style={[Styles.Width78, Styles.height74, Styles.marginLeft40]} />
                </View>

                {/* step card */}
                <View style={[Styles.margin16, Styles.borderRadius16, Styles.backgroundColorDarkViolet]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16]}>
                        <View style={[Styles.heightWidth44, Styles.center, Styles.marginRight8, Styles.borderRadius8,
                        Styles.backgroundColorDarkishViolet,]}>
                            <Icon name={'user-edit'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK} />
                        </View>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight20, Styles.colorBlack]}>
                            Invest in 6 simple steps
                        </Text>
                    </View>

                    {
                        STEP_DATA.map((item, index) => {
                            return (
                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                                    <View style={[Styles.heightWidth24, Styles.center, Styles.backgroundColorDarkishViolet, Styles.borderRadius6, Styles.marginRight8]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                            {item.id}
                                        </Text>
                                    </View>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}
                                        numberOfLines={1}>
                                        {item.label}
                                    </Text>
                                </View>
                            )
                        })
                    }
                </View>

                {/* checklist card */}
                <View style={[Styles.marginHorizontal16, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSkyBlue]}>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <View style={[Styles.heightWidth44, Styles.center, Styles.marginRight8, Styles.borderRadius8,
                        Styles.backgroundColorDarkishSkyblue,]}>
                            <Icon name={'task-square'}
                                size={CONSTANTS.Width22}
                                color={COLORS.BLACK} />
                        </View>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight20, Styles.colorBlack]}>
                            Checklist
                        </Text>
                    </View>

                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLightBlack,
                    Styles.paddingVertical16]}>
                        Details below are needed for a smooth account opening process.
                    </Text>

                    {
                        CHECKLIST_DATA.map((item, index) => {
                            return (
                                <View style={[Styles.row, (CHECKLIST_DATA.length - 1 != index) && Styles.paddingBottom8]}>
                                    <View style={[Styles.heightWidth24, Styles.center, Styles.marginRight4]}>
                                        <Icon name={'bullet'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.BLACK} />
                                    </View>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.width270]}>
                                        {item.label}
                                    </Text>
                                </View>
                            )
                        })
                    }
                </View>

                {/* continue button */}
                <View style={[Styles.paddingHorizontal16, Styles.marginTop86, Styles.marginBottom14]}>
                    <PrimaryButton label={'Continue'}
                        loading={null}
                        isDisabled={false}
                        onPress={_handleContinue} />
                </View>

            </ScrollView>

        </SafeAreaView>
    )
}