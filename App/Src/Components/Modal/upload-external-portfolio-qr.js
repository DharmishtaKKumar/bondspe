/*
 *   File : upload-external-portfolio-qr.js
 *   Author URI : https://evoqins.com
 *   Description : modal for uploading downloaded qr code and getting the result
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal, ImageBackground, Image, TouchableWithoutFeedback } from 'react-native';
import Toast from "react-native-toast-message";

import { CONSTANTS, Styles } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";
import { PrimaryButton } from "../Button";
import { Service } from "../../../Service";
import { FileSelector } from "../FormElement";

export default function UploadexternalPortfolioQRModal(props) {

    // useState variables
    const [visible, setVisible] = useState(props.show);
    const [apiLoading, setApiLoading] = useState(false);
    const [qrCode, setQrCode] = useState('');
    const [qrCodeError, setQrCodeError] = useState('');

    useEffect(() => {
        setQrCodeError('');
    }, [qrCode]);

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    // handle file select
    function _handleFileSelect(data, type) {
        setQrCode(data);
    }

    // fields validation
    const _validateFields = () => {
        if (qrCode?.length == 0) {
            setQrCodeError('Please upload QR code');
            return;
        }
        return true;
    }

    // API - uploading downloaded qr code
    const _uploadQR = async () => {
        let is_valid = _validateFields();
        if (!is_valid) return;

        let api = 'mf-services/cas/validate-qr';
        let is_get = false;
        let params = {
            reqId: props.data?.reqId,
            clientRefNo: props.data?.clientRefNo,
            qrCode: qrCode,
        };

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {

            }
            setApiLoading(false);
        } catch (error) {
            console.log('catch error |', error);
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => null}>

            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>
            <SafeAreaView style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.paddingVertical24, Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.paddingHorizontal16]}>

                    <FileSelector label={"Upload QR code*(max. 5mb)*"}
                        type={2}
                        isV2={true}
                        fileName={qrCode}
                        error={qrCodeError}
                        docType={'image'}
                        onRemoveDoc={() => setQrCode('')}
                        onToastError={_handleToastError}
                        onSelect={_handleFileSelect} />

                    <PrimaryButton label={'Continue'}
                        loading={apiLoading}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _uploadQR()} />
                </View>
            </SafeAreaView>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}