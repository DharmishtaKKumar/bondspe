/*
 *   File : file-selector.js
 *   Author URI : https://evoqins.com
 *   Description : file selector component
 *   Integrations : react-native-image-picker,react-native-document-picker,react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TouchableOpacity, Image, ActivityIndicator, Platform, Keyboard, PermissionsAndroid, Alert, Linking } from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { pick, types, errorCodes, isErrorWithCode } from '@react-native-documents/picker';
import ImageCropPicker, { openCamera } from "react-native-image-crop-picker";

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Service } from "../../../Service";
import { AwsService } from "../../../Service";
import { ImagePreviewModal, ImageSelector } from "../Modal";

export default memo(FileSelector);
function FileSelector(props) {

    const DOC_TYPE = types?.pdf;

    // useState variable
    const [type, setType] = useState(props.type);
    const [fileName, setFileName] = useState('');
    const [fileLoading, setFileLoading] = useState(false);
    const [error, setError] = useState('');
    const [selectorModalVisible, setSelectorModalVisible] = useState(false);
    const [showPreviewModal, setShowPreviewModal] = useState(false);
    const [imageUrl, setImageUrl] = useState('');

    // initial set type of file selector
    useEffect(() => {
        setType(props.type);
    }, [props.type]);

    // handle error
    useEffect(() => {
        setError(props.error);
    }, [props.error]);

    // initial set file name 
    useEffect(() => {
        let defaultUrl = props.fileName;
        setImageUrl(props.fileName);
        setFileName((defaultUrl != null) && defaultUrl.substring(defaultUrl.lastIndexOf('/') + 1, defaultUrl.length).split('?')[0].trim());
    }, [props.fileName]);


    //Function to open the image selection modal
    const _handleImageSelector = () => {
        if (fileName) {
            setShowPreviewModal(true);
        } else {
            Keyboard.dismiss();
            setSelectorModalVisible(true);
        }
    }

    //Function to close the image option modal
    const _handleImageModalClose = () => {
        setSelectorModalVisible(false);
    }

    //handling the image selection
    const _handleImageSelect = (selectedSource) => {
        if (selectedSource == 1) {
            _handleCamera();
        } else if (selectedSource == 2) {
            _handleFileSelection();
        }
    }

    // request android camera permission up front so the picker doesn't throw on first launch
    async function _requestAndroidCameraPermission() {
        if (Platform.OS != 'android') {
            return true;
        }
        try {
            const granted_check = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
            if (granted_check) {
                return true;
            }
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: 'Camera permission',
                    message: 'Allow access to your camera to capture the document.',
                    buttonPositive: 'Allow',
                    buttonNegative: 'Deny'
                }
            );
            return granted == PermissionsAndroid.RESULTS.GRANTED;
        } catch (error) {
            return false;
        }
    }

    // prompt user to enable camera permission from app settings
    function _showCameraPermissionAlert() {
        Alert.alert(
            'Camera permission required',
            'We need access to your camera to capture the document. Please enable camera permission from settings.',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Open settings', onPress: () => Linking.openSettings() }
            ]
        );
    }

    //handling the camera image
    async function _handleCamera() {
        setSelectorModalVisible(false);
        const option = {
            saveToPhotos: true,
            cropping: true,
            compressImageQuality: 0.9,
            showCropFrame: true,
            includeBase64: true,
            mediaType: 'photo',
            showCropGuidelines: true,
            showCropFrame: true,
            freeStyleCropEnabled: true,
            cropperStatusBarColor: '#E2E3FF',
            cropperToolbarTitle: 'Edit document',
        }
        if (props.docType == 'image') {
            const has_permission = await _requestAndroidCameraPermission();
            if (has_permission == false) {
                _showCameraPermissionAlert();
                return;
            }

            setTimeout(async () => {
                try {
                    let document = await ImageCropPicker.openCamera(option);
                    console.log('document |', document);
                    let file_name = document.path.substring(document.path.lastIndexOf('/') + 1);
                    let file = {
                        name: file_name != undefined ? file_name : document.path,
                        uri: document.path,
                        type: document.mime,
                        base64: document.data
                    }

                    if (document.size > 5000000) {
                        props.onToastError("Image should not be greater than 5mb");
                    } else {
                        _uploadFile(file);
                    }
                } catch (error) {
                    console.log('error filePicker || catch ||', error);
                    // user cancelled the picker — silent
                    if (error?.code == 'E_PICKER_CANCELLED') {
                        return;
                    }
                    // permission denied (iOS or Android) — guide user to settings
                    const message = (error?.message || '').toLowerCase();
                    if (error?.code == 'E_NO_CAMERA_PERMISSION' || message.includes('camera permission')) {
                        _showCameraPermissionAlert();
                        return;
                    }
                    // unknown failure — surface via toast so the user knows it failed
                    props.onToastError && props.onToastError('Could not open camera. Please try again.');
                }
            }, Platform.OS == 'android' ? 0 : 1000);
        }

        //     console.log('camera');
        //     setSelectorModalVisible(false);
        //     const option = {
        //         saveToPhotos: true,
        //         mediaType: 'photo',
        //         includeBase64: false,
        //     };

        //     console.log('camera 1', option);
        //     if (props.docType == 'image') {
        //         try {
        //             let document = await launchCamera(option);

        //             console.log('documenet', document);
        //             let file = {
        //                 name: document.assets[0].fileName,
        //                 uri: document.assets[0].uri,
        //                 type: document.assets[0].type,
        //             }
        //             if (document.assets[0].fileSize > 5000000) {
        //                 props.onToastError("Image should not be greater than 5mb");
        //             } else {
        //                 _uploadFile(file);
        //             }
        //         } catch (error) {
        //             console.log('error filePicker || catch ||', error);
        //             // props.onToastError('failed');
        //         }
        //     }
    }

    // handle file selection 
    async function _handleFileSelection() {
        setSelectorModalVisible(false);
        const options = {
            saveToPhotos: true,
            mediaType: 'photo',
            includeBase64: true,
        };

        // image upload
        if (props.docType == 'image') {
            try {
                setTimeout(async () => {
                    let document = await launchImageLibrary(options);
                    // console.log('document ::=>', document, typeof (document));
                    let file = {
                        name: document != undefined && document.assets[0].fileName,
                        uri: document.assets[0].uri,
                        type: document.assets[0].type,
                        base64: document.assets[0].base64
                    }
                    if (document.assets[0].fileSize > 5000000) {
                        props.onToastError("Image should not be greater than 5mb");
                        // setError("Image should not be greater than 5mb.");
                    } else {
                        _uploadFile(file);
                    }
                }, Platform.OS == 'android' ? 0 : 1000);
            } catch (error) {
                console.log('error filePicker || catch ||', error);
                // props.onToastError('failed');
            }
        } else {
            // pdf upload
            try {
                pick({
                    type: DOC_TYPE
                }).then((document) => {
                    let file = {
                        name: document[0].name,
                        uri: document[0].uri,
                    }
                    // _uploadFile(file);
                })
                    .catch((err) => {
                        if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
                            console.log('user cancelled');
                            // user cancelled, do nothing
                        } else {
                            props.onPress(false, 'Something went wrong');
                        }
                    })
            } catch (error) {
                console.log('failed');
            }
        }
    }

    // API - api to upload the file to server
    const _uploadFile = async (file) => {
        console.log('file ::: =>', file);
        let api = 'file/upload';
        let isGet = false;
        let params = {
            type: file.type,
            file: file.name,
            is_public: false
        }

        try {
            setFileLoading(true);
            let response = await Service(isGet, api, params);
            if (response.status_code == 200) {
                let aws_fields = response.data.upload_info.fields;
                let aws_url = response.data.upload_info.url;
                try {
                    let awsResponse = await await AwsService(aws_fields, file, aws_url);
                    // console.log('awsResponse  ::=>', awsResponse);
                    if (awsResponse.status == 'ok') {
                        setFileName(file.name);
                        setFileLoading(false);
                        setImageUrl(response.data.view_info);
                        props.onSelect(response.data.view_info, type, file.base64);
                    } else {
                        props.onToastError(awsResponse.message);
                        setFileLoading(false);
                    }
                } catch (error) {
                    props.onToastError(error);
                    setFileLoading(false);
                }
            } else {
                setFileLoading(false);
            }
        } catch (error) {
            console.log(api + ' error |', error);
            setFileLoading(false);
        }
    }


    //handling the deleting of image/pdf 
    const _handleClose = () => {
        setFileName('')
        props.onRemoveDoc();
    }

    return (
        <View style={[Styles.paddingHorizontal16, props.wrapperStyle && props.wrapperStyle]}>
            {
                props.label &&
                <View style={[props.isV2 ? [Styles.marginLeft12, Styles.alignSelfFlexStart, Styles.paddingHorizontal4, { marginBottom: -CONSTANTS.Width8, backgroundColor: COLORS.WHITE, zIndex: 999 }] : [Styles.marginBottom8]]}>
                    <Text style={[Styles.poppinsMedium, Styles.colorBlack, props.isV2 ? [Styles.fontSize12, Styles.lineHeight15] : [Styles.fontSize14, Styles.lineHeight24]]}>
                        {props.label}
                    </Text>
                </View>
            }

            <View style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius12, props.isV2 ? [Styles.borderWidth2, Styles.borderColorLiteLightGrey, Styles.height52] : [Styles.paddingHorizontal16, Styles.backgroundColorDarkGrey, Styles.height48]]}>
                {
                    (fileLoading) ?
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} />
                        </View>
                        :
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            // onPress={_handleFileSelection}
                            onPress={() => _handleImageSelector()}
                            style={[Styles.row, (fileName) && [Styles.paddingHorizontal16]]}>
                            {
                                // document image
                                (fileName) &&
                                <Image source={require('../../../Assets/images/file.png')}
                                    style={[Styles.heightWidth20, Styles.marginRight11]}
                                    resizeMode="contain" />
                            }


                            <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                                {/* file name */}
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, (fileName) ? [Styles.colorDarkishBlack] : Styles.colorDarkishGrey]}
                                        numberOfLines={1}>
                                        {(fileName) ? fileName : 'Click here to upload(PNG or JPG)'}
                                    </Text>
                                </View>
                                {
                                    fileName ?
                                        <TouchableOpacity onPress={() => _handleClose()}>
                                            <Icon name={'close-circle'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.TOMATO_RED} />
                                        </TouchableOpacity>

                                        :
                                        <Icon name={'file-upload'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.LIVER} />
                                }
                            </View>
                        </TouchableOpacity>
                }
            </View>


            <View style={[Styles.height24]}>
                {/* error message */}
                {
                    (error != undefined && error.length != 0) ?
                        <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                            numberOfLines={1}>
                            {'* '}{error}
                        </Text>
                        :
                        null
                }
            </View>

            {
                (selectorModalVisible) &&
                <ImageSelector show={selectorModalVisible}
                    onClose={_handleImageModalClose}
                    onSelect={_handleImageSelect} />
            }

            {/* preview modal */}
            {
                (showPreviewModal) && (
                    <ImagePreviewModal show={showPreviewModal}
                        imageUrl={imageUrl}
                        onClose={() => setShowPreviewModal(false)} />
                )
            }
        </View>
    );
}