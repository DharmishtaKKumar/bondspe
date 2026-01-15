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
import { ActivityIndicators, IFSHIndicator } from '../../Components/Activity-Indicator';
import { Store } from '../../../Store';
import { _getSignupProgress } from '../../../Helper';
import { ImagePreviewModal } from '../../Components/Modal';

export default function ReviewDetails(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [isKycComplaint, setIsKycComplaint] = useState(Store.getState().Reducer.SIGNUP_PROGRESS_DATA.kyc_data?.is_kyc_compliant);
    const [screenLoading, setScreenLoading] = useState(true);
    const [KYCData, setKYCData] = useState({});
    const [showPreviewModal, setShowPreviewModal] = useState(false);
    const [imageUrl, setImageUrl] = useState('');

    useEffect(() => {
        _getDetails();
    }, []);

    // Function - udpating details
    const _updateDetails = () => {
        navigation.replace('authPersonalDetails');
    }

    // Function - handling prinmary button
    const _handleContinue = () => {
        let signup_progress = Store.getState().Reducer.SIGNUP_PROGRESS_DATA;
        console.log('signup_progress |', JSON.stringify(signup_progress));

        if (isKycComplaint == false) {
            if (signup_progress?.is_identity_verified == false) {
                navigation.replace('fetch-aadhaar-auth', {
                    status: isKycComplaint
                });
            } else {
                if (signup_progress?.kyc_data?.bank_details.length > 0 || true) { // true for matching navigation
                    navigation.replace('authBankDetails');
                } else {
                    navigation.replace('addBankAuth');
                }
            }
        } else {
            if (signup_progress?.kyc_data?.bank_details.length > 0 || true) { // true for matching navigation
                navigation.replace('authBankDetails');
            } else {
                navigation.replace('addBankAuth');
            }
        }
    }

    // Function - previewing the images
    const _previewImage = (type) => {
        if (type == 1) {
            setImageUrl(KYCData?.identity_proof_url);
        } else if (type == 2) {
            setImageUrl(KYCData?.signature_proof_url);
        } else if (type == 3) {
            setImageUrl(KYCData?.photo_proof_url);
        }
        setShowPreviewModal(true);
    }

    // API - getting details
    const _getDetails = async () => {
        let kyc_data = Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data;
        console.log('kyc_data |', kyc_data);

        setKYCData(kyc_data);
        setScreenLoading(false);
    }

    // Inline component - card Item
    const CardItem = (item_prop) => {
        return (
            <View style={[Styles.marginTop16]}>
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey, Styles.marginBottom8, item_prop.type == 1 ? [Styles.textAlignLeft] : [Styles.textAlignRight]]}>
                    {item_prop.label}
                </Text>
                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack, item_prop.type == 1 ? [Styles.textAlignLeft] : [Styles.textAlignRight], item_prop.isValueLink && [Styles.underLine, Styles.colorBlue]]}
                    onPress={() => item_prop.onPressValue && item_prop.onPressValue()}>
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
                    (!screenLoading) && (
                        <CustomHeader type={1}
                            isV2={true}
                            isHideIcon
                            label={'Review your details'} />
                    )
                }

                {
                    (screenLoading == true) ? (
                        <IFSHIndicator type={2} />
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
                                            value={KYCData?.name ?? '-'}
                                            type={1} />
                                        <CardItem label={'Date of birth'}
                                            value={KYCData?.dob ?? '-'}
                                            type={2} />
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                        <CardItem label={'Gender'}
                                            value={KYCData?.gender ?? '-'}
                                            type={1} />
                                        <CardItem label={'Marital Status'}
                                            value={KYCData?.marital_status ?? '-'}
                                            type={2} />
                                    </View>
                                </View>

                                {/* nationality info */}
                                <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, Styles.marginBottom16, { borderColor: COLORS.SKY_BLUE }]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                        Nationality, Tax & Source
                                    </Text>

                                    {
                                        (KYCData?.is_nri == true) && (
                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                                <CardItem label={'Indian Citizen'}
                                                    value={KYCData?.is_indian_citizen == true ? 'Yes' : 'No'}
                                                    type={1} />
                                                <CardItem label={'Foreign Tax Residency?'}
                                                    value={KYCData?.is_indian_tax_payer == false ? 'Yes' : 'No'}
                                                    type={2} />
                                            </View>
                                        )
                                    }

                                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                        <CardItem label={'Occupation'}
                                            value={KYCData?.occupation ?? '-'}
                                            type={1} />
                                        <CardItem label={'Source of income'}
                                            value={KYCData?.income_source ?? '-'}
                                            type={2} />
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                        <CardItem label={'Annual income'}
                                            value={KYCData?.anual_income ?? '-'}
                                            type={1} />
                                    </View>
                                </View>

                                {/* parents details */}
                                {
                                    (!isKycComplaint) && (
                                        <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, Styles.marginBottom16, { borderColor: COLORS.SKY_BLUE }]}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                                Parents Details
                                            </Text>

                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                                <CardItem label={'Fathers name'}
                                                    value={KYCData?.father_name ?? '-'}
                                                    type={1} />
                                                <CardItem label={'Mother name'}
                                                    value={KYCData?.mother_name ?? '-'}
                                                    type={2} />
                                            </View>

                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop16]}>
                                                Uploaded documents
                                            </Text>

                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                                <CardItem label={'Pan card'}
                                                    value={'View preview'}
                                                    isValueLink={true}
                                                    onPressValue={() => _previewImage(1)}
                                                    type={1} />
                                                <CardItem label={'Signature'}
                                                    value={'View preview'}
                                                    isValueLink={true}
                                                    onPressValue={() => _previewImage(2)}
                                                    type={2} />
                                            </View>

                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                                <CardItem label={'Image'}
                                                    value={'View preview'}
                                                    isValueLink={true}
                                                    onPressValue={() => _previewImage(2)}
                                                    type={1} />
                                            </View>
                                        </View>
                                    )
                                }

                                {/* personal info */}
                                <View style={[Styles.borderWidth2, Styles.padding16, Styles.borderRadius16, { borderColor: COLORS.SKY_BLUE }]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                        Personal Information
                                    </Text>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                        <CardItem label={'Permanent Address'}
                                            value={`${KYCData?.address?.permanent_address?.address_line1 ? KYCData?.address?.permanent_address?.address_line1 + ',' : ''} ${KYCData?.address?.permanent_address?.address_line2 ? KYCData?.address?.permanent_address?.address_line2 + ',' : ''} ${KYCData?.address?.permanent_address?.city ? KYCData?.address?.permanent_address?.city + ',' : ''} ${KYCData?.address?.permanent_address?.state ? KYCData?.address?.permanent_address?.state + ',' : ''} ${KYCData?.address?.permanent_address?.country ? KYCData?.address?.permanent_address?.country + ',' : ''} ${KYCData?.address?.permanent_address?.pincode ?? ''}`}
                                            type={1} />
                                    </View>

                                    {
                                        (Object.keys(KYCData?.address?.corresponding_address ?? {})?.length > 0) && (
                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop8]}>
                                                <CardItem label={KYCData?.is_nri == true ? 'Overseas Address' : 'Corresponding Address'}
                                                    value={`${KYCData?.address?.corresponding_address?.address_line1 ? KYCData?.address?.corresponding_address?.address_line1 + ',' : ''} ${KYCData?.address?.corresponding_address?.address_line2 ? KYCData?.address?.corresponding_address?.address_line2 + ',' : ''} ${KYCData?.address?.corresponding_address?.city ? KYCData?.address?.corresponding_address?.city + ',' : ''} ${KYCData?.address?.corresponding_address?.state ? KYCData?.address?.corresponding_address?.state + ',' : ''} ${KYCData?.address?.corresponding_address?.country ? KYCData?.address?.corresponding_address?.country + ',' : ''} ${KYCData?.address?.corresponding_address?.pincode ?? ''}`}
                                                    type={1} />
                                            </View>
                                        )
                                    }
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

                        {/* preview modal */}
                        {
                            (showPreviewModal) && (
                                <ImagePreviewModal show={showPreviewModal}
                                    imageUrl={imageUrl}
                                    onClose={() => setShowPreviewModal(false)} />
                            )
                        }
        </SafeAreaView>
    )
}