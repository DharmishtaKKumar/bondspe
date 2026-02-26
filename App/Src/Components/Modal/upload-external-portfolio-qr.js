/*
 *   File : upload-external-portfolio-qr.js
 *   Author URI : https://evoqins.com
 *   Description : modal for uploading downloaded qr code and getting the result
 *   Integrations : react-native-toast-message, react-native-image-picker
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal, ImageBackground, Image, TouchableWithoutFeedback, Platform } from 'react-native';
import Toast from "react-native-toast-message";
import { launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { PrimaryButton } from "../Button";
import { Service } from "../../../Service";
import { Store } from "../../../Store";

export default function UploadexternalPortfolioQRModal(props) {

    // naviagation variables
    const navigation = useNavigation();

    // useState variables
    const [visible, setVisible] = useState(props.show);
    const [apiLoading, setApiLoading] = useState(false);
    const [qrCode, setQrCode] = useState('');
    const [qrCodeError, setQrCodeError] = useState('');
    const [UIStatus, setUIStatus] = useState(props.initialUIStatus ?? 1);
    const [image, setImage] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [button, setButton] = useState('');

    useEffect(() => {
        setQrCodeError('');
    }, [qrCode]);

    useEffect(() => {
        switch (UIStatus) {
            case 2:
                setImage(require('../../../Assets/images/success.png'));
                setTitle('Import Request Sent Successfully');
                setDescription('Funds will appear on your dashboard in 5-8mins. We will notify you once it is done.');
                setButton('View Home');
                break;
            case 3:
                setImage(require('../../../Assets/images/failed.png'));
                setTitle('Something Went Wrong');
                setDescription('We couldn’t fetch your data right now. Try again');
                setButton('Try again');
                break;
            default:
                setImage(require('../../../Assets/images/success.png'));
                setTitle('Import Request Sent Successfully');
                setDescription('Funds will appear on your dashboard in 5-8mins. We will notify you once it is done.');
                setButton('View Home');
                break;
        }
    }, [UIStatus]);

    // handle toast error
    async function _handlePrimayButton() {
        if (UIStatus == 3) {
            props.onClose();
            navigation.goBack();
        } else if (UIStatus == 2) {
            props.onClose();
            navigation.popToTop();
            // await Store.dispatch({ type: 'UPDATE_PORTFOLIO_FILTER', payload: { family_id: -1, investment_type: 2 } });
            // navigation.navigate('portfolio');
        }
    }

    const _pickImage = async () => {
        const options = {
            saveToPhotos: true,
            mediaType: 'photo',
            includeBase64: true,
        };

        try {
            setTimeout(async () => {
                let document = await launchImageLibrary(options);
                // console.log('document ::=>', document, typeof (document));

                if (document.assets[0].fileSize > 5000000) {
                    Toast.show({ type: 'failure', text1: 'Image should not be greater than 5mb' });
                } else {
                    setQrCode(document.assets[0].base64);
                }
            }, Platform.OS == 'android' ? 0 : 1000);
        } catch (error) {
            console.log('error filePicker || catch ||', error);
        }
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
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setUIStatus(2);
            } else {
                Toast.show({ type: 'failure', text1: 'We couldn’t fetch your data right now. Try again' })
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
            onRequestClose={() => props.onClose()}>

            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>

                    {
                        (UIStatus == 1) ? (
                            <View style={[Styles.paddingVertical24, Styles.paddingHorizontal16]}>
                                <View style={[Styles.row, Styles.spaceBetween, Styles.marginBottom4]}>
                                    <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.interSemiBold, Styles.colorBlack]}>
                                        Upload your QR code
                                    </Text>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handlePrimayButton()}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.BLACK} />
                                    </TouchableOpacity>
                                </View>

                                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.interRegular, Styles.colorBlack]}>
                                    Please upload the QR code you downloaded from mfCentral to view your Mutual Fund Portfolio
                                </Text>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    disabled={qrCode?.length != 0}
                                    onPress={() => _pickImage()}
                                    style={[Styles.width328, Styles.height130, Styles.center, Styles.borderRadius16, Styles.borderWidth2, Styles.dottedBorder, Styles.marginTop16, Styles.marginBottom8, { backgroundColor: '#FFF7F8', borderColor: '#FF94A6' }]}>

                                    {
                                        (qrCode?.length == 0) ? (
                                            <View style={[Styles.center]}>
                                                <Icon name={'file-upload'}
                                                    size={CONSTANTS.Width16}
                                                    color={COLORS.BLACK} />

                                                <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.interMedium, Styles.colorBlack, Styles.marginTop8, Styles.marginBottom2]}>
                                                    Upload from gallery
                                                </Text>
                                                <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interRegular, { color: '#7D7D7D' }]}>
                                                    JPEG, PNG, formats up to 1MB
                                                </Text>

                                                <View style={[Styles.paddingHorizontal16, Styles.paddingVertical10, Styles.backgroundColorWhite, Styles.marginTop10, Styles.borderRadius10, Styles.borderWidth2, { borderColor: '#D5D3E0' }]}>
                                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.interMedium, { color: '#2E3037' }]}>
                                                        Select file
                                                    </Text>
                                                </View>
                                            </View>
                                        ) : (
                                            <View style={[Styles.center]}>
                                                <Image source={{ uri: `data:image/png;base64,${qrCode}` }}
                                                    resizeMode={'contain'}
                                                    style={[Styles.width328, Styles.height130, Styles.borderRadius16]} />

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => setQrCode('')}
                                                    style={[Styles.padding6, Styles.borderRadius100, Styles.backgroundColorToastRed, Styles.position, { top: -CONSTANTS.Width8, right: -CONSTANTS.Width8 }]}>
                                                    <Icon name={'close'}
                                                        size={CONSTANTS.Width16}
                                                        color={COLORS.WHITE} />
                                                </TouchableOpacity>
                                            </View>
                                        )
                                    }
                                </TouchableOpacity>

                                <View style={[Styles.height24]}>
                                    {
                                        (qrCodeError?.length != 0) ?
                                            <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                                                numberOfLines={1}>
                                                {'* '}{qrCodeError}
                                            </Text>
                                            :
                                            null
                                    }
                                </View>

                                <PrimaryButton label={'Continue'}
                                    loading={apiLoading}
                                    btnStyle={[Styles.borderRadius10]}
                                    onPress={() => _uploadQR()} />
                            </View>
                        ) : (
                            <ImageBackground imageStyle={[Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}
                                source={require('../../../Assets/images/nri_bg.png')}
                                style={[Styles.padding16]}>
                                <View style={[Styles.center]}>
                                    <View style={[Styles.width173, Styles.marginTop8, Styles.height156]}>
                                        <Image source={image}
                                            resizeMode="contain"
                                            style={[Styles.fullHeight, Styles.fullWidth]} />
                                    </View>

                                    {/* title */}
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.marginTop16, Styles.colorBlack, Styles.textAlignCenter, props.titleStyle && props.titleStyle]}>
                                        {title}
                                    </Text>

                                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey,
                                    Styles.marginTop8, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                                        {description}
                                    </Text>
                                </View>
                                {/* update or view home button */}
                                <View style={[Styles.marginTop24]}>
                                    <PrimaryButton label={button}
                                        loading={false}
                                        btnStyle={[Styles.borderRadius10]}
                                        onPress={_handlePrimayButton} />
                                </View>
                            </ImageBackground>
                        )
                    }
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