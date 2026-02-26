/* 
    File: fetch-external-portfolio.js
    Description: intro UI for fetching ecternal portfolio
    Author URI : https://evoqins.com
    Integration: @react-navigation/native, react-native-toast-message, @react-navigation/native
    Version: V1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, TouchableOpacity, StatusBar, ScrollView, Linking } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { useIsFocused } from '@react-navigation/native';
import { SafeAreaView } from "react-native-safe-area-context";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { IFSHIndicator } from "../../Components/Activity-Indicator";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { Service } from "../../../Service";
import { UploadexternalPortfolioQRModal } from "../../Components/Modal";
import { toastConfig } from "../../../Navigator/route";

export default function FetchExternalPortfolio(props) {

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(false);
    const [apiLoading, setApiLoading] = useState(false);
    const [showUploadExternalPortfolioModal, setShowUploadExternalPortfolioModal] = useState(false);

    const [data, setData] = useState(null);

    const _goBack = () => {
        navigation.goBack();
    }

    // API - generating redirection url
    const _handleContinue = async () => {
        let api = 'mf-services/cas/generate';
        let is_get = true;
        let params = null;

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', response);

            if (response.status_code == 200) {
                navigation.navigate('webview', { url: response.data?.redirectUrl, from: 'fetch-external-portfolio', reqId: response.data?.reqId, clientRefNo: response.data?.clientRefNo, title: '  ' });
                // await Linking.openURL(response.data?.redirectUrl);
                // setData(response.data);
                // setTimeout(() => {
                //      setShowUploadExternalPortfolioModal(true);
                // }, 2000);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            console.log('catch error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <CustomHeader type={1}
                isV2={true}
                label={'Fetch Portfolio'} />

            <View style={[Styles.flexOne]}>
                {
                    (screenLoading) ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <IFSHIndicator type={2} />
                        </View>
                    ) : (
                        <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                showsVerticalScrollIndicator={false}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                    You’ll be securely redirected to MF Central to fetch your investment data
                                </Text>

                                <View style={[Styles.padding24, Styles.marginTop24, Styles.borderRadius16, { backgroundColor: '#E5E5FE66' }]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight20, Styles.colorBlack, Styles.marginBottom16]}>
                                        Fetch your portfolio in 3 steps
                                    </Text>

                                    <View style={[Styles.row, Styles.alignItemsFlexStart]}>
                                        <View style={[Styles.alignItemsCenter]}>
                                            <View style={[Styles.heightWidth24, Styles.borderRadius100, Styles.backgroundColorDarkishViolet]} />
                                            <View style={[Styles.height24, Styles.backgroundColorDarkishViolet, Styles.borderRadius10, Styles.marginTop10, { width: CONSTANTS.Width2 }]} />
                                        </View>

                                        <View style={[Styles.marginLeft16]}>
                                            <Text style={[Styles.interMedium, Styles.fontSize8, Styles.lineHeight10, { color: '#5D5C5C' }, Styles.marginBottom2]}>
                                                STEP 1
                                            </Text>
                                            <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                PAN, email & mobile number verification
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginTop10]}>
                                        <View style={[Styles.alignItemsCenter]}>
                                            <View style={[Styles.heightWidth24, Styles.borderRadius100, Styles.backgroundColorDarkishViolet]} />
                                            <View style={[Styles.height24, Styles.backgroundColorDarkishViolet, Styles.borderRadius10, Styles.marginTop10, { width: CONSTANTS.Width2 }]} />
                                        </View>

                                        <View style={[Styles.marginLeft16]}>
                                            <Text style={[Styles.interMedium, Styles.fontSize8, Styles.lineHeight10, { color: '#5D5C5C' }, Styles.marginBottom2]}>
                                                STEP 2
                                            </Text>
                                            <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                Choose investment types and mutual fund houses data
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginTop10]}>
                                        <View style={[Styles.alignItemsCenter]}>
                                            <View style={[Styles.heightWidth24, Styles.borderRadius100, Styles.backgroundColorDarkishViolet]} />
                                        </View>

                                        <View style={[Styles.marginLeft16]}>
                                            <Text style={[Styles.interMedium, Styles.fontSize8, Styles.lineHeight10, { color: '#5D5C5C' }, Styles.marginBottom2]}>
                                                STEP 3
                                            </Text>
                                            <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                Upload the generated QR code
                                            </Text>
                                        </View>
                                    </View>
                                </View>


                                <View style={[Styles.marginTop32, Styles.padding16, Styles.borderRadius16, { backgroundColor: COLORS.ALICE_BLUE }]}>
                                    <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}>
                                        Please upload the QR code you downloaded from mfCentral to view your Mutual Fund Portfolio
                                    </Text>
                                </View>
                            </ScrollView>

                            <View style={[Styles.rowCenter, Styles.paddingBottom16]}>
                                <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                    <SecondaryButton label={'Cancel'}
                                        btnStyle={[Styles.borderRadius10]}
                                        onPress={() => _goBack()} />
                                </View>

                                <View style={[Styles.flexOne]}>
                                    <PrimaryButton label={'Continue'}
                                        loading={apiLoading}
                                        btnStyle={[Styles.borderRadius10]}
                                        onPress={() => _handleContinue()} />
                                </View>
                            </View>
                        </View>
                    )
                }
            </View>

            {
                (showUploadExternalPortfolioModal) && (
                    <UploadexternalPortfolioQRModal show={showUploadExternalPortfolioModal}
                        data={data}
                        onClose={() => setShowUploadExternalPortfolioModal(false)} />
                )
            }

            {/* toast component */}
            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </SafeAreaView>
    )
}