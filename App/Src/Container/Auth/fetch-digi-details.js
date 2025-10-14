/* File : fetch-digi-details.js
 * Description : page to fetch the details from digi locker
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

export default function FetchDigiDetails(props) {

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [accessToken, setAccessToken] = useState(props.route.params?.access_token);
    const [UIStatus, setUIStatus] = useState(1);
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        if (isFocused) {
            if (props.route.params?.status == true) {
                _getFetchedDetails();
            }
        }
    }, [isFocused]);

    // Function - udpating details
    const _updateDetails = () => {
        navigation.navigate('authPersonalDetails');
    }

    // Function - handling prinmary button
    const _handleContinue = () => {
        navigation.navigate('authNomineeDetails');
    }

    // API - initiating digilocker session
    const _fetchDetails = async () => {
        setApiLoading(true);
        let is_get = true;
        let api = "kyc/digilocker-session";
        let params = null

        try {
            let response = await Service(is_get, api, params, accessToken);
            console.log(api, 'response |', response);

            if (response.status_code == 200) {
                navigation.navigate('webview', { url: response.data?.authorizationUrl, type: 6 });
                // if (response.data.status == 'SUCCESSFUL') {
                //     Toast.show({ type: 'success', text1: response.message });
                // } else {
                //     navigation.navigate('webview', { url: response.data.redirect_url, type: 5 });
                // }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            // console.log('api error', error)
        }
        // setUIStatus(2);
        // setTimeout(() => {
        //     setUIStatus(3);
        // }, 3000);
    }

    const _getFetchedDetails = async () => {
        //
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
                {
                    UIStatus != 2 && (
                        <CustomHeader type={1}
                            isV2={true}
                            label={UIStatus == 3 ? 'Review your details' : ''} />
                    )
                }

                {

                    // --------------------------------------- UI before fetching the details from digi ---------------------------------------
                    (UIStatus == 1) ?
                        <View style={[Styles.flexOne]}>
                            <View style={[Styles.position, { top: -CONSTANTS.Width24, left: 0, right: 0 }]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight16, Styles.colorBlack, Styles.textAlignCenter]}>
                                    Powered by
                                </Text>

                                <Image source={require('../../../Assets/images/digi-lock.png')}
                                    resizeMode={'contain'}
                                    style={[Styles.width120, Styles.height40, Styles.alignSelfCenter]} />
                            </View>

                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                                <Image source={require('../../../Assets/images/digi.png')}
                                    resizeMode={'contain'}
                                    style={[Styles.width263, Styles.height263, Styles.alignSelfCenter, Styles.marginTop111]} />
                            </ScrollView>

                            <View style={[Styles.padding16]}>
                                <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.padding8, Styles.backgroundColorLightOrange, Styles.borderRadius16, Styles.marginBottom16]}>
                                    <Icon name={'info-circle'}
                                        size={CONSTANTS.Width12}
                                        color={COLORS.GOLDEN_ORANGE}
                                        style={[Styles.marginRight4, Styles.marginTop2]} />

                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorGoldenOrange]}>
                                        Sign in to DigiLocker with your account and give your consent,we’ll safely retrieve your details and proofs for you. If you don’t have a DigiLocker account, please sign up first.
                                    </Text>
                                </View>

                                <PrimaryButton label={"Fetch Details"}
                                    loading={apiLoading}
                                    btnStyle={[Styles.borderRadius10]}
                                    onPress={() => _fetchDetails()} />
                            </View>
                        </View>

                        // --------------------------------------- UI loader while feetching the details ---------------------------------------
                        : (UIStatus == 2) ?
                            <View style={[Styles.flexOne, Styles.spaceBetween, Styles.alignItemsCenter]}>
                                <Image source={require('../../../Assets/images/logo.png')}
                                    resizeMode={'contain'}
                                    style={[Styles.width84, Styles.height75, Styles.marginTop40]} />

                                <Image source={require('../../../Assets/images/spinning-loader.gif')}
                                    resizeMode={'contain'}
                                    style={[Styles.heightWidth40]} />

                                <View style={[Styles.row, Styles.center, Styles.marginBottom16]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize20, Styles.lineHeight22, Styles.colorBlack]}>
                                        Fetching Details
                                    </Text>

                                    <Image source={require('../../../Assets/images/spinning-loader.gif')}
                                        resizeMode={'contain'}
                                        style={[Styles.heightWidth40]} />
                                </View>
                            </View>
                            :

                            // --------------------------------------- UI after fetching the details from digi ---------------------------------------
                            <View style={[Styles.flexOne]}>
                                <ScrollView bounces={false}
                                    overScrollMode={'never'}
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                                    {/* personal info */}
                                    <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, { borderColor: COLORS.SKY_BLUE }]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                            Personal Information
                                        </Text>

                                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                            <CardItem label={'Full Name'}
                                                value={'John Honai'}
                                                type={1} />
                                            <CardItem label={'Date of birth'}
                                                value={'19-03-2001'}
                                                type={2} />
                                        </View>

                                        <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                            <CardItem label={'Gender'}
                                                value={'Male'}
                                                type={1} />
                                            <CardItem label={'Marital Status'}
                                                value={'Single'}
                                                type={2} />
                                        </View>
                                    </View>

                                    <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, { borderColor: COLORS.SKY_BLUE }]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                            Nationality, Tax & Source
                                        </Text>

                                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                            <CardItem label={'Indian Citizen'}
                                                value={'Yes'}
                                                type={1} />
                                            <CardItem label={'Foreign Tax Residency?'}
                                                value={'No'}
                                                type={2} />
                                        </View>

                                        <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                            <CardItem label={'Occupation'}
                                                value={'Private Sector'}
                                                type={1} />
                                            <CardItem label={'Source of income'}
                                                value={'Salary'}
                                                type={2} />
                                        </View>

                                        <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                            <CardItem label={'Annual income'}
                                                value={'5L above'}
                                                type={1} />
                                        </View>
                                    </View>

                                    {/* personal info */}
                                    <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, { borderColor: COLORS.SKY_BLUE }]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                            Personal Information
                                        </Text>

                                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                            <CardItem label={'Address'}
                                                value={'123, MG Road, Kochi, Kerala,India,682001'}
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
                }
            </View>
        </SafeAreaView>
    )
}