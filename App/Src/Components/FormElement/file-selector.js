
/*
 *   File : file-selector.js
 *   Author URI : https://evoqins.com
 *   Description : file selector component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker';

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default memo(FileSelector);
function FileSelector(props) {

    const DOC_TYPE = DocumentPicker.types.pdf;

    // useState variable
    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);
    const [fileName, setFileName] = useState(props.data.name);

    useEffect(() => {
        setFileName(props.data.name);
        setData(props.data);
    }, [props.data]);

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
                let file = {
                    name: document.assets[0].fileName,
                    uri: document.assets[0].uri,
                    type: document.assets[0].type,
                }
                // console.log('doc :: ',file,type)
                props.onSelect(file, type);
            } catch (error) {
                console.log('failed');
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
                    props.onSelect(file, type);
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
            <TouchableOpacity
                onPress={_handleFileSelection}
                activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.height48, Styles.row, Styles.alignItemsCenter, Styles.borderRadius12, Styles.paddingHorizontal16, Styles.backgroundColorDarkGrey]}>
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
                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, (fileName) ? [Styles.colorDarkishBlack] : Styles.colorDarkishGrey]}>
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
                    {/* <Icon name={(fileName) ? 'close-circle' : 'file-upload'}
                        size={CONSTANTS.Width24}
                        color={(fileName) ? COLORS.TOMATO_RED : COLORS.LIVER}
                        style={[Styles.marginLeft8]} /> */}
                </View>

            </TouchableOpacity>
            <View style={[Styles.height24]}>
                {/* error message */}
                {
                    (props.error != undefined && props.error.length != 0) ?
                        <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                            numberOfLines={1}>
                            {'* '}{props.error}
                        </Text>
                        :
                        null
                }
            </View>
        </View>
    );
}