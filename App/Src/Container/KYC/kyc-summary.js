
/*
    File: kyc-summary.js
    Description:  kyc summary screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { useState, useEffect } from "react";
import { View, Text, Image, SafeAreaView, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual import 
import { CustomHeader } from "../../Components/Header";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { PrimaryButton } from "../../Components/Button";
import { Service } from "../../../Service";
import { Store } from "../../../Store";

// step data for kyc
const STEP_DATA_KYC = [
    {
        id: 1,
        label: 'Email verification & personal details'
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

//step data for non kyc
const STEP_DATA_NON_KYC = [
    {
        id: 1,
        label: 'Email verification & personal details'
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
    {
        id: 5,
        label: 'In-person verification'
    },
    {
        id: 6,
        label: 'E-sign'
    }
]

// checklist data
const CHECKLIST_DATA_KYC = [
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


// checklist data
const CHECKLIST_DATA_NON_KYC = [
    {
        id: 1,
        label: 'Email account logged in for OTP verification.'
    },
    {
        id: 2,
        label: 'Your PAN, photo and signature in image format.'
    },
    {
        id: 3,
        label: 'Income details.'
    },
    {
        id: 4,
        label: 'Permanent and correspondence address with proof(voter ID, DL, or utility bills).'
    },
    {
        id: 5,
        label: 'Bank details such as account number, account type, and IFSC with proof (3 months account statements or cancelled cheque )'
    },
    {
        id: 6,
        label: 'Nominee name, relation, age and allocation percentage.'
    }
]



export default function KycSummary(props) {

    // useState variable
    const [is_kyc_complaint, set_is_kyc_complaint] = useState(props.route.params.status);

    // navigation declaration
    const navigation = useNavigation();

    // initial get general data
    useEffect(() => {
        _getSignupProgress();
        _getGeneralData();
    }, []);


    useEffect(() => {
        console.log('this is data', props.route.params.status);
    }, [])
    // handle continue button
    function _handleContinue() {
        navigation.navigate('personalDetails', { status: is_kyc_complaint });
    }

    // API - get general data
    async function _getGeneralData() {
        let is_get = true;
        let api = 'general/get';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            // console.log('state data ::=>', response);
            if (response.status_code == 200) {
                Store.dispatch({ type: 'GENERAL_KYC_INFO', data: response.data });
            }
        } catch (error) {
            console.log('api error')
        }
    }


    //API - get signup progress
    async function _getSignupProgress() {
        let is_get = true;
        let api = 'profile/signup-progress';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                Store.dispatch({ type: 'SINGUP_PROGRESS', data: response.data });
                
            }
        } catch (error) {
            console.log('api error')
        }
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
                    <Image source={require("../../../Assets/images/bulb.png")}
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

                    {/* step list for kyc */}
                    <FlatList data={(is_kyc_complaint == true) ? STEP_DATA_KYC : STEP_DATA_NON_KYC}
                        horizontal={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        contentContainerStyle={[Styles.flexOne]}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                                    <View style={[Styles.heightWidth24, Styles.center, Styles.backgroundColorDarkishViolet, Styles.borderRadius6, Styles.marginRight8]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                            {item.id}
                                        </Text>
                                    </View>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}
                                        numberOfLines={2}>
                                        {item.label}
                                    </Text>
                                </View>
                            )
                        }}
                    />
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

                    <FlatList data={(is_kyc_complaint == true) ? CHECKLIST_DATA_KYC : CHECKLIST_DATA_NON_KYC}
                        horizontal={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        contentContainerStyle={[Styles.flexOne]}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={[Styles.row, (CHECKLIST_DATA_KYC.length - 1 != index) && Styles.paddingBottom8]}>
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
                        }}
                    />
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