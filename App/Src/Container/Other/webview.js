
/* 
 * File : webview.js
*  Author URI : https://evoqins.com
 * Description : Common webview file
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState, createRef } from "react";
import { View, Text, Image, FlatList, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import SafeAreaView from "react-native-safe-area-view";
import { WebView } from "react-native-webview";
import Toast from "react-native-toast-message";


//manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { OrderStatusModal } from "../../Components/Modal";
import { ToastView } from "../../Components/Toast";


export default function Webview(props) {

    // navigation variable
    const navigation = useNavigation();

    // ref variables
    const webViewRef = createRef();

    // useState variables
    const [webUrl, setWebUrl] = useState(props.route.params?.url);
    const [title, setTitle] = useState(props.route.params?.title ? props.route.params.title : 'Account setup');
    // const [params, setParams] = useState(props.route.params.paramsData ? props.route.params.paramsData : null);
    
    const [failureMessage, setFailureMessage] = useState('');
    const [showESignSuccesModal, setESignSuccesModalStatus] = useState(false);
    const [showPaymentSuccesModal, setPaymentSuccesModalStatus] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState(null);
    const [mandateStatus, setMandateStatus] = useState(null);

    // Function - handle response message
    const _showCustomMessage = (status) => {
        console.log("STATUS for custum message", status);

        if (props.route.params.title == 'Payment') {
            setTimeout(() => {
                setPaymentSuccesModalStatus(true);
            }, 1600);
        } else if (props.route.params.title == 'Create Bank Mandate for SIP') {
            if (status == 'SUCCESS') {
                Toast.show({type: 'success', text1: 'Your mandate got created successfully'});
            } else if (status == 'FAILURE') {
                Toast.show({type: 'failure', text1: "Failed to create mandate"});
            }
        }
    };

    //  handle create mandate success             =>  [ on complete create bank mandate ]
    function _onFinishMandate() {
        if (props.route.params?.navigateId) {   // navigate to 'navigatioId'
            let nav_id= props.route.params?.navigateId;
            navigation.navigate(`${nav_id}`, {
                // create_mandate: true,
                // additional_investment: props.route.params?.paramsData?.additionalInvestment
            } );
        } else 
            navigation.goBack();
    };

    // handle order modal
    function _handelOrderModal(type) {
        if (type== 1) {
            navigation.popToTop();
            navigation.navigate('orders');
        } else {
            navigation.popToTop();
            navigation.navigate('home');
        }
        setPaymentSuccesModalStatus(false);
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

                {/* Navigation header */}
                <CustomHeader
                    type={1}
                    label={title} />
                
                {/* webview */}
                <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
                    <WebView style={[ Styles.backgroundColorWhite]}
                        source= {{ uri: webUrl}}
                        ref={webViewRef}
                        renderLoading= {true}
                        ignoreSslError= {true}
                        javaScriptEnabled= {true}
                        domStorageEnabled= {true}
                        incognito= {true}
                        onNavigationStateChange= {async (navState) => {
                            var url = navState.url;
                            let additional_param_status = url.search('&');
                            // let url_status = '';
                            url = url.split("?");
                            console.log("web URL ||", url, {additional_param_status});

                            if (additional_param_status != -1) {
                                url = url.length > 1 && url[1].split("&");
                                url_status = url[0];
                                url_status = url_status.split("=")[1];
                            } else {
                                url = url.length > 1 && url[1].split("=");
                                url_status= url.length > 1 && url[1].split("=");
                            };


                            if (url.length > 1 &&  url_status == 'SUCCESS') {
                                setTimeout(() => {
                                    _showCustomMessage(url_status)
                                    if (props.route.params.title == 'Payment') {
                                        setPaymentStatus(true);
                                    } else {
                                        setMandateStatus(true);
                                    };

                                    if (title === 'Create Bank Mandate for SIP') {
                                        setTimeout(() => {
                                            _onFinishMandate();
                                        }, 2000);
                                    }
                                }, 1200);
                            } else if (url.length > 1 &&  url_status == 'FAILURE') {
                                setTimeout(() => {
                                    let url_message= url.length > 1 && url[1].split("=");
                                    url_message= url_message.length > 1 ? decodeURI(url_message[1]) : '';
                                    console.log("message ||", url_message);
                                    setFailureMessage(url_message);
                                    _showCustomMessage(url_status);

                                    if (props.route.params.title == 'Payment') {
                                        setPaymentStatus(false);
                                    } else {
                                        setMandateStatus(false);
                                    }
                                }, 1200);
                            }

                        }}
                        />
                </View>
                
                {/* payment status modal */}
                {
                    (showPaymentSuccesModal) &&
                        <OrderStatusModal
                            type={ (paymentStatus === false) ? 2 : 1}
                            show={showPaymentSuccesModal}
                            message={(paymentStatus === false && failureMessage.trim().length > 0) && failureMessage}
                            onClose={_handelOrderModal} />
                }

                {/* toast view */}
                <ToastView />
        </SafeAreaView>
    )
}