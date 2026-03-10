/* File : family-portfolio.js
 * Description :  family portfolio screen
 *  Author URI : https://evoqins.com
 * Integrations :react-native-linear-gradient, @react-navigation/native, react-native-safe-area-view
 * Version : v1.1
*/

import React, { Fragment, memo, useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, Platform, PermissionsAndroid, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import Toast from "react-native-toast-message";
import RNFetchBlob from 'react-native-blob-util';
import DeviceInfo from "react-native-device-info";
import moment, { invalid } from "moment";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { FamilyCard, PortfolioCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { DateRangePicker, SectionTitle, Switch } from "../../Components/FormElement";
import Accordion from 'react-native-collapsible/Accordion';
import { HoldingsFilterModal, KYCStatusModal, RemoveFamMember } from "../../Components/Modal";
import { Service } from "../../../Service";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";
import { ToastView } from "../../Components/Toast";

//custom tab data
const TAB_DATA = [
    {
        id: 0,
        label: 'Investments'
    },
    {
        id: 1,
        label: 'Profile'
    },
];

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
        heading: 'Current holding report'
    },
];

export default function FamilyPortfolio(props) {

    //use navigation 
    const navigation = useNavigation();

    //useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [holdingLoading, setHoldingLoading] = useState(true);
    const [profileLoading, setProfileLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(0);
    const [famDetailId, setFamDetailId] = useState(props.route.params.familyMemberId);
    const [data, setData] = useState([]);
    const [profileData, setProfileData] = useState([]);
    const [holdingsModalVisible, setHoldingsModalVisible] = useState(false);
    const [typeId, setTypeId] = useState(null);
    const [activeSection, setActiveSection] = useState([]);
    const [apiLoading, setApiLoading] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [removeMemberVisible, setRemoveMemberVisible] = useState(false);
    const [successModal, setSuccessModal] = useState(false);
    const [isExternalPortfolio, setIsExternalPortfolio] = useState(false);
    const [portfolioData, setPortfolioData] = useState({});
    const [removeFamilyModal, setRemoveFamilyModal] = useState(false);

    useEffect(() => {
        if (selectedTab == 0) {
            _famPortfolio(typeId);
        } else if (selectedTab == 1) {
            _getProfileData();
        }
    }, [selectedTab, isExternalPortfolio]);

    useEffect(() => {
        setFamDetailId(props.route.params.familyMemberId);
    }, [props.route.params.familyMemberId]);


    //handling the selected tab of investment and profile
    const _handleSelectTab = (id) => {
        if (id == 0) {
            setSelectedTab(0);
        } else {
            setSelectedTab(1)
        }
    }

    //handling the filter modal 
    const _handleHoldingModal = (status) => {
        setHoldingsModalVisible(status);
    }

    //handle the close modal of the filter
    const _closeModal = (status) => {
        setHoldingsModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = async (id) => {
        // setTypeId(id[0]);
        setTypeId(id);
        _famPortfolio(id);
        setHoldingLoading(true);
        setHoldingsModalVisible(false);
    }

    // INLINE-COMPONENT Processing card
    const ProcessingCard = (props) => {
        let processing_data = props.data;
        return (
            <View style={[Styles.margin16, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                <View style={[Styles.row, Styles.spaceBetween]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.center, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.backgroundColorOrangeYellowLight]}>
                        <Icon name={'clock'}
                            size={CONSTANTS.Width16}
                            color={COLORS.ORANGE_YELLOW}
                            style={[Styles.paddingRight8]} />
                        <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorOrangeYellow]}>
                            Processing amount
                        </Text>
                    </View>

                </View>
                <View style={[Styles.paddingTop8, Styles.paddingLeft2]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight22, Styles.interMedium, Styles.colorBlue]}>
                        {processing_data.total_text}
                        <Text style={[Styles.fontSize10, Styles.lineHeight21, Styles.ItalicRegular, Styles.colorLiteLightGrey]}>
                            {' '}(Will be processed in T+3 Days)
                        </Text>
                    </Text>

                </View>
            </View >
        )
    }

    //handling the holding card to redeem 
    const _handlePortfolio = () => {
        console.log('redeem');
    }

    //IN-LINE COMPONENT FOR THE DESIGN OF THE MEMBER DATA
    const DetailData = (props) => {
        return (
            <View>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular]}>
                    {props.title}
                </Text>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack, Styles.poppinsMedium]}>
                    {props.value}
                </Text>
            </View>
        )
    }

    // handle start date
    const _handleStartDate = (start_date) => {
        setStartDate(start_date);
    }

    //handle the end date
    const _handleEndDate = (end_date) => {
        setEndDate(end_date);
    }

    // reversing date format
    const _reverseDateFormat = (date) => {
        return date.toString().split('-').reverse().join('-');
    }

    // function - handle open & close Accordion
    function _handleAccordionHeader(content, index, is_active, section) {
        setStartDate('');
        setEndDate('');
        if (is_active == true) {
            setActiveSection([]);
        } else {
            setActiveSection([index]);
        }
    };

    // INLINE - COMPONENT render content
    const _renderHeader = (content, index, is_active, section) => {
        return (
            <Fragment>
                <View>
                    {/* < View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop16]} /> */}
                    <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingTop16, Styles.spaceBetween]}
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleAccordionHeader(content, index, is_active, section)}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                            {content.heading}
                        </Text>

                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, (is_active == true) ? Styles.transForm180 : null]} />
                    </TouchableOpacity>

                    {
                        is_active != true &&
                        < View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.paddingTop16]} />
                    }
                </View>
            </Fragment>

        )
    }

    // INLINE - COMPONENT render content
    const _renderContent = (data) => {
        return (
            <View>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginHorizonktal16, Styles.overFlow, Styles.marginVertical16]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <View style={[Styles.flexOne]}>
                            {
                                data.isDate == 'true' &&
                                <DateRangePicker startDate={startDate}
                                    endDate={endDate}
                                    onSetStartDate={_handleStartDate}
                                    onSetEndDate={_handleEndDate}
                                    is_both_date={true} />
                            }

                        </View>
                    </View>

                    <View style={[Styles.paddingHorizontal16]}>
                        <PrimaryButton label={'Download'}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleDownload(data)} />
                    </View>
                </View>
                <View style={[Styles.height1, Styles.width296, Styles.paddingHorizontal16, Styles.backgroundColorLightGrey, Styles.marginTop16, Styles.alignSelfCenter]} />
            </View>
        )
    }

    // handling download
    const _handleDownload = async (data) => {
        let is_valid = validateFields(data);
        if (is_valid == true) {
            if (Platform.OS == 'android') {
                let is_permission_enabled = await _checkPermission();
                if (is_permission_enabled == false) {
                    return;
                }
            }
            //calling api for downloading the report
            if (data.heading == 'Capital gain') {
                _capitalReport();
            } else if (data.heading == 'Transaction') {
                _transactionReport();
            } else if (data.heading == 'Current holding report') {
                _holdingReport();
            }
        }
    }

    // handling permission
    const _checkPermission = async () => {
        // let deviceVersion = DeviceInfo.getSystemVersion();
        let deviceVersion = DeviceInfo.getSystemVersion();
        let permission_check = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
        if (deviceVersion >= 11) {
            granted = PermissionsAndroid.RESULTS.GRANTED;
        } else {
            if (permission_check == false) {
                return _requestPermission();
            } else {
                return true;
            }
        }
    }

    // request permission
    const _requestPermission = async () => {
        let permission_request = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
        if (permission_request == 'granted' || permission_request == 'unavailable') {
            return true;
        } else {
            Toast.show({ type: 'failure', text1: 'Please enable storage permission to proceed.' });
            return false;
        }
    }

    // dates validation
    const validateFields = (data) => {
        if (data.id != 3) {
            if (startDate.length == 0) {
                Toast.show({ type: 'failure', text1: 'Start date is required' });
                return false;
            }
            if (endDate.length == 0) {
                Toast.show({ type: 'failure', text1: 'End date is required' });
                return false;
            }
            if (_reverseDateFormat(startDate) > _reverseDateFormat(endDate)) {
                Toast.show({ type: 'failure', text1: 'Start date must be less than end date' });
                return false;
            }
        }
        return true;
    }

    //handling the removing process of the member
    const _handleRemove = () => {
        setRemoveMemberVisible(true);
    }

    //Function - to make the delete the family modal option false
    const _handleCloseRemoveFam = () => {
        setRemoveMemberVisible(false);
    }

    //Function - to make the success removal of family modal false 
    const _handleRemoveModal = () => {
        setRemoveFamilyModal(false);
    }

    //API - to get the portfolio and investment
    async function _famPortfolio(typeId) {
        let is_get = false;
        let api = 'family/portfolio';
        let params = {
            family_detail_id: famDetailId,
            investment_type: typeId == null ? typeId : parseInt(typeId),
            is_external_portfolio: isExternalPortfolio
        }

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log('response ====> ', JSON.stringify(response.data), params);
            if (response.status_code == 200) {
                setPortfolioData(response.data);
            } else {
                setPortfolioData([]);
                Toast.show({ type: 'failure', text1: response.message });
            }
            setScreenLoading(false);
            setHoldingLoading(false);
        } catch (error) {
            // console.log('api error')
        }
    }

    //API -  to get the profile of the family
    async function _getProfileData() {

        let is_get = false;
        let api = 'family/profile';
        let params = {
            family_detail_id: famDetailId,
        }
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setProfileData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setProfileLoading(false);
        } catch (error) {
            // console.log('api error')
        }
    }

    //API -  to remove member from family
    async function _removeMember() {
        let is_get = false;
        let api = 'family/remove';
        let params = {
            family_detail_id: famDetailId,
        }
        try {
            let response = await Service(is_get, api, params);
            console.log('remove --->', response);
            if (response.status_code == 200) {
                setRemoveMemberVisible(false);
                // navigation.navigate('manage-family');
                setRemoveFamilyModal(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setProfileLoading(false);
        } catch (error) {
            // console.log('api error')
        }
    }

    //API -  to download capital report from family
    async function _capitalReport() {
        let is_get = false;
        let api = 'family/capital-gain-report';
        let params = {
            from_date: _reverseDateFormat(startDate),
            till_date: _reverseDateFormat(endDate),
            family_detail_id: famDetailId,
        }
        try {
            let response = await Service(is_get, api, params);
            console.log('capital report -->', response, params);

            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                _downloadFile(response.data.url);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setProfileLoading(false);
        } catch (error) {
            // console.log('api error')
        }
    }


    //API -  to download transaction report from family
    async function _transactionReport() {
        let is_get = false;
        let api = 'family/transaction-report';
        let params = {
            from_date: _reverseDateFormat(startDate),
            till_date: _reverseDateFormat(endDate),
            family_detail_id: famDetailId,
        }
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                _downloadFile(response.data.url);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setProfileLoading(false);
        } catch (error) {
            // console.log('api error')
        }
    }

    //API -  to download capital report from family
    async function _holdingReport() {
        let is_get = false;
        let api = 'family/holdings-report';
        let params = {
            family_detail_id: famDetailId,
        }

        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                _downloadFile(response.data.url);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setProfileLoading(false);
        } catch (error) {
            // console.log('api error')
        }
    }

    // downloading the file from url
    async function _downloadFile(file_url) {
        const { config, fs } = RNFetchBlob;
        let fileName = file_url.substring(file_url.lastIndexOf('/') + 1, file_url.length).split('?')[0].trim();     //get file name from link
        let RootDir = fs.dirs.DownloadDir;  //assigns rootDir to downloads folder
        let options = {
            fileCache: true,
            addAndroidDownloads: {
                path: RootDir + '/' + fileName,     //sets file name into downloads folder
                description: 'Downloading file',
                notification: true,
                useDownloadManager: true,
            },
            path: RNFetchBlob.fs.dirs.DocumentDir + '/' + fileName,
        };
        config(options)
            .fetch('GET', file_url)
            .then((res) => {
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
            .catch((err) => {
                Toast.show({ type: 'failure', text1: 'Download failed' });
                setApiLoading(false);
            })
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            edges= {CONSTANTS.edges}>

            {/* custom header */}
            <CustomHeader type={1}
                label={data.name} />

            {/* tab elements */}
            <View style={[Styles.height72]}>
                <CustomTab data={TAB_DATA}
                    type={1}
                    spaceAround={true}
                    selectedTab={selectedTab}
                    onPress={_handleSelectTab} />
            </View>

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                style={[Styles.flexOne]}
                showsVerticalScrollIndicator={false}>


                <View style={[Styles.flexGrowOne, Styles.paddingTop8]}>
                    {
                        (selectedTab == 0) ?
                            // investment tab
                            <Fragment>
                                {
                                    (screenLoading) ?
                                        <View style={[Styles.flexGrowOne, Styles.center]}>
                                            {/* <ActivityIndicators color={COLORS.BLUE}
                                                size={CONSTANTS.Width24} /> */}
                                            <IFSHIndicator type={2} />
                                        </View>
                                        :
                                        <View>
                                            <SectionTitle title={'App investment'}
                                                bottom={8} />
                                            <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginBottom16, Styles.marginHorizontal16]} />

                                            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingRight16]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight26, Styles.colorBlack, Styles.marginHorizontal16, Styles.paddingBottom8]}>
                                                    External portfolio
                                                </Text>

                                                <Switch active={isExternalPortfolio}
                                                    onChange={() => setIsExternalPortfolio(!isExternalPortfolio)} />
                                            </View>

                                            <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
                                                <FamilyCard data={portfolioData.summary} />
                                            </View>


                                            {
                                                ((portfolioData.summary != null) && (portfolioData.summary.processing_amount != undefined) && (portfolioData.summary.processing_amount?.total > 0)) &&
                                                <View>
                                                    <ProcessingCard data={portfolioData.summary.processing_amount} />
                                                </View>
                                            }

                                            <View>
                                                <View style={[Styles.paddingTop8, Styles.marginBottom16, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.alignItemsCenter]}>
                                                    <View style={[Styles.width216]}>
                                                        <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.lineHeight24, Styles.colorBlack]}>
                                                            {portfolioData.name}'s Holdings
                                                        </Text>
                                                    </View>
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        style={[Styles.row, Styles.paddingVertical4, Styles.borderRadius16, Styles.backgroundColorLightViolet, Styles.paddingHorizontal10]}
                                                        onPress={() => _handleHoldingModal(true)}>
                                                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlue]}>
                                                            {typeId == null ? 'All' : typeId == 1 ? 'Fund' : typeId == 2 ? 'Goal' : typeId == 3 ? 'Basket' : 'All'}
                                                        </Text>
                                                        <Icon name={'child-arrow'}
                                                            size={CONSTANTS.Width24}
                                                            color={COLORS.BLACK} />
                                                    </TouchableOpacity>

                                                </View>

                                                <View>
                                                    {
                                                        (holdingLoading) ?
                                                            <View style={[Styles.flexGrowOne, Styles.center, Styles.paddingTop76]}>
                                                                {/* <ActivityIndicators color={COLORS.BLUE}
                                                                    size={CONSTANTS.Width24} /> */}
                                                                <IFSHIndicator type={2} />
                                                            </View>
                                                            :
                                                            <View>
                                                                {/* list of holdings */}
                                                                < FlatList data={portfolioData.holdings}
                                                                    bounces={false}
                                                                    overScrollMode={'never'}
                                                                    style={[Styles.flexOne]}
                                                                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32, Styles.paddingHorizontal16]}
                                                                    initialNumToRender={5}
                                                                    showsVerticalScrollIndicator={false}
                                                                    keyExtractor={(item, i) => `key-${i}`}
                                                                    renderItem={({ item, index }) => {
                                                                        return (
                                                                            <View style={[Styles.flexOne, Styles.paddingBottom16]}>
                                                                                <PortfolioCard portfolio={item}
                                                                                    button={false}
                                                                                    onPress={_handlePortfolio} />
                                                                            </View>
                                                                        )
                                                                    }}
                                                                    ListEmptyComponent={() => {
                                                                        return (
                                                                            <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                                                <EmptyScreen
                                                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                                                    title={'No result found'}
                                                                                    message='There is nothing to show right now' />
                                                                            </View>
                                                                        )
                                                                    }}
                                                                />
                                                            </View>
                                                    }
                                                </View>
                                            </View>
                                        </View>
                                }
                            </Fragment>
                            :
                            //profile of the selected family member
                            <Fragment>
                                {
                                    (profileLoading) ?
                                        <View style={[Styles.flexGrowOne, Styles.center, Styles.paddingTop76]}>
                                            {/* <ActivityIndicators color={COLORS.BLUE}
                                                size={CONSTANTS.Width24} /> */}
                                            <IFSHIndicator type={2} />
                                        </View>
                                        :
                                        <View>

                                            {/* member name and id */}
                                            <LinearGradient colors={['#E2E3FF', '#EADEFF']}
                                                style={[Styles.borderRadius16, Styles.marginHorizontal16]}>
                                                <View style={[Styles.paddingVertical16, Styles.paddingHorizontal16, Styles.alignSelfCenter]}>

                                                    <View style={[Styles.row, Styles.alignSelfFlexStart, Styles.alignSelfCenter]}>
                                                        <Image source={require('../../../Assets/images/profile.png')}
                                                            resizeMode="contain" />

                                                        <View style={[Styles.flexOne, Styles.paddingLeft8, Styles.alignSelfCenter]}>
                                                            <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                                {profileData.name}
                                                            </Text>

                                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                                                Customer ID: {profileData.user_id}
                                                            </Text>
                                                        </View>
                                                    </View>


                                                </View>
                                            </LinearGradient>

                                            {/* details of the member */}
                                            <View style={[Styles.marginTop16, Styles.lineHeight20, Styles.marginHorizontal16, Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite]}>
                                                <View style={[Styles.row, Styles.paddingBottom16]}>
                                                    <View style={[Styles.flexOne]}>
                                                        <DetailData title={'Date of Birth'}
                                                            value={profileData.dob} />
                                                    </View>
                                                    <View style={[Styles.flexOne]}>
                                                        <DetailData title={'Gender'}
                                                            value={profileData.gender} />
                                                    </View>
                                                </View>
                                                <View style={[Styles.row, Styles.paddingBottom16]}>
                                                    <View style={[Styles.flexOne]}>
                                                        <DetailData title={'Marital status'}
                                                            value={profileData.marital_status} />
                                                    </View>
                                                    <View style={[Styles.flexOne]}>
                                                        <DetailData title={'Phone number'}
                                                            value={profileData.phone} />
                                                    </View>
                                                </View>
                                                <View style={[Styles.row]}>
                                                    <View style={[Styles.flexOne]}>
                                                        <DetailData title={'Email address'}
                                                            value={profileData.email} />
                                                    </View>
                                                </View>
                                            </View>

                                            {/* reports */}
                                            <View style={[Styles.paddingTop24, Styles.paddingHorizontal16]}>
                                                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                                    Download reports
                                                </Text>
                                                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginTop8, Styles.paddingBottom16]}>
                                                    <Accordion activeSections={activeSection}
                                                        touchableComponent={View}
                                                        sections={REPORT_DETAILS}
                                                        renderHeader={_renderHeader}
                                                        renderContent={_renderContent} />
                                                </View>
                                            </View>

                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.paddingHorizontal16, Styles.paddingTop32, Styles.width178, Styles.paddingBottom86]}
                                                onPress={() => _handleRemove()}>
                                                <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                    Remove from family
                                                </Text>
                                                <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue,]} />
                                            </TouchableOpacity>
                                        </View>
                                }
                            </Fragment>
                    }

                </View>

            </ScrollView>


            {
                (holdingsModalVisible == true) &&
                <HoldingsFilterModal show={holdingsModalVisible}
                    selectedId={typeId}
                    onClose={() => _closeModal()}
                    onChangeFilter={_handleChangeFilter} />
            }

            {
                (removeMemberVisible == true) &&
                <RemoveFamMember show={removeMemberVisible}
                    onContinue={() => _removeMember()}
                    onClose={() => _handleCloseRemoveFam()}
                />
            }

            {
                (removeFamilyModal) &&
                <KYCStatusModal show={removeFamilyModal}
                    type={3}
                    status={1} // 1- Success, 2- Failure
                    kycStatus={false} // kyc complaint or not
                    title={'Successfully'}
                    description={`Family member removed successfully`}
                    onSelect={_handleRemoveModal} />
            }

            {/* ToastView */}
            <ToastView />

        </SafeAreaView >
    )
}