
/*
 *   File : file-selector.js
 *   Author URI : https://evoqins.com
 *   Description : file selector component
 *   Integrations : react-native-image-picker,react-native-document-picker,react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker';

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Service } from "../../../Service";
import { AwsService } from "../../../Service";

export default memo(FileSelector);
function FileSelector(props) {

    const DOC_TYPE = DocumentPicker.types.pdf;

    // useState variable
    const [type, setType] = useState(props.type);
    const [fileName, setFileName] = useState('');
    const [fileLoading, setFileLoading] = useState(false);
    const [error, setError] = useState('');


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
        setFileName((defaultUrl != null) && defaultUrl.substring(defaultUrl.lastIndexOf('/') + 1, defaultUrl.length).split('?')[0].trim());
    }, [props.fileName]);

    // handle file selection 
    async function _handleFileSelection() {
        const options = {
            saveToPhotos: true,
            mediaType: 'photo',
            includeBase64: false,
        };

        // image upload
        if (props.docType == 'image') {
            try {
                let document = await launchImageLibrary(options);
                // console.log('document ::=>', document);
                let file = {
                    name: document.assets[0].fileName,
                    uri: document.assets[0].uri,
                    type: document.assets[0].type,
                }
                if (document.assets[0].fileSize > 5000000) {
                    props.onToastError("Image should not be greater than 5mb");
                    // setError("Image should not be greater than 5mb.");
                } else {
                    _uploadFile(file);
                }
            } catch (error) {
                console.log('error filePicker || catch ||', error);
                // props.onToastError('failed');
            }
        } else {
            // pdf upload
            try {
                DocumentPicker.pick({
                    type: DOC_TYPE
                }).then((document) => {
                    let file = {
                        name: document[0].name,
                        uri: document[0].uri,
                    }
                    // _uploadFile(file);
                })
                    .catch((err) => {
                        if (DocumentPicker.isCancel(err)) {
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
                        props.onSelect(response.data.view_info, type);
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
        <View style={[Styles.paddingHorizontal16]}>
            {
                props.label &&
                <View style={[Styles.marginBottom8]}>
                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                        {props.label}
                    </Text>
                </View>
            }

            <View style={[Styles.height48, Styles.row, Styles.alignItemsCenter, Styles.borderRadius12, Styles.paddingHorizontal16, Styles.backgroundColorDarkGrey]}>
                {
                    (fileLoading) ?
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} />
                        </View>
                        :
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleFileSelection}
                            style={[Styles.row]}>
                            {
                                // document image
                                (fileName) &&
                                <Image source={require('../../../Assets/images/file.png')}
                                    style={[Styles.heightWidth20, Styles.marginRight11]}
                                    resizeMode="contain" />
                            }


                            <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, (fileName) ? Styles.spaceBetween : Styles.center]}>
                                {/* file name */}
                                <View style={[Styles.width236]}>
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
                                                color={COLORS.TOMATO_RED}
                                                style={[Styles.marginLeft8]} />
                                        </TouchableOpacity>

                                        :
                                        <Icon name={'file-upload'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.LIVER}
                                            style={[Styles.marginLeft8]} />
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
        </View>
    );
}