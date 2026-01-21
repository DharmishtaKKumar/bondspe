// /* File : upi-payment-loader.js
//  * Description : Bank Account Verification loader Component
//  *  Author URI : https://evoqins.com
//  * Integrations :
//  * Version : v1.1
// */

import React, { useState, memo, useEffect, useRef } from 'react';
import { View, Modal, Text, AppState } from "react-native";

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Service } from '../../../Service';
import { SecondaryButton } from '../Button';


const TEN_MINUTES = 10 * 60 * 1000; // in milliseconds

export default memo(UpiPaymentLoaderModal)
function UpiPaymentLoaderModal(props) {

    // reference variables
    const intervalRef = useRef(null);
    const appState = useRef(AppState.currentState);
    const tickCountRef = useRef(0);

    //useState variables
    const [visible, setVisible] = useState(props.visible);
    const [timer, setTimer] = useState(0);
    const [timeLeft, setTimeLeft] = useState(TEN_MINUTES);
    const [endTime, setEndTime] = useState(Date.now() + TEN_MINUTES);

    // Sync when app resumes
    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            if (
                appState.current.match(/inactive|background/) &&
                nextAppState === 'active'
            ) {
                const newTimeLeft = Math.max(endTime - Date.now(), 0);
                setTimeLeft(newTimeLeft);
            }
            appState.current = nextAppState;
        });

        return () => subscription.remove();
    }, [endTime]);

    // timer
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            const remaining = Math.max(endTime - Date.now(), 0);
            setTimeLeft(remaining);
            tickCountRef.current += 1;

            // Call API every 2 seconds (2 × 1-second ticks)
            if (tickCountRef.current % 5 === 0) {
                _checkPaymentStatus(props.paymentId, null);
            }

            if (remaining === 0 && intervalRef.current) {
                clearInterval(intervalRef.current);
                let reason = 'timeout';
                _checkPaymentStatus(props.paymentId, reason);
            }
        }, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [endTime]);

    // Function - time formatter
    const _formatTime = (ms) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
        const seconds = String(totalSeconds % 60).padStart(2, '0');
        return `${minutes}:${seconds}`;
    };

    // close modal
    const _onClose = () => {
        clearInterval(intervalRef.current);
        props.onClose();
    };

    // cancel payment
    const _handleCancelPayment = () => {
        clearInterval(intervalRef.current);
        let reason = 'cancelled_by_user';
        _checkPaymentStatus(props.paymentId, reason);

    };

    // handle support navigation
    const _handleNavToSupport = () => {
        clearInterval(intervalRef.current);
        props.navToSupport && props.navToSupport();
    };

    // API - checking payment status
    async function _checkPaymentStatus(payment_id, reason) {
        let get = false;
        let api = "payment/check-status";
        let token = null;
        let params = {
            "payment_id": payment_id,
            failure_reason: reason
        }

        try {
            let response = await Service(get, api, params);
            console.log(api, "================================>", JSON.stringify(response), params);
            if (reason == 'cancelled_by_user') {
                props.onFailed('Cancelled by User');
                return;
            }
            if (reason === 'timeout') {
                props.onFailed('Payment time out');
                return;
            }
            if (response.status_code == 200) {
                if (response.data.status == true) {
                    clearInterval(intervalRef.current);
                    props.onSuccess();
                } else if (response.data.message === 'Payment failed') {
                    clearInterval(intervalRef.current);
                    props.onFailed(response?.data?.failed_reason ?? '');
                }
            }

        } catch (error) {
            console.log("error in", api, "=>", error);
        }
    };

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={null}>

            <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.padding16]}>
                <View style={[Styles.flexOne]}>
                    <View style={[Styles.marginTop111]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize40, Styles.colorBlue]}>
                            {_formatTime(timeLeft)}
                        </Text>
                    </View>

                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, Styles.marginTop4, { color: '#121212' }]}>
                        {`A confirmation request has been sent. Please respond within the time above to proceed with your deposit.`}
                    </Text>

                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.borderWidth2, { borderColor: '#D7D7D7' }, Styles.borderRadius12, Styles.padding12, Styles.marginTop16]}>
                        <Icon name={'info-question'}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLACK} />
                        <View style={[Styles.marginLeft8]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, { color: '#414141' }]}>
                                Can’t find your UPI bank?
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlue, Styles.marginTop2]}
                                onPress={() => _handleNavToSupport()}>
                                Visit support
                                {/* <Text style={[Styles.poppinsMedium, Styles.colorBlue]}>www.indexfundsupport.com</Text> */}
                            </Text>
                        </View>
                    </View>
                </View>

                <SecondaryButton type={1}
                    label={'Cancel payment'}
                    btnStyle={[Styles.borderRadius10]}
                    loading={false}
                    isDisabled={false}
                    onPress={_handleCancelPayment} />
            </View>
        </Modal>
    )
}