/*
    File: verify-bank-account.js
    Description: verify your bank account screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native, react-native-toast-message
    Version:V1.1
*/

import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

// manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { FileSelector } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { InfoModal } from '../../Components/Modal';
import { Service } from '../../../Service';
import { Store } from '../../../Store';
import { _getSignupProgress } from '../../../Helper';

const ACCEPTED_DOCUMENTS = [
    'Bank statement',
    'Passbook (front page)',
    'Cancelled cheque'
];

const DOCUMENT_REQUIREMENTS = [
    'Your full name (as per bank records)',
    'Account number',
    'IFSC code'
];

export default function VerifyBankAccount(props) {

    // navigation declaration
    const navigation = useNavigation();

    // flow + user type (onboarding param passed by auth bank screens; absent in manage-bank flow)
    const isOnboarding = props?.route?.params?.is_onboarding == true;
    const isNRI = Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri == true;
    const isKycComplaint = Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.is_kyc_compliant;

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [bankDoc, setBankDoc] = useState('');
    const [bankDocError, setBankDocError] = useState('');
    const [showVerificationPendingModal, setShowVerificationPendingModal] = useState(false);

    // handle file select
    function _handleFileSelect(data, type) {
        setBankDoc(data);
        setBankDocError('');
    }

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    // handle remove doc
    const _handleRemoveDoc = () => {
        setBankDoc('');
    }

    // validate fields
    const _validateFields = () => {
        if (bankDoc.length === 0) {
            setBankDocError('Please upload the required document');
            return false;
        }
        return true;
    }

    // handle continue
    const _handleContinue = () => {
        const is_valid = _validateFields();
        if (is_valid == true) {
            setApiLoading(true);
            _uploadBankDocument();
        }
    }

    // API - upload bank verification document
    async function _uploadBankDocument() {
        let is_get = false;
        let api = 'kyc/add-bank-proof';
        let params = {
            bank_id: null,
            bank_proof_url: bankDoc,
        }
        try {
            let response = await Service(is_get, api, params, undefined, 'v3');
            console.log(api, 'response |', response, params);
            
            if (response.status_code == 200) {
                if (isOnboarding == true && isNRI == true) {
                    // Onboarding + NRI: proof captured, continue to nominee
                    setApiLoading(false);
                    await _getSignupProgress();
                    navigation.replace('nomineeDetailAuth', {
                        is_kyc_compliant: isKycComplaint
                    });
                    return;
                }
                // Onboarding RI & manage-bank (RI/NRI): block with pending modal
                setShowVerificationPendingModal(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            setApiLoading(false);
        }
    }

    // close modal and route user back to home
    const _handleGoToHome = () => {
        setShowVerificationPendingModal(false);
        navigation.popToTop();
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={'Verify your bank account'} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom24, Styles.marginHorizontal16]}
                    showsVerticalScrollIndicator={false}>

                    {/* warning banner */}
                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.padding8, Styles.borderRadius16, { backgroundColor: '#FFE8E5' }]}>
                        <Icon name={'info-circle'}
                            size={CONSTANTS.Width16}
                            color={COLORS.BLACK}
                            style={[Styles.marginRight8, Styles.marginTop2]} />
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.flexOne, Styles.colorBlack]}>
                            We couldn’t verify your bank account. Please upload a valid document to complete verification.
                        </Text>
                    </View>

                    {/* upload card */}
                    <View style={[Styles.marginTop16, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>

                        {/* file selector */}
                        <FileSelector label={'Upload bank document'}
                            isV2={true}
                            type={1}
                            docType={'image'}
                            fileName={bankDoc}
                            error={bankDocError}
                            wrapperStyle={[{ paddingHorizontal: 0 }]}
                            onRemoveDoc={_handleRemoveDoc}
                            onToastError={_handleToastError}
                            onSelect={_handleFileSelect} />

                        {/* accepted documents */}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                            Accepted documents
                        </Text>
                        {
                            ACCEPTED_DOCUMENTS.map((item, index) => (
                                <View key={index}
                                    style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8, Styles.paddingLeft8]}>
                                    <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginRight8, { backgroundColor: COLORS.LITE_LIGHT_GREY }]} />
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                                        {item}
                                    </Text>
                                </View>
                            ))
                        }

                        {/* document requirements */}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginTop16]}>
                            Make sure it includes:
                        </Text>
                        {
                            DOCUMENT_REQUIREMENTS.map((item, index) => (
                                <View key={index}
                                    style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8, Styles.paddingLeft8]}>
                                    <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginRight8, { backgroundColor: COLORS.LITE_LIGHT_GREY }]} />
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                                        {item}
                                    </Text>
                                </View>
                            ))
                        }

                        {/* info banner */}
                        <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginTop16, Styles.padding8, Styles.borderRadius12, Styles.backgroundColorLightOrange]}>
                            <Icon name={'info-circle'}
                                size={CONSTANTS.Width16}
                                color={COLORS.DARK_YELLOW}
                                style={[Styles.marginRight8, Styles.marginTop2]} />
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.flexOne, Styles.backgroundColorLightOrange]}>
                                Make sure the document is clear and all details are readable.
                            </Text>
                        </View>
                    </View>
                </ScrollView>

                {/* continue button */}
                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.marginTop8]}>
                    <PrimaryButton label={'Continue'}
                        loading={apiLoading}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={_handleContinue} />
                </View>

                {/* verifying details success modal */}
                {
                    (showVerificationPendingModal) && (
                        <InfoModal show={showVerificationPendingModal}
                            image={require('../../../Assets/images/bank-pending.png')}
                            title={`We’re verifying your details`}
                            description={`This usually takes up to 12 hours. We’ll notify you once it’s complete.`}
                            primaryBtnTxt={'Go to home'}
                            onPrimarySubmit={_handleGoToHome} />
                    )
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}
