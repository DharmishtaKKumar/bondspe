/*
    File: fetch-aadhaar.js
    Description:  fetch aadhaar details screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo, useCallback } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Image, Text, Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

// manual imports 
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { KYCStepProgressCard } from '../../Components/Cards';
import { SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Service } from '../../../Service';
import { _getSignupProgress } from '../../../Helper';
import { Store } from '../../../Store';

export default function FetchAadhaar(props) {

    //use navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    //useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    //useState variables
    const [isKycComplaint, setKycComplaint] = useState(props.route.params.status);
    const [apiLoading, setApiLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState(false);

    // Callback  - initial_callback on screen_focused
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _getSignupProgress();
        })
        return subscribe;
    }, [isFocused]);

    // handling the verified digilocker text and primary button enable
    useEffect(() => {
        if (SIGNUP_PROGRESS_DATA.is_identity_verified == true) {
            setSuccessMsg(true);
            if (isKycComplaint || SIGNUP_PROGRESS_DATA?.kyc_data?.bank_details.length > 0) {
                navigation.replace('authBankDetails');
            } else {
                navigation.replace('addBankAuth');
            }
        }
    }, [successMsg, SIGNUP_PROGRESS_DATA]);


    const _handleBack = () => {
        navigation.replace('reviewDetails');
    }

    //  API - to get the digilocker
    async function _fetchDetails() {
        setApiLoading(true);
        let is_get = "true";
        let api = "kyc/get-aadhaar";
        try {
            let response = await Service(is_get, api, null, undefined, true);
            console.log(api, 'response |', response);

            if (response.status_code == 200) {
                if (response.data.status == 'SUCCESSFUL') {
                    Toast.show({ type: 'success', text1: response.message });
                } else {
                    navigation.navigate('webviewAuth', { url: response.data.redirect_url, type: 5 });
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            // console.log('api error', error)
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <View style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                <CustomHeader type={1}
                    isV2={true}
                    onBack={_handleBack}
                    label={""} />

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

                        {
                            (successMsg == true) &&
                            <View style={[Styles.paddingTop16, Styles.row]}>
                                <Text style={[Styles.fontSize14, Styles.lineHeight18, Styles.poppinsMedium, Styles.colorDarkGreen]}>
                                    Aadhaar fetched successfully
                                </Text>
                                <Icon name={'valid-check'}
                                    color={COLORS.DARK_GREEN}
                                    size={CONSTANTS.Width16}
                                    style={[Styles.paddingLeft8]} />
                            </View>
                        }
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
            </View>
        </SafeAreaView>
    )
}