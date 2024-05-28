
/*
    File: fetch-aadhaar.js
    Description:  fetch aadhaar details screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo, useCallback } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Image, Text, Platform } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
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

export default function FetchAadhaar(props) {

    //use navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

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
        // console.log('SIGNUP_PROGRESS_DATA.kyc_data.status', SIGNUP_PROGRESS_DATA.kyc_data.status);
        console.log('SIGNUP_PROGRESS_DATA -==>', SIGNUP_PROGRESS_DATA.is_identity_verified);
        if (SIGNUP_PROGRESS_DATA.is_identity_verified == true) {
            setSuccessMsg(true);
        }
    }, [successMsg, SIGNUP_PROGRESS_DATA]);


    //handling digilocker
    const _handleDigi = () => {
        _digiLock();
    }

    //handling save button
    async function _handleSave() {
        let updateSignup = await _getSignupProgress();
        console.log('updateSignup', JSON.stringify(updateSignup));
        navigation.replace('addressDetail', {
            status: isKycComplaint
        });
    }


    //  API - to get the digilocker
    async function _digiLock() {
        setApiLoading(true);
        let is_get = "true";
        let api = "kyc/get-aadhaar";
        try {
            let response = await Service(is_get, api);
            // console.log('response===>', response);
            if (response.status_code == 200) {
                if (response.data.status == 'SUCCESSFUL') {
                    Toast.show({ type: 'success', text1: response.message });
                } else {
                    navigation.navigate('webview', { url: response.data.redirect_url, type: 5 });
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
                showsVerticalScrollIndicator={false}>

                {/* step bar */}
                <View style={[Styles.paddingHorizontal16, Styles.marginTop4]}>
                    <KYCStepProgressCard totalStep={(isKycComplaint == true) ? 5 : 7}
                        currentStep={3} />
                </View>

                <View style={[Styles.marginTop16]}>
                    <SectionTitle title={'Fetch Aadhaar'} />
                </View>

                <View style={[Styles.paddingHorizontal16, Styles.marginTopMinus8]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                        Fetch Aadhaar from Digilocker*
                    </Text>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        disabled={(successMsg == true) ? true : false}
                        style={[Styles.marginTop16, Styles.paddingVertical12, Styles.borderRadius24, Styles.borderWidth1, Styles.backgroundColorChinesBlue, Styles.borderColorBlue]}
                        onPress={() => _handleDigi()}>
                        <Image source={require("../../../Assets/images/digi-lock.png")}
                            resizeMode='contain'
                            style={[Styles.width115, Styles.height28, Styles.alignSelfCenter]} />
                    </TouchableOpacity>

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

                </View>

            </ScrollView>

            {/* save and continue button */}
            <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.marginTop8, (successMsg == false) && Styles.opacity50]}>
                <PrimaryButton label={'Save & continue'}
                    loading={(successMsg == true) && apiLoading}
                    isDisabled={(successMsg == true) ? false : true}
                    onPress={_handleSave} />
            </View>

        </SafeAreaView>
    )
}