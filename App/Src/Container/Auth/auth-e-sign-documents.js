/*
    File: auth-e-sign-documents.js
    Description: auth flow e-sign screen
    Author URL: https://evoqins.com
    Integration: react-native-webview
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import WebView from 'react-native-webview';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';
import { FileSelector } from '../../Components/FormElement';
import { KYCStatusModal } from '../../Components/Modal';

export default function AuthESignDocuments(props) {

    // navigation variables
    const navigation = useNavigation();

    // refference variables
    const webViewRef = useRef();

    // useState variables
    const [webUrl, setWebUrl] = useState(props.route.params?.url);
    const [aggreeTerms, setAggreeTerms] = useState(false);
    const [failureMessage, setFailureMessage] = useState('');
    const [esignStatus, setEsignStatus] = useState(null);
    const [showKYCStatus, setShowKYCStatus] = useState(false);

    const _handleTerms = () => {
        //
    }

    // handle kyc status modal
    function _handleKycModal() {
        setShowKYCStatus(false);
    }

    // Function - handle the modal
    const _showModal = (status) => {
        if (status == 'SUCCESS') {

        } else {
            setEsignStatus(false);
            setShowKYCStatus(true);
        }
    }

    // API - saving documents
    const _handlePrimaryButton = async () => {
        navigation.navigate('mandatory-investments-info');
    }

    const _handleBack = () => {
        navigation.replace('nomineeDetailAuth', {
            is_kyc_compliant: isKycComplaint
        });
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* custom header */}
                <CustomHeader type={1}
                    isV2={true}
                    onBack={_handleBack}
                    label={"E- Sign Documents"} />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    showsVerticalScrollIndicator={false}>

                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom16]}>
                        <KYCStepProgressCard totalStep={4}
                            currentStep={4} />
                    </View>

                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.colorBlue]}>
                            Your account opening agreement has been created. Please e-sign it by clicking the button below.
                        </Text>
                    </View>

                    <WebView style={[Styles.backgroundColorWhite, Styles.height336]}
                        source={{ uri: webUrl }}
                        ref={webViewRef}
                        renderLoading={true}
                        ignoreSslError={true}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        incognito={true}
                        onNavigationStateChange={async (navState) => {
                            var url = navState.url;
                            let additional_param_status = url.search('&');
                            url = url.split("?");
                            if (additional_param_status != -1) {
                                url = url.length > 1 && url[1].split("&");
                                url_status = url[0];
                                url_status = url_status.split("=")[1];
                            } else {
                                url = url.length > 1 && url[1].split("=");
                                url_status = url.length > 1 && url[1].split("=");
                            };

                            console.log("url_status |||", url_status);
                            if (url.length > 1 && url_status == 'SUCCESS') {
                                setTimeout(() => {
                                    _showModal(url_status);
                                }, 200);
                            } else if (url.length > 1 && url_status == 'FAILURE') {
                                setTimeout(() => {
                                    let url_message = url.length > 1 && url[1].split("=");
                                    url_message = url_message.length > 1 ? decodeURI(url_message[1]) : '';
                                    console.log("esign - ERR ||", url_message);
                                    setFailureMessage(url_message);
                                    _showModal(url_status);
                                }, 1200);
                            }
                        }}
                    />

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => setAggreeTerms(!aggreeTerms)}
                        style={[Styles.row, Styles.alignItemsFlexStart, Styles.paddingHorizontal16, Styles.marginTop16]}>
                        <Icon name={aggreeTerms == true ? 'box-check' : 'box-uncheck'}
                            size={CONSTANTS.Width24}
                            color={COLORS.BLUE}
                            style={[Styles.marginRight8]} />
                        <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.poppinsMedium, Styles.colorBlack, Styles.flexOne]}>
                            I agree to the Index Funds Sahi Hai <Text style={[Styles.colorBlue, Styles.underLine]} onPress={() => _handleTerms()}>terms and conditions.</Text> Also, I assure that I will read KIM & SID of funds before investments.
                        </Text>
                    </TouchableOpacity>
                </ScrollView>

                <View style={[Styles.padding16]}>
                    <PrimaryButton label={'E- Sign Document'}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _handlePrimaryButton()} />
                </View>
            </KeyboardAvoidingView>

            {/* kyc status modal */}
            {
                (showKYCStatus) &&
                <KYCStatusModal show={showKYCStatus}
                    status={(esignStatus === true) ? 1 : 2} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={(esignStatus === true) && 'KYC Submitted'}
                    description={(esignStatus == true) ? 'The account creation process has been initiated and the process will take 1-3 business days time. We will notify over mail once it is completed.' : failureMessage}
                    onSelect={_handleKycModal} />
            }
        </SafeAreaView>
    )
}