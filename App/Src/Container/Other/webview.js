/* 
 * File : webview.js
 *  Author URI : https://evoqins.com
 * Description : Common webview file
 * Integrations :@react-navigation/native,react-native-webview, react-native-toast-message
 * Version : v1.1
*/

import React, { useState, createRef, useContext } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { WebView } from "react-native-webview";
import Toast from "react-native-toast-message";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { OrderStatusModal, KYCStatusModal, DigiLockerModal, UploadexternalPortfolioQRModal } from "../../Components/Modal";
import { _getSignupProgress } from '../../../Helper';
import { Statusbar } from "../../Components/Banner";
import { AuthContext, toastConfig } from "../../../Navigator/route";
import { Store } from "../../../Store";
import EncryptedStorage from "react-native-encrypted-storage";
import { KYCStepProgressCard } from "../../Components/Cards";
import { Service, AwsService } from "../../../Service";
import { PrimaryButton } from "../../Components/Button";

// ecpected params decleration
// type: 1 => payment, 2 => create bank mandate, 3 => create e-sign, 4 => funds import, 5 => fetch aadhaar

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const QR_BOX_SIZE = SCREEN_WIDTH;
const OVERLAY_COLOR = 'rgba(0, 0, 0, 0.6)';

export default function Webview(props) {

    // navigation variable
    const navigation = useNavigation();

    // ref variables
    const webViewRef = createRef();

    const { signIn } = useContext(AuthContext);

    // useState variables
    const [webUrl, setWebUrl] = useState(props.route.params?.url);
    const [type, setType] = useState(props.route.params?.type);
    const [title, setTitle] = useState(props.route.params?.title ? props.route.params.title : '');
    const [goalId, setGoalId] = useState(props.route.params?.goalId);

    const [failureMessage, setFailureMessage] = useState('');
    const [showPaymentSuccessModal, setPaymentSuccessModalStatus] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState(null);
    const [showKYCStatus, setShowKYCStatus] = useState(false);
    const [esignStatus, setEsignStatus] = useState(null);
    const [digiLockerStatus, setDigiLockerStatus] = useState(false);
    const [digiStatus, setDigiStatus] = useState(null);
    const [qrCaptureLoading, setQrCaptureLoading] = useState(false);
    const [currentUrl, setCurrentUrl] = useState(props.route.params.url);
    const [showQrResultModal, setShowQrResultModal] = useState(false);
    const [qrResultUIStatus, setQrResultUIStatus] = useState(2);

    const isFromFetchPortfolio = props.route.params?.from === 'fetch-external-portfolio';
    const showQrOverlay = isFromFetchPortfolio && currentUrl?.includes('/qr-code');


    // Inject JS to extract QR image from MF Central page and post back
    const _handleQRProceed = () => {
        setQrCaptureLoading(true);
        webViewRef.current.injectJavaScript(`
            (function() {
                try {
                    var canvas = document.querySelector('canvas');
                    if (canvas) {
                        window.ReactNativeWebView.postMessage(JSON.stringify({
                            type: 'QR_CAPTURED',
                            data: canvas.toDataURL('image/png')
                        }));
                        return;
                    }
                    var imgs = document.querySelectorAll('img');
                    for (var i = 0; i < imgs.length; i++) {
                        var img = imgs[i];
                        if (img.naturalWidth > 80 || img.width > 80) {
                            window.ReactNativeWebView.postMessage(JSON.stringify({
                                type: 'QR_CAPTURED',
                                data: img.src
                            }));
                            return;
                        }
                    }
                    window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'QR_CAPTURED', data: null }));
                } catch(e) {
                    window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'QR_CAPTURED', data: null, error: e.message }));
                }
            })();
            true;
        `);
    };


    // Handle messages received from WebView
    const _onWebViewMessage = (event) => {
        try {
            const message = JSON.parse(event.nativeEvent.data);
            if (message.type === 'QR_CAPTURED') {
                if (message.data) {
                    _onQRCodeCaptured(message.data);
                } else {
                    setQrCaptureLoading(false);
                    Toast.show({ type: 'error', text1: 'Could not capture QR code. Please try again.' });
                }
            }
        } catch (e) {
            setQrCaptureLoading(false);
        }
    };

    // Called with the captured QR image data (base64 or URL)
    const _onQRCodeCaptured = async (imageData) => {
        try {
            console.log('QR imageData: ', imageData);
            const success = await _validateQR(imageData?.split(',')[1]);
            setQrResultUIStatus(success ? 2 : 3);
            setShowQrResultModal(true);
        } catch (e) {
            console.log('QR capture flow error |', e);
            setQrResultUIStatus(3);
            setShowQrResultModal(true);
        } finally {
            setQrCaptureLoading(false);
        }
    };

    // Call mf-services/cas/validate-qr with the uploaded QR URL
    const _validateQR = async (qrCode) => {
        let params = {
            reqId: props.route.params?.reqId,
            clientRefNo: props.route.params?.clientRefNo,
            qrCode: qrCode,
        };
        let response = await Service(false, 'mf-services/cas/validate-qr', params, undefined, true);
        console.log('QR validation response', JSON.stringify(response), 'with params', params);
        return response?.status_code == 200;
    };


    // Upload captured QR to S3 via presigned URL and return the view URL
    const _getPresignedUrl = async (file) => {
        let params = {
            type: file.type,
            file: file.name,
            is_public: true,
        };
        let response = await Service(false, 'file/upload', params);
        if (response.status_code == 200) {
            let awsResponse = await AwsService(response.data.upload_info.fields, file, response.data.upload_info.url);
            if (awsResponse.status == 'ok') {
                return response.data.view_info;
            }
        }
        return null;
    };

    // Function - handle the modal
    const _showModal = (status) => {
        if (status == 'SUCCESS') {
            setTimeout(() => {
                if (type == 1) {
                    setPaymentStatus(true);
                    setPaymentSuccessModalStatus(true);
                } else if (type == 2) {
                    Toast.show({ type: 'success', text1: 'Your mandate got created successfully' });
                    _onFinishMandate(true);
                }
                else if (type == 5) {
                    setDigiStatus(true);
                    setDigiLockerStatus(true);
                }
                else {
                    _configurePIN();
                    // setEsignStatus(true);
                    // setShowKYCStatus(true);
                }
            }, 1600);
        } else {
            console.log('failure webpage');
            setTimeout(() => {
                if (type == 1) {
                    console.log('1');
                    setPaymentStatus(false);
                    setPaymentSuccessModalStatus(true);
                } else if (type == 2) {
                    console.log('2');
                    Toast.show({ type: 'failure', text1: "Failed to create mandate" });
                    _onFinishMandate(false);
                }
                else if (type == 5) {
                    console.log('5 failure');
                    setDigiStatus(false);
                    setDigiLockerStatus(true);
                }
                else {
                    console.log('other');
                    setEsignStatus(false);
                    setShowKYCStatus(true);
                }
            }, 1600);
        }
    };

    const _configurePIN = async () => {
        let refresh_token = Store.getState().Reducer.USER_TOKEN;
        await EncryptedStorage.setItem('@INITIAL_INVESTMENT', refresh_token);
        await _getSignupProgress();
        navigation.replace('configurePin', {
            flow: 'SIGNUP'
        });
    }

    // finish mandate
    function _onFinishMandate(status) {
        if (props.route.params?.navigateId) {   // navigate to 'navigationId'
            let nav_id = props.route.params?.navigateId;
            navigation.navigate(`${nav_id}`, {
                create_mandate: status,
                authFlow: props.route.params?.isAuthflow,
                data: props.route.params?.data ? props.route.params?.data : undefined
                // additional_investment: props.route.params?.paramsData?.additionalInvestment
            });
        } else {
            navigation.goBack();
        }

    };

    const _initiateStackChange = async () => {

        console.log("gererer", Store.getState().Reducer.USER_TOKEN)
        try {
            Store.dispatch({ type: 'UNLOCK', unlock: false, token: Store.getState().Reducer.USER_TOKEN });
            Store.dispatch({ type: 'SIGN_IN', payload: Store.getState().Reducer.USER_TOKEN });
            await EncryptedStorage.setItem('@REFRESH_TOKEN', Store.getState().Reducer.USER_TOKEN);
            signIn();
        } catch (e) {
            console.log("e", e)
        }
    }

    // handle order modal
    function _handelOrderModal(type) {
        if (type == 1) {
            navigation.popToTop();
            navigation.navigate('orderDetail', {
                data: { 'order_id': goalId }
            });
        } else if (type == 7) {
            navigation.goBack();
        } else {
            navigation.popToTop();
            navigation.navigate('home');
        }
        setPaymentSuccessModalStatus(false);
    };

    // handle kyc status modal
    async function _handleKycModal() {
        setShowKYCStatus(false);
    }

    const _handleDigiLock = () => {
        // navigation.navigate('fetch-aadhaar')
        navigation.goBack();
        setDigiLockerStatus(false);
    }

    const overlayStyles = StyleSheet.create({
        container: {
            ...StyleSheet.absoluteFillObject,
            zIndex: 10,
        },
        dimTop: {
            flex: 3,
            backgroundColor: OVERLAY_COLOR,
        },
        middleRow: {
            flexDirection: 'row',
            height: QR_BOX_SIZE,
        },
        dimSide: {
            flex: 1,
            backgroundColor: OVERLAY_COLOR,
        },
        qrBox: {
            width: QR_BOX_SIZE,
            height: QR_BOX_SIZE,
            borderWidth: 3,
            borderColor: COLORS.PRIMARY_COLOR,
        },
        dimBottom: {
            flex: 4,
            backgroundColor: OVERLAY_COLOR,
            paddingHorizontal: 24,
            paddingBottom: 32,
            justifyContent: 'flex-end',
        },
    });

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            {/* Navigation header */}
            <CustomHeader isV2={type == 3}
                type={1}
                label={title} />

            {/* webview */}
            <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>

                {
                    (type == 3) && (
                        <View style={[Styles.paddingHorizontal16]}>
                            <KYCStepProgressCard totalStep={4}
                                currentStep={4} />
                        </View>
                    )
                }

                <View style={Styles.flexOne} pointerEvents={showQrOverlay ? 'none' : 'auto'}>
                    <WebView style={[Styles.backgroundColorWhite]}
                        source={{ uri: webUrl }}
                        ref={webViewRef}
                        renderLoading={true}
                        ignoreSslError={true}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        incognito={true}
                        onMessage={_onWebViewMessage}
                        onNavigationStateChange={async (navState) => {

                            setCurrentUrl(navState.url);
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

                </View>


                {/* QR capture overlay for fetch-external-portfolio flow */}
                {
                    showQrOverlay && (
                        <View style={overlayStyles.container} pointerEvents="box-none">
                            {/* Top dimmed area */}
                            <View style={overlayStyles.dimTop} pointerEvents="none" />

                            {/* Middle row: dim | QR highlight box | dim */}
                            <View style={[overlayStyles.middleRow]} pointerEvents="box-none">
                                <View style={overlayStyles.dimSide} pointerEvents="none" />
                                <View style={overlayStyles.qrBox} pointerEvents="none" />
                                <View style={overlayStyles.dimSide} pointerEvents="none" />
                            </View>

                            {/* Bottom dimmed area with Proceed button */}
                            <View style={overlayStyles.dimBottom} pointerEvents="box-none">
                                <PrimaryButton
                                    label={'Proceed'}
                                    loading={qrCaptureLoading}
                                    // viewStyle={[Styles.borderRadius100]}
                                    onPress={_handleQRProceed}
                                />
                            </View>
                        </View>
                    )
                }
            </View>

            {/* payment status modal */}
            {
                (showPaymentSuccessModal) &&
                <OrderStatusModal
                    type={(paymentStatus === false) ? 2 : 1}
                    show={showPaymentSuccessModal}
                    isAuthflow={props.route.params?.isAuthflow ?? false}
                    initiateStackChange={_initiateStackChange}
                    message={(paymentStatus === false && failureMessage.trim().length > 0) && failureMessage}
                    onClose={_handelOrderModal} />
            }

            {/* kyc status modal */}
            {
                (showKYCStatus) &&
                <KYCStatusModal show={showKYCStatus}
                    status={(esignStatus === true) ? 1 : 2} // 1- Success, 2- Failure
                    isESign={type == 3}
                    kycStatus={Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.is_kyc_compliant} // kyc complaint or not
                    title={(esignStatus === true) && 'KYC Submitted'}
                    description={(esignStatus == true) ? 'The account creation process has been initiated and the process will take 1-3 business days time. We will notify over mail once it is completed.' : failureMessage}
                    onSelect={_handleKycModal}
                />
            }

            {/* digi locker status modal */}
            {
                (digiLockerStatus) &&
                <DigiLockerModal show={digiLockerStatus}
                    type={(digiStatus == true) ? 1 : 2} // 1- Success, 2- Failure
                    onClose={() => _handleDigiLock()}
                />
            }

            {/* QR result modal */}
            {
                showQrResultModal &&
                <UploadexternalPortfolioQRModal
                    show={showQrResultModal}
                    initialUIStatus={qrResultUIStatus}
                    data={props.route.params}
                    onClose={() => setShowQrResultModal(false)} />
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