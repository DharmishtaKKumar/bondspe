
/*
    File: kyc-summary.js
    Description:  kyc summary screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { useState } from "react";
import { View, Text, Image, SafeAreaView, ScrollView, KeyboardAvoidingView } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual import 
import { CustomHeader } from "../../../Navigator/Tab";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";


export default function KycSummary() {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [apiLoading, setApiLoading] = useState(false);

    const _handleButton = () => {
        navigation.navigate('personalDetails');
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* custom header */}
                    <CustomHeader type={1}
                        label={"Account setup"} />

                    <View style={[Styles.marginTop22, Styles.row, Styles.backgroundColorSmokeWhite]}>

                        <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorBlack, Styles.marginLeft20, Styles.width206, Styles.alignItemsCenter, Styles.alignSelfCenter, Styles.marginRight44]}>
                            Things to keep in mind when opening an account.
                        </Text>
                        <Image
                            source={require("../../../Assets/images/bulb.png")}
                            style={[Styles.Width78, Styles.height74, Styles.marginRight16]} />
                    </View>

                    <View style={[Styles.margin16, Styles.backgroundColorDarkViolet, Styles.borderRadius16]}>
                        <View style={[Styles.row, Styles.padding16]}>
                            <Icon name={'user-edit'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK}
                                style={[Styles.backgroundColorDarkishViolet, Styles.padding10, Styles.borderRadius10, Styles.marginRight8]} />
                            <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorBlack, Styles.textAlignCenter, Styles.alignSelfCenter]}>
                                Invest in 6 simple steps
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.backgroundColorDarkishViolet, Styles.paddingHorizontal8, Styles.borderRadius6, Styles.marginRight8]}>
                                1
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack, Styles.textAlignCenter, Styles.alignSelfCenter]}>
                                Email verification & personal details
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.backgroundColorDarkishViolet, Styles.paddingHorizontal8, Styles.borderRadius6, Styles.marginRight8]}>
                                2
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack, Styles.textAlignCenter, Styles.alignSelfCenter]}>
                                Address details
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.backgroundColorDarkishViolet, Styles.paddingHorizontal8, Styles.borderRadius6, Styles.marginRight8]}>
                                3
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack, Styles.textAlignCenter, Styles.alignSelfCenter]}>
                                Bank verification
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack, Styles.backgroundColorDarkishViolet, Styles.paddingHorizontal8, Styles.borderRadius6, Styles.marginRight8]}>
                                4
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack, Styles.textAlignCenter, Styles.alignSelfCenter]}>
                                Nominee addition
                            </Text>
                        </View>
                    </View>

                    <View style={[Styles.marginHorizontal16, Styles.paddingBottom16, Styles.marginBottom86, Styles.paddingHorizontal16, Styles.backgroundColorSkyBlue, Styles.borderRadius16]}>

                        <View style={[Styles.paddingVertical16, Styles.row]}>
                            <Icon name={'task-square'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK}
                                style={[Styles.backgroundColorDarkishSkublue, Styles.padding10, Styles.borderRadius10, Styles.marginRight8]} />
                            <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsSemiBold, Styles.colorBlack, Styles.textAlignCenter, Styles.alignSelfCenter]}>
                                Checklist
                            </Text>
                        </View>

                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                            Details below are needed for a smooth account opening process.
                        </Text>

                        <View style={[Styles.row, Styles.paddingTop16]}>
                            <Icon name={'bullet'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK} />
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                Email account logged in for OTP verification.
                            </Text>
                        </View>
                        <View style={[Styles.row, Styles.paddingTop8]}>
                            <Icon name={'bullet'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK} />
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                Income details.
                            </Text>
                        </View>
                        <View style={[Styles.row, Styles.paddingTop8, Styles.marginRight16]}>
                            <Icon name={'bullet'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK} />
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                Permanent and correspondence address.
                            </Text>
                        </View>
                        <View style={[Styles.row, Styles.paddingTop8]}>
                            <Icon name={'bullet'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK} />
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                Bank details such as account number,account type, and IFSC.
                            </Text>
                        </View>
                        <View style={[Styles.row, Styles.paddingTop8]}>
                            <Icon name={'bullet'}
                                size={CONSTANTS.Width24}
                                color={COLORS.BLACK} />
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                Nominee name, relation, age and allocation percentage.
                            </Text>
                        </View>
                    </View>
                </ScrollView>

                <View style={[ Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                    <PrimaryButton label={'Continue'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={() => _handleButton()} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}