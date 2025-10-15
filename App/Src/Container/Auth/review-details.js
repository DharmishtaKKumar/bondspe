/* File : review-details.js
 * Description : page to review details
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking, Image } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { PrimaryButton } from '../../Components/Button';
import { Service } from '../../../Service';
import { ActivityIndicators } from '../../Components/Activity-Indicator';

export default function ReviewDetails(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [accessToken, setAccessToken] = useState(props.route.params?.access_token);
    const [isKycComplaint, setIsKycComplaint] = useState(props.route.params?.is_kyc_compliant);
    const [screenLoading, setScreenLoading] = useState(true);
    const [personalInfo, setPersonalInfo] = useState({});
    const [addressInfo, setAddressInfo] = useState({});

    useEffect(() => {
        _getDetails();
    }, []);

    // Function - udpating details
    const _updateDetails = () => {
        navigation.navigate('authPersonalDetails', {
            access_token: accessToken,
            is_kyc_compliant: isKycComplaint
        });
    }

    // Function - handling prinmary button
    const _handleContinue = () => {
        // navigation.navigate('authBankDetails', {
        navigation.navigate('authPersonalDetails', {
            access_token: accessToken,
            is_kyc_compliant: isKycComplaint
        });
    }

    // API - getting details
    const _getDetails = async () => {
        let api = 'kyc/personal-details';
        let get = true;
        let params = null;

        try {
            let response = await Service(get, api, params, accessToken, true);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setPersonalInfo(response.data?.personal_data);
                setAddressInfo(response.data?.address);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error)
        }
    }

    // Inline component - card Item
    const CardItem = (item_prop) => {
        return (
            <View style={[Styles.marginTop16]}>
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey, Styles.marginBottom8, item_prop.type == 1 ? [Styles.textAlignLeft] : [Styles.textAlignRight]]}>
                    {item_prop.label}
                </Text>
                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack, item_prop.type == 1 ? [Styles.textAlignLeft] : [Styles.textAlignRight]]}>
                    {item_prop.value}
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <View style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* custom header */}
                <CustomHeader type={1}
                    isV2={true}
                    label={'Review your details'} />

                {
                    (screenLoading == true) ? (
                        <ActivityIndicators />
                    ) : (
                        <View style={[Styles.flexOne]}>
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                                {/* personal info */}
                                <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, Styles.marginBottom16, { borderColor: COLORS.SKY_BLUE }]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                        Personal Information
                                    </Text>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                        <CardItem label={'Full Name'}
                                            value={personalInfo?.name ?? '-'}
                                            type={1} />
                                        <CardItem label={'Date of birth'}
                                            value={personalInfo?.dob ?? '-'}
                                            type={2} />
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                        <CardItem label={'Gender'}
                                            value={personalInfo?.gender ?? '-'}
                                            type={1} />
                                        <CardItem label={'Marital Status'}
                                            value={personalInfo?.marital_status ?? '-'}
                                            type={2} />
                                    </View>
                                </View>

                                {/* nationality info */}
                                <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, Styles.marginBottom16, { borderColor: COLORS.SKY_BLUE }]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                        Nationality, Tax & Source
                                    </Text>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                        <CardItem label={'Indian Citizen'}
                                            value={personalInfo?.is_indian_citizen == true ? 'Yes' : 'No'}
                                            type={1} />
                                        <CardItem label={'Foreign Tax Residency?'}
                                            value={personalInfo?.foreign_tax_residence == true ? 'Yes' : 'No'}
                                            type={2} />
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                        <CardItem label={'Occupation'}
                                            value={personalInfo?.occupation ?? '-'}
                                            type={1} />
                                        <CardItem label={'Source of income'}
                                            value={personalInfo?.income_source ?? '-'}
                                            type={2} />
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                        <CardItem label={'Annual income'}
                                            value={personalInfo?.annual_income ?? '-'}
                                            type={1} />
                                    </View>
                                </View>

                                {/* parents details */}
                                <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, Styles.marginBottom16, { borderColor: COLORS.SKY_BLUE }]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                        Parents Details
                                    </Text>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                        <CardItem label={'Fathers name'}
                                            value={personalInfo?.father_name ?? '-'}
                                            type={1} />
                                        <CardItem label={'Mother name'}
                                            value={personalInfo?.mother_name ?? '-'}
                                            type={2} />
                                    </View>
                                </View>

                                {/* personal info */}
                                <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, { borderColor: COLORS.SKY_BLUE }]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                        Personal Information
                                    </Text>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                        <CardItem label={'Address'}
                                            value={`${addressInfo?.permanent_address?.address_line1 ?? ''}, ${addressInfo?.permanent_address?.address_line2 ?? ''}, ${addressInfo?.permanent_address?.city ?? ''} ${addressInfo?.permanent_address?.state_name ?? ''}, ${addressInfo?.permanent_address?.country_name ?? ''}, ${addressInfo?.permanent_address?.pincode}`}
                                            type={1} />
                                    </View>
                                </View>
                            </ScrollView>

                            {/* get started button */}
                            <View style={[Styles.padding16]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _updateDetails()}
                                    style={[Styles.row, Styles.center, Styles.borderBottomWidth1, Styles.dottedBorder, Styles.marginBottom24, Styles.alignSelfCenter, { borderBottomColor: COLORS.BLUE }]}>
                                    <Icon name={'edit'}
                                        size={CONSTANTS.Width12}
                                        color={COLORS.BLUE}
                                        style={[Styles.marginRight4]} />

                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlue]}>
                                        Update details
                                    </Text>
                                </TouchableOpacity>

                                <PrimaryButton label={"Continue"}
                                    loading={false}
                                    btnStyle={[Styles.borderRadius10]}
                                    onPress={() => _handleContinue()} />
                            </View>
                        </View>
                    )
                }
            </View>
        </SafeAreaView>
    )
}