/*
    File: report.js
    Description:  report screen
    Author URL: https://evoqins.com
    Integration: rn-fetch-blob, react-native-device-info, react-native-toast-message, @react-navigation/native, react-native-html-to-pdf
    Version:V1.1
*/

import React, { useState, useRef, Fragment } from 'react';
import { View, Text, ScrollView, TouchableOpacity, PermissionsAndroid, Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import RNFetchBlob from 'react-native-blob-util';
import DeviceInfo from 'react-native-device-info';
import RNHTMLtoPDF from 'react-native-html-to-pdf';

//manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import Accordion from 'react-native-collapsible/Accordion';
import { DateRangePicker } from '../../Components/FormElement';
import { PrimaryButton, SecondaryButton } from '../../Components/Button';
import { Service } from '../../../Service';
import { REPORT_LOGO_DATA_URI } from './reportLogo';

// Report details data
const REPORT_DETAILS = [
    {
        id: 1,
        heading: 'Capital gain',
        isDate: 'true',
    },
    {
        id: 2,
        heading: 'Transaction',
        isDate: 'true',
    },
    {
        id: 3,
        heading: 'Holding report',
        isDate: 'false',
    },
];

export default function Reports(props) {
    //useRef variables
    const navigation = useNavigation();
    const scrollRef = useRef();
    const yPosition = useRef(0);

    //useState variables
    const [activeSection, setActiveSection] = useState([]);
    const [apiLoading, setApiLoading] = useState(false);
    const [pdfApiLoading, setPdfApiLoading] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // function - handle open & close Accordion
    function _handleAccordionHeader(content, index, is_active, section) {
        setStartDate('');
        setEndDate('');
        if (is_active == true) {
            setActiveSection([]);
        } else {
            setActiveSection([index]);
        }
    }

    // handle scroll
    const _handleScroll = event => {
        let { y } = event.nativeEvent.contentOffset;
        yPosition.current = y;
    };

    // handle start date
    const _handleStartDate = start_date => {
        setStartDate(start_date);
    };

    //handle end date
    const _handleEndDate = end_date => {
        setEndDate(end_date);
    };

    // handling download
    const _handleDownload = async (data, type) => {
        let is_valid = validateFields(data);
        if (is_valid == true) {
            if (Platform.OS == 'android') {
                let is_permission_enabled = await _checkPermission();
                if (is_permission_enabled == false) {
                    return;
                }
            }
            if (type == 1) {
                _getReports(data.id);
            } else {
                _getPDF(data.id);
            }
        }
    };

    const toISODate = dmy => {
        const [day, month, year] = dmy.split('-');
        return `${year}-${month}-${day}`;
    };

    // dates validation
    const validateFields = data => {
        // const start_date = new Date(startDate);
        // const end_date = new Date(endDate);
        const start_date = new Date(toISODate(startDate));
        const end_date = new Date(toISODate(endDate));
        if (data.id != 3) {
            if (startDate.length == 0) {
                Toast.show({ type: 'failure', text1: 'Start date is required' });
                return false;
            }
            if (endDate.length == 0) {
                Toast.show({ type: 'failure', text1: 'End date is required' });
                return false;
            }

            console.log(' start_date', start_date, end_date, startDate, endDate);
            if (start_date > end_date) {
                Toast.show({
                    type: 'failure',
                    text1: 'Start date must be less than end date',
                });
                return false;
            }
        } else {
            if (startDate.length == 0) {
                Toast.show({ type: 'failure', text1: 'Start date is required' });
                return false;
            }
        }
        return true;
    };

    // handling permission
    const _checkPermission = async () => {
        // let deviceVersion = DeviceInfo.getSystemVersion();
        let deviceVersion = DeviceInfo.getSystemVersion();
        let permission_check = await PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        );
        if (deviceVersion >= 11) {
            //let granted = PermissionsAndroid.RESULTS.GRANTED;
            return true;
        } else {
            if (permission_check == false) {
                return _requestPermission();
            } else {
                return true;
            }
        }
    };

    // request permission
    const _requestPermission = async () => {
        let permission_request = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        );
        if (
            permission_request == 'granted' ||
            permission_request == 'unavailable'
        ) {
            return true;
        } else {
            Toast.show({
                type: 'failure',
                text1: 'Please enable storage permission to proceed.',
            });
            return false;
        }
    };

    // reversing date format
    const _reverseDateFormat = date => {
        return date.toString().split('-').reverse().join('-');
    };

    // downloading the file from url
    async function _downloadFile(file_url) {
        console.log('file_url', file_url);
        const { config, fs } = RNFetchBlob;
        let fileName = file_url
            .substring(file_url.lastIndexOf('/') + 1, file_url.length)
            .split('?')[0]
            .trim(); //get file name from link
        let RootDir = fs.dirs.DownloadDir; //assigns rootDir to downloads folder
        let options = {
            fileCache: true,
            addAndroidDownloads: {
                path: RootDir + '/' + fileName, //sets file name into downloads folder
                description: 'Downloading file',
                notification: true,
                useDownloadManager: true,
            },
            path: RNFetchBlob.fs.dirs.DocumentDir + '/' + fileName,
        };
        config(options)
            .fetch('GET', file_url)
            .then(res => {
                if (Platform.OS === 'ios') {
                    RNFetchBlob.ios.openDocument(res.data);
                    setTimeout(() => {
                        setApiLoading(false);
                    }, 800);
                } else {
                    Toast.show({ type: 'success', text1: 'File downloaded' });
                    setApiLoading(false);
                }
                setStartDate('');
                setEndDate('');
            })
            .catch(err => {
                console.log('err', err);
                Toast.show({ type: 'failure', text1: 'Download failed' });
                setApiLoading(false);
            });
    }

    // API - common api to get the reports
    const _getReports = async (id) => {
        setApiLoading(true);
        let api =
            id == 1
                ? 'profile/capitalgain-report'
                : id == 2
                    ? 'profile/transaction-report'
                    : 'profile/holdings-report';
        let is_get = false;
        let params = null;

        if (id != 3) {
            params = {
                from_date: _reverseDateFormat(startDate),
                till_date: _reverseDateFormat(endDate),
            };
        } else {
            params = {
                as_on: _reverseDateFormat(startDate),
            };
        }

        console.log('params ::', params);

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response:', response, params);

            if (response.status_code == 200) {
                if (response.data?.url != null && response.data?.url != undefined) {
                    await _downloadFile(response.data.url);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            console.log(api, 'error |', error);
        }
    };

    // API - common api to get the PDF
    const _getPDF = async (id) => {
        setPdfApiLoading(true);
        let api =
            id == 1
                ? 'profile/capitalgain-html'
                : id == 2
                    ? 'profile/transaction-html'
                    : 'profile/holdings-html';
        let is_get = false;
        let params = null;
        let isV2 = (id == 3) ? true : false;

        if (id != 3) {
            params = {
                from_date: _reverseDateFormat(startDate),
                till_date: _reverseDateFormat(endDate),
            };
        } else {
            params = {
                as_on: _reverseDateFormat(startDate),
            };
        }

        try {
            let response = await Service(is_get, api, params, undefined, isV2);
            console.log(api, 'response:', response, params);

            if (response.status_code == 400 || response.status == 'error') {
                Toast.show({ type: 'failure', text1: response.message });
                setPdfApiLoading(false);
                return;
            }

            const report_name =
                id == 1
                    ? 'capital-gain-report'
                    : id == 2
                        ? 'transaction-report'
                        : 'holdings-report';
            const file_name = `${report_name}-${Date.now()}`;

            const html_with_logo = typeof response === 'string'
                ? response.replace(
                    /(<img\b[^>]*\bclass=["'][^"']*\bheader-logo\b[^"']*["'][^>]*\bsrc=)(["'])\2/i,
                    `$1"${REPORT_LOGO_DATA_URI}" style="margin-top:8px;margin-right:8px"`,
                )
                : response;

            // A4 landscape in points (72 dpi): 842 x 595
            let options = {
                html: html_with_logo,
                fileName: file_name,
            };

            let pdf = await RNHTMLtoPDF.convert(options);

            if (Platform.OS === 'ios') {
                RNFetchBlob.ios.openDocument(pdf.filePath);
            } else {
                const dest_path = `${RNFetchBlob.fs.dirs.DownloadDir}/${file_name}.pdf`;
                await RNFetchBlob.fs.cp(pdf.filePath, dest_path);
                RNFetchBlob.android.addCompleteDownload({
                    title: `${file_name}.pdf`,
                    description: 'Report downloaded',
                    mime: 'application/pdf',
                    path: dest_path,
                    showNotification: true,
                });
                Toast.show({ type: 'success', text1: 'File downloaded' });
            }

            setStartDate('');
            setEndDate('');
            setPdfApiLoading(false);
        } catch (error) {
            console.log(api, 'error |', error);
            Toast.show({ type: 'failure', text1: 'Download failed' });
            setPdfApiLoading(false);
        }
    };

    // INLINE - COMPONENT render content
    const _renderHeader = (content, index, is_active, section) => {
        return (
            <Fragment>
                <View>
                    <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop16]} />
                    <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingTop16, Styles.spaceBetween]}
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() =>
                            _handleAccordionHeader(content, index, is_active, section)
                        }>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            {content.heading}
                        </Text>

                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, is_active == true ? Styles.transForm180 : null]} />
                    </TouchableOpacity>

                    {content.isDate != true && (
                        <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.paddingTop16]} />
                    )}
                </View>
            </Fragment>
        );
    };

    // INLINE - COMPONENT render content
    const _renderContent = data => {
        console.log('data::', data);

        return (
            <View>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginHorizontal16, Styles.overFlow, Styles.marginVertical16]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <View style={[Styles.flexOne]}>
                            {data.isDate == 'true' ? (
                                <DateRangePicker startDate={startDate}
                                    endDate={endDate}
                                    onSetStartDate={_handleStartDate}
                                    onSetEndDate={_handleEndDate}
                                    is_both_date={true} />
                            ) : (
                                <DateRangePicker startDate={startDate}
                                    onSetStartDate={_handleStartDate}
                                    is_both_date={false} />
                            )}
                        </View>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.rowCenter, data.isDate == 'true' ? [Styles.paddingBottom16] : [Styles.marginVertical24]]}>
                        <View style={[Styles.flexOne]}>
                            <PrimaryButton label={'Download report'}
                                loading={apiLoading}
                                type={1}
                                isDisabled={false}
                                onPress={() => _handleDownload(data, 1)} />
                        </View>

                        <View style={[Styles.flexOne, Styles.marginLeft10]}>
                            <SecondaryButton label={'Download PDF'}
                                type={1}
                                loaderColor={COLORS.PRIMARY_COLOR}
                                loading={pdfApiLoading}
                                onPress={() => _handleDownload(data, 2)} />
                        </View>
                    </View>
                </View>
                <View style={[Styles.height1, Styles.width328, Styles.backgroundColorLightGrey, Styles.marginTop16, Styles.alignSelfCenter]} />
            </View>
        );
    };

    return (
        <SafeAreaView
            style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1} marginBottom={false} label={'Reports'} />

            <ScrollView
                bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}
                ref={scrollRef}
                onScroll={_handleScroll}
                scrollToOverflowEnabled={true}
                contentContainerStyle={[activeSection.length == 0]}
                style={[Styles.flexOne]}>
                <Fragment>
                    <Accordion activeSections={activeSection}
                        touchableComponent={View}
                        sections={REPORT_DETAILS}
                        renderHeader={_renderHeader}
                        renderContent={_renderContent} />
                </Fragment>
            </ScrollView>
        </SafeAreaView>
    );
}
