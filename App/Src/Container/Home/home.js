/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : react-native-encrypted-storage,react-native-orientation-locker,@react-navigation/native,@react-native-community/netinfo,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect, Fragment, useRef } from 'react';
import { useSelector } from 'react-redux';
import { View, AppState, Text, FlatList, ScrollView, KeyboardAvoidingView, TouchableOpacity, ImageBackground, Image, ActivityIndicator, LogBox, Platform, Linking, Alert } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import EncryptedStorage from 'react-native-encrypted-storage';
import Orientation from 'react-native-orientation-locker';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';
import { OneSignal } from 'react-native-onesignal';
import Carousel from 'react-native-reanimated-carousel';

// manual import
import { Store } from '../../../Store';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle } from '../../Components/FormElement';
import { WelcomeModal, IndexFundModal, HowItWorksModal, AccountOpeningModal, UpdateNomineeModal, FatcaUpdatesModal } from '../../Components/Modal';
import { FundCard, GoalCard, MfCard, KYCCard, InvestmentSummaryCard, KYCStatusCard, ImportFundCard, FundCardV2 } from '../../Components/Cards';
import { HomeBanner, Statusbar } from '../../Components/Banner';
import { TabHeader } from '../../Components/Header';
import { Calculator } from '../../Components/Calculator';
import { Service } from '../../../Service';
import { _getSignupProgress, _getGeneralData, _getNotificationCount } from '../../../Helper';
import { IFSHIndicator } from '../../Components/Activity-Indicator';

const BANNER_LIST = [
    {
        type: 1,
        image_url: require('../../../Assets/images/import-banner.png'),
    },
    {
        type: 2,
        image_url: require('../../../Assets/images/start-sip-banner.png'),
    },
];

export default function Home() {

    //useSelector variable
    const NOTIFICATION_COUNT = useSelector((state) => state.Reducer.NOTIFICATION_COUNT ? state.Reducer.NOTIFICATION_COUNT : null);
    const ACCOUNT_MODAL_STATUS = useSelector((state) => state.Reducer.ACCOUNT_STATUS)
    // user-name from redux
    const CUSTOMER_NAME = useSelector((state) => state.Reducer.USER_DATA?.name != undefined ? state.Reducer.USER_DATA?.name : null);
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // reference variables
    const onlineRef = useRef(true);
    const scrollRef = useRef(null);
    const targetRef = useRef(null);
    const bannersRef = useRef();
    const appState = useRef(AppState.currentState);
    const { isConnected } = useNetInfo();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);
    const [showIndexFundModal, setShowIndexFundModal] = useState(false);
    const [isInvested, setInvestedStatus] = useState(false);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [goalList, setGoalList] = useState([]);   // goal-list array
    const [pendingGoalList, setPendingGoalList] = useState([]);    // pending_goal  array
    const [mutualFundList, setMutualFundList] = useState([]);   // mf_categories array
    const [fundList, setFundList] = useState([]);   // Fund-list data
    const [bannerData, setBannerData] = useState([]);  // Banner-list array
    const [kycStatus, setKycStatus] = useState(false);
    const [kycData, setKycData] = useState([]);   // KYC status related data object
    const [basketData, setBasketData] = useState([]); // basket data
    const [investmentData, setInvestmentData] = useState(); // investment data
    const [howItWorkModal, setHowItWorkModal] = useState(false);
    const [accountModal, setAccountModal] = useState(false);
    const [homeData, setHomeData] = useState({});
    const [appStateVisible, setAppStateVisible] = useState(appState.current);
    const [NFOList, setNFOList] = useState([]);
    const [videosList, setVideosList] = useState([]);
    const [showCalculator, setShowCalculator] = useState(false);
    const [activeBanner, setActiveBanner] = useState(0);
    const [externalInvestmentData, setExternalInvestmentData] = useState(null);
    const [isMasked, setIsMasked] = useState(false);
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);
    const [bannerList, setBannerList] = useState([]);
    const [showFatcaUpdateModal, setShowFatcaUpdateModal] = useState(false);

    // Callback  - initial_callback on screen_focused
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            _getInitialHomeData();
            _signupProgress();      // initial get signup progress data
            _getNotificationId();
            _getFamilyMembersList();
        })
        return subscribe;
    }, [isFocused]);

    // Callback - initial_callback get user data
    useEffect(() => {
        const unSubscribe = navigation.addListener('focus', () => {
            _getUserData();
            _notificationCount();

        });
        return unSubscribe;
    }, [navigation]);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            appState.current = nextAppState;
            setAppStateVisible(appState.current);
        });

        return () => {
            subscription.remove();
        };
    }, []);

    // useEffect(() => {
    //     console.log('net info from home |', isConnected);
    //     if (isConnected == false) {
    //         navigation.navigate('connectivityErrorHome', { type: 3 });
    //     }
    // }, [isConnected]);

    // Callback  - check_network_status
    // useEffect(() => {
    //     Orientation.lockToPortrait();   // lock App orientation to portrait mode 
    //     _handleWelcomeModal();
    //     const unsubscribe = NetInfo.addEventListener(state => {
    //         onlineRef.current = state.isConnected;
    //         if (state.isConnected == false && appStateVisible == 'active') {
    //             navigation.navigate('connectivityErrorHome', { type: 3 });
    //             // setTimeout(() => {
    //             //     if (onlineRef.current == false && appStateVisible == 'active') {
    //             //         navigation.navigate('connectivityErrorHome', { type: 3 });
    //             //     }
    //             // }, 1000);
    //         }
    //     });
    //     return unsubscribe;
    // }, []);

    // handle import
    const _handleImport = () => {
        navigation.navigate('external-portfolio');
    }

    // get signup progress
    async function _signupProgress() {
        setPageLoadingStatus(true);
        let update_signup_progress = await _getSignupProgress();
        if (update_signup_progress.status_code == 200) {
            setKycStatus(update_signup_progress.data.kyc_data.is_kyc_compliant);
        }
    }

    // handle goal navigation
    function _handleGoalNavigation() {
        navigation.navigate('lifegoals');
    }

    // handle goal navigation
    function _handleQuickAction(navigation_id) {
        navigation.navigate(navigation_id);
    }

    const _handleYoutubePlayer = (item) => {
        navigation.navigate('youtube-player', {
            id: item?.video_id
        });
    }

    function _handleExploreNavigation() {
        navigation.navigate('explorefund');
    }

    function _handleLearncard() {
        setHowItWorkModal(true);
    }

    const _handleBanners = async (banner) => {
        if (banner.type == 1) {
            // await Store.dispatch({ type: 'UPDATE_PORTFOLIO_FILTER', payload: { family_id: -1, investment_type: 2 } });
            // navigation.navigate('portfolio');
            navigation.navigate('fetch-external-portfolio');
            // navigation.navigate('external-portfolio', {
            //     portfolio_imported: previousImportDetails.external_portfolio_imported
            // });
        } else if (banner.type == 2) {
            navigation.navigate('explorefund');
        } else if (banner.type == 3) {
            navigation.navigate('rebalance', { id: homeData?.rebalance_run_id});
        }
    }

    // handle kyc card navigation
    async function _handleKyc() {
        if (kycData.status == 0) {
            navigation.navigate('verifypan');
        } else {
            navigation.navigate('kycSummary', { status: kycStatus });
        }
    }

    // handle welcome modal
    async function _handleWelcomeModal() {
        let welcome_modal_shown = await EncryptedStorage.getItem('@WELCOME_MODAL');
        if (welcome_modal_shown != 'true') {
            setShowWelcomeModal(true);
            await EncryptedStorage.setItem('@WELCOME_MODAL', "true");
        } else {
            setShowWelcomeModal(false);
        }
    }

    // navigation
    function _navigateTo(nav_id, params) {
        navigation.navigate(nav_id, params);
    }

    // navigation
    async function _openWhatsapp() {
        let url = `whatsapp://send?phone=${+919009003487}&text=${''}`;
        let indexFund_url = 'https://indexfundssahihai.com/contact-us'

        try {
            const supported = await Linking.canOpenURL(url);

            if (supported == true) {
                await Linking.openURL(url);
            } else {
                await Linking.openURL(indexFund_url);
            }
        } catch (error) {
            console.log('error |', error);
        }
    }

    const _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }

    // handle fatca updates modal
    const _handleFatcaUpdates = (status) => {
        setShowFatcaUpdateModal(false);
        if (status) {
            navigation.navigate('fatcaUpdates');
        }
    }

    // handel indexFund modal
    function _handleIndexFundModal(status) {
        setShowIndexFundModal(false);
        if (status) {
            // navigation.navigate('investmentSummary');
            // need to confirm this navigation screen
        }
    }

    function _handleHowItWork(status) {
        setHowItWorkModal(false);
    }

    // handel kyc navigation
    function _handleKycNavigation(type) {
        if (type == 0) {
            navigation.navigate('verifypan');
        } else if (type == 1 || type == 3) {    // 
            navigation.navigate('kycSummary', {
                status: kycStatus
            })
            // navigation.navigate('kycSummary', { status: kycStatus });
        } else if (type == 2) {
            setApiLoading(true);
            _getEsignUrl();
        } else if (type == 5) {
            //  navigation.navigate('kycSummary', {
            //     status: kycStatus
            // })
            navigation.navigate('explorefund');
        }
    }


    // handle basket navigation
    function _handleBasketNavigation(data) {
        navigation.navigate('detail', { data: data });
    }

    // handle  notification count
    const _notificationCount = async () => {
        await _getNotificationCount();
    };
    // get user data
    const _getUserData = async () => {
        await _getGeneralData();
    };

    // API - family members list for filter
    async function _getFamilyMembersList() {
        let is_get = true;
        let api = 'family/get';
        let params = null;

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                if (response?.data?.length != 0) {
                    let list = response?.data;
                    list = list?.map((item, index) => {
                        return {
                            ...item,
                            id: item.family_detail_id
                        }
                    });

                    let family_list = [{ id: null, name: 'All' }, { id: -1, name: 'My portfolio' }].concat(list);
                    Store.dispatch({ type: 'UPDATE_FAMILY_MEMBERS', payload: family_list ?? [] });
                }
            }
        } catch (error) {
            setApiLoading(false);
        }
    }

    // API  - GET: home_screen default_data
    async function _getInitialHomeData() {
        let get = true;
        let api = 'home/get';
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log(api, 'respose |', JSON.stringify(response));

            if (response.status_code == 200) {
                let data = response.data;
                let kyc_data = response.data.kyc;
                // update variables
                setHomeData(data);
                setFundList(data.fund_list);
                setGoalList(data.goal);
                setBannerData(data.banner_data);
                setPendingGoalList(data.pending_goal);
                setMutualFundList(data.mf_categories);
                setBasketData(data.basket);
                setNFOList(data?.nfo_list ?? []);
                setVideosList(data?.videos ?? []);

                if (data['signup_progress'] == "INVESTED") {
                    let masked_status = await EncryptedStorage.getItem('@MASKED_STATUS');
                    if (masked_status === 'TRUE') {
                        setIsMasked(true);
                    } else {
                        setIsMasked(false);
                    }
                    setInvestedStatus(true);
                    setInvestmentData(data.investment_data);
                    setExternalInvestmentData(data?.external_investment_data);
                }

                // update kyc-status if it's not empty
                if (Object.keys(kyc_data).length != 0) {
                    setKycData(kyc_data);
                    if (kyc_data.status == 0 && ACCOUNT_MODAL_STATUS == false && showWelcomeModal == false) {
                        setAccountModal(true);
                    }
                };

                if (data?.external_portfolio_imported == true) {
                    setBannerList(BANNER_LIST.slice(1));
                } else {
                    setBannerList(BANNER_LIST);
                }

                // update notification-count to redux
                Store.dispatch({
                    type: 'NOTIFICATION',
                    payload: data.notification_count
                });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };

            let user_data = Store.getState().Reducer.USER_DATA;
            // if (user_data?.fatca_updated == false) {
            //     setShowFatcaUpdateModal(true);
            // } else
            if (!PROFILE?.nominee_updated) {
                setShowUpdateNomineeModal(true);
            }

            setPageLoadingStatus(false);

        } catch (error) {
            Toast.show({ type: 'failure', text1: 'error' });
            setPageLoadingStatus(false);
        }
    };

    // API  - GET: E-sign url
    async function _getEsignUrl() {
        let get = true;
        let api = 'kyc/create-esign';
        let params = null;
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                navigation.navigate('webview', { url: response.data.redirect_url, title: 'E-sign', type: 3 });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });

        }
    }

    // Player Id from One signal
    const _getNotificationId = async () => {
        try {
            let permission = await OneSignal.Notifications.getPermissionAsync();
            let device_id = await OneSignal.User.pushSubscription.getIdAsync();
            if (device_id && permission) {
                // Alert.alert("ID - "+device_id)
                _saveNotificationId(device_id);
            }
        } catch (error) {
            console.error('Error getting notification ID:', error);
        }
    };


    // API - save notification id
    async function _saveNotificationId(device_id) {
        let get = false;
        let api = 'notification/save-id';
        let params = {
            player_id: device_id
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
            }
        }
        catch (error) {
            Toast.show({ type: 'failure', text1: error });

        }
    }

    // INLINE COMPONENT for the basket card 
    function BasketCard(props) {
        let background_colour = props.data.color;
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.Width144, Styles.borderRadius20, Styles.padding4, { backgroundColor: background_colour }, props.index != basketData?.length - 1 && [Styles.marginRight16]]}
                onPress={() => { _handleBasketNavigation(props.data) }}>

                <View style={[Styles.padding8, Styles.borderRadius20, Styles.backgroundColorWhite]}>
                    <Image source={{ uri: props.data.icon }}
                        resizeMode='contain'
                        style={[Styles.Width38, Styles.height28, Styles.marginBottom6]} />

                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorLightBlack, Styles.marginBottom14]}>
                        {props.data.name?.replace(' ', '\n')}
                    </Text>
                    {/* <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorLightBlack, Styles.marginBottom2]}>
                        Avg Returns
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize10, Styles.lineHeight14, { color: '#04B488' }]}>
                        {props.data?.returns?.returns_percentage_text}
                    </Text> */}
                </View>

                <Text style={[Styles.poppinsSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.textAlignCenter, Styles.colorGrey, Styles.marginTop4]}>
                    {props.data?.description}
                </Text>
            </TouchableOpacity>
        )
    }

    const _handleCloseAccountModal = () => {
        setAccountModal(false);
    }

    const _handleAccountButton = (type) => {
        if (type == 1) {
            setAccountModal(false);
            Store.dispatch({ type: 'ACCOUNT_MODAL_STATUS', data: true });
        } else if (type == 2) {
            setAccountModal(false);
            navigation.navigate('verifypan');
            Store.dispatch({ type: 'ACCOUNT_MODAL_STATUS', data: true });
        }
    }

    // handling calculator accordian
    const _toggleCalculator = (status) => {
        setShowCalculator(status);
        if (status) {
            setTimeout(() => {
                targetRef.current?.measureLayout(scrollRef.current, (x, y) => {
                    scrollRef.current.scrollTo({ y, animated: true });
                });
            }, 100);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}>

                {/* Header  - navigation tab =>  //? 'drawer-screen-button', 'user-name' and 'notification-button' */}
                {/* <TabHeader
                    notificationCount={NOTIFICATION_COUNT} /> */}
                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.padding16]}>
                    <View style={[Styles.rowCenter]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => navigation.openDrawer()}>
                            <Icon name={'profile-circle'}
                                size={CONSTANTS.Width24}
                                color={'#1D1B20'} />
                        </TouchableOpacity>

                        <View style={[Styles.marginLeft12]}>
                            <Text style={[Styles.interSemiBold, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }, Styles.marginBottom2, Styles.width224]}
                                numberOfLines={1}
                                ellipsizeMode={'tail'}>
                                Hi{CUSTOMER_NAME != null ? `, ${CUSTOMER_NAME}` : ''}
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, { color: COLORS.LIVER }]}>
                                Start planning for your future
                            </Text>
                        </View>
                    </View>

                    <View style={[Styles.rowCenter]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _openWhatsapp()}>
                            <Icon name={'whatsapp'}
                                size={CONSTANTS.Width24}
                                color={'#006048'} />
                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _navigateTo('notification', undefined)}
                            style={[Styles.marginLeft20]}>
                            <Icon name={'notification'}
                                size={CONSTANTS.Width24}
                                color={'#1D1B20'} />
                        </TouchableOpacity>

                        {
                            (NOTIFICATION_COUNT > 0) &&
                            <View style={[Styles.position, { top: -8, right: -8 }]}>
                                <View style={[Styles.borderRadius10, Styles.heightWidth20, Styles.backgroundColorBlue, Styles.justifyCenter]}>
                                    <Text style={[Styles.fontSize10, Styles.lineHeight17, Styles.interRegular, Styles.alignSelfCenter, Styles.colorWhite]}>
                                        {
                                            (NOTIFICATION_COUNT <= 99) ? (NOTIFICATION_COUNT) : '99+'
                                        }
                                    </Text>
                                </View>
                            </View>
                        }
                    </View>
                </View>

                {
                    (pageLoading) ?
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            {/* <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} /> */}
                            <IFSHIndicator type={2} />
                        </View>
                        :
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            ref={scrollRef}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom48]}
                            showsVerticalScrollIndicator={false}>


                            {/* Header  -Banner || Investment-Summary-Card */}
                            {
                                (isInvested == false) ?
                                    <HomeBanner />
                                    :
                                    <View>
                                        {/* your investment */}
                                        <SectionTitle title={'Your investments'} />

                                        <View style={[Styles.paddingHorizontal16]}>

                                            {/* investment summary card */}
                                            <InvestmentSummaryCard data={investmentData}
                                                externalData={externalInvestmentData}
                                                type={1}
                                                isMasked={isMasked}
                                                onPressCard={() => _navigateTo('portfolio')} />
                                        </View>
                                    </View>
                            }

                            {/* kyc status card */}
                            <Fragment>
                                {
                                    (kycData.status != 0 && kycData.status != null && kycData.status != 6) &&
                                    <KYCStatusCard
                                        type={kycData.status}
                                        apiLoading={apiLoading}
                                        onPress={_handleKycNavigation} />
                                }
                            </Fragment>

                            {
                                (homeData?.show_external_portfolio_banner) &&
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.paddingLeft16, Styles.marginTop16]}
                                    onPress={() => _handleBanners({ type: 1 })}>
                                    <Image source={require('../../../Assets/images/external_import.png')}
                                        resizeMode={'contain'}
                                        style={[Styles.width328, Styles.height144]} />

                                    <Text style={[Styles.interRegular, Styles.fontSize10, Styles.position, { color: '#EAEAEA', left: CONSTANTS.Width32, top: CONSTANTS.Width58 }]}>
                                        Last update: {homeData?.external_portfolio_imported_on}
                                    </Text>
                                </TouchableOpacity>
                            }

                            {/* Rebalance banner disabled */}
                            {
                                (homeData?.rebalance_available == true) &&
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.paddingLeft16, Styles.marginTop16]}
                                    onPress={() => _handleBanners({ type: 3 })}>
                                    <Image source={require('../../../Assets/images/rebalance-banner.png')}
                                        resizeMode={'cover'}
                                        style={[Styles.width328, Styles.height144, Styles.borderRadius24]} />
                                </TouchableOpacity>
                            }

                            <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                                <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }]}>
                                    Quick action
                                </Text>

                                <View style={[Styles.rowCenter, Styles.marginVertical16]}>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handleQuickAction('manageSip')}>
                                        <Image source={require('../../../Assets/images/manage-sips.png')}
                                            resizeMode={'contain'}
                                            style={[Styles.width156, Styles.height144]} />
                                    </TouchableOpacity>

                                    <View style={[Styles.marginLeft16]}>
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _handleQuickAction('manage-family')}>
                                            <Image source={require('../../../Assets/images/family-portfolio.png')}
                                                resizeMode={'contain'}
                                                style={[Styles.width156, Styles.height64, Styles.marginBottom16]} />
                                        </TouchableOpacity>
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _handleQuickAction('reports')}>
                                            <Image source={require('../../../Assets/images/download-reports.png')}
                                                resizeMode={'contain'}
                                                style={[Styles.width156, Styles.height64]} />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                {
                                    (NFOList?.length > 0) && (
                                        <Fragment>
                                            <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }]}>
                                                Fresh opportunities (NFO's)
                                            </Text>

                                            <FlatList data={NFOList}
                                                bounces={false}
                                                showsVerticalScrollIndicator={false}
                                                keyboardShouldPersistTaps={'always'}
                                                numColumns={2}
                                                overScrollMode={'never'}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                contentContainerStyle={[Styles.marginTop10, { width: '100%' }]}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <TouchableOpacity key={index}
                                                            activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => _navigateTo('fundDetail', { fundId: item.mf_id })}
                                                            style={[Styles.flexOne, Styles.spaceBetween, Styles.marginBottom16, Styles.padding12, Styles.borderWidth2, Styles.borderRadius20, { borderColor: '#E3E3E3' }, index % 2 == 0 && [Styles.marginRight16]]}>
                                                            <View>
                                                                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom8]}>
                                                                    <Image source={{ uri: item?.image }}
                                                                        resizeMode={'contain'}
                                                                        style={[Styles.heightWidth24]} />
                                                                    <View style={[Styles.paddingVertical2, Styles.paddingHorizontal6, Styles.borderRadius24, { backgroundColor: '#EEF8FF' }]}>
                                                                        <Text style={[Styles.interMedium, Styles.fontSize8, Styles.lineHeight12, Styles.colorBlue]}>
                                                                            NFO
                                                                        </Text>
                                                                    </View>
                                                                </View>

                                                                <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#1D1B20' }, Styles.marginBottom12]}>
                                                                    {item?.fund_name}
                                                                </Text>
                                                            </View>

                                                            <Text style={[Styles.interRegular, Styles.fontSize8, Styles.lineHeight14, { color: '#7C7E8C' }]}>
                                                                End date: <Text style={[Styles.interMedium, { color: '#1D1B20' }]}>{item?.nfo_end_date}</Text>
                                                            </Text>
                                                        </TouchableOpacity>
                                                    )
                                                }} />
                                        </Fragment>
                                    )
                                }

                                <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }, Styles.marginBottom2]}>
                                    Alpha on Index Select
                                </Text>
                                <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight14, { color: '#1D1B20' }, Styles.marginBottom16]}>
                                    Selecting Better Index Funds Through a Proven Framework
                                </Text>
                            </View>

                            <FlatList data={basketData}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                showsHorizontalScrollIndicator={false}
                                keyboardShouldPersistTaps={'always'}
                                horizontal={true}
                                overScrollMode={'never'}
                                keyExtractor={(item, i) => `key-${i}`}
                                contentContainerStyle={[Styles.paddingHorizontal16]}
                                renderItem={({ item, index }) => {
                                    return (
                                        <BasketCard data={item}
                                            index={index} />
                                    )
                                }} />

                            {
                                bannerList?.length > 0 && (
                                    <View style={[Styles.marginTop16]}>
                                        <Carousel ref={bannersRef}
                                            data={bannerList}
                                            width={CONSTANTS.Width}
                                            height={CONSTANTS.Width144}
                                            onSnapToItem={(index) => setActiveBanner(index)}
                                            autoPlay={true}
                                            loop={true}
                                            renderItem={({ item, index }) => {
                                                return (
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        style={[Styles.paddingLeft16]}
                                                        onPress={() => _handleBanners(item)}>
                                                        <Image source={item?.image_url}
                                                            resizeMode={'contain'}
                                                            style={[Styles.width328, Styles.height144]} />
                                                    </TouchableOpacity>
                                                )
                                            }} />

                                        <View style={[Styles.row, Styles.center, Styles.marginTop16]}>
                                            {
                                                (bannerList).map((item, index) => <View style={[Styles.width6, Styles.height6, Styles.borderRadius10, (index == activeBanner) ? [Styles.backgroundColorBlue] : [{ backgroundColor: '#1C359F1A' }], index != 2 && [Styles.marginRight8]]} />)
                                            }
                                        </View>
                                    </View>
                                )
                            }

                            {/* explore top funds */}
                            {
                                (fundList) &&
                                <View style={[Styles.marginTop24, Styles.paddingTop24, Styles.paddingBottom8, { backgroundColor: '#EEF8FF' }]}>

                                    <View style={[Styles.paddingHorizontal16]}>
                                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom2]}>
                                            <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }]}>
                                                Index in focus
                                            </Text>

                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => _handleExploreNavigation()}>
                                                <Text style={[Styles.interMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorBlue]}>
                                                    See all funds
                                                </Text>
                                            </TouchableOpacity>
                                        </View>

                                        <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight14, { color: '#1D1B20' }]}>
                                            Curated funds to invest in
                                        </Text>
                                    </View>

                                    <View style={[Styles.marginTop16]}>
                                        <FlatList data={fundList}
                                            bounces={false}
                                            showsVerticalScrollIndicator={false}
                                            showsHorizontalScrollIndicator={false}
                                            keyboardShouldPersistTaps={'always'}
                                            initialNumToRender={2}
                                            horizontal={true}
                                            overScrollMode={'never'}
                                            keyExtractor={(item, i) => `key-${i}`}
                                            contentContainerStyle={[Styles.paddingHorizontal16]}
                                            renderItem={({ item, index }) => {
                                                return (
                                                    <FundCardV2 data={item}
                                                        cardStyle={[Styles.width270, index != fundList?.length - 1 && [Styles.marginRight16]]} />
                                                )
                                            }} />
                                    </View>
                                </View>
                            }

                            <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, { color: '#151515' }]}>
                                    Hear from our dedicated Investors / Experts
                                </Text>
                            </View>

                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                horizontal={true}
                                keyboardShouldPersistTaps={'always'}
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={[Styles.marginTop8, Styles.paddingLeft16]}>
                                {
                                    videosList?.map((item, index) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                key={index}
                                                onPress={() => _handleYoutubePlayer(item)}
                                                style={[Styles.borderRadius16, Styles.padding8, Styles.marginRight16, { backgroundColor: '#F4F6F9', borderColor: '#E1E7FF' }, Styles.borderWidth2]}>
                                                <View>
                                                    <Image source={{ uri: item?.thumbnail }}
                                                        resizeMode={'cover'}
                                                        style={[Styles.width272, Styles.height153, Styles.borderRadius8]} />

                                                    <View style={[Styles.paddingHorizontal4, Styles.paddingVertical2, Styles.borderRadius100, Styles.rowCenter, Styles.position, { bottom: CONSTANTS.Width12, left: CONSTANTS.Width12, backgroundColor: '#FFFFFFCC' }]}>
                                                        <Icon name={'video-circle'}
                                                            size={CONSTANTS.Width16}
                                                            color={'#151515'}
                                                            style={[Styles.marginRight4]} />

                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                            {item?.duration}
                                                        </Text>
                                                    </View>
                                                </View>

                                                <View style={[Styles.marginTop8, Styles.marginBottom16]}>
                                                    <Text numberOfLines={2}
                                                        style={[Styles.poppinsMedium, Styles.fontSize16, { color: '#000000' }]}>
                                                        {item?.title}
                                                    </Text>
                                                </View>

                                                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingHorizontal8, Styles.paddingVertical6, Styles.backgroundColorWhite]}>
                                                    <View style={[Styles.flexOne, Styles.marginRight8]}>
                                                        <Text numberOfLines={1}
                                                            style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#151515' }]}>
                                                            {item?.speaker_name}
                                                        </Text>
                                                        <Text numberOfLines={1}
                                                            style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight20, { color: '#000000A3' }]}>
                                                            {item?.designation}
                                                        </Text>
                                                    </View>

                                                    <Icon name={'back-arrow'}
                                                        size={CONSTANTS.Width12}
                                                        color={'#151515'}
                                                        style={[Styles.transForm180, Styles.marginRight8]} />
                                                </View>
                                            </TouchableOpacity>
                                        )
                                    })
                                }
                            </ScrollView>

                            <TouchableOpacity style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexStart, Styles.paddingHorizontal16, Styles.marginTop40, Styles.marginBottom16]}
                                activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _toggleCalculator(!showCalculator)}>
                                <View>
                                    <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, Styles.width281, { color: '#1D1B20' }]}>
                                        Return calculator
                                    </Text>
                                    <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight14, Styles.width281, { color: '#1D1B20' }]}>
                                        See how your money could grow
                                    </Text>
                                </View>

                                <Icon name={'chevron-down'}
                                    size={CONSTANTS.Width24}
                                    style={showCalculator ? Styles.transForm180 : []}
                                    color={'#151515'} />
                            </TouchableOpacity>

                            {
                                (showCalculator) && (
                                    <View ref={targetRef}>
                                        <Calculator type={1}
                                            hideHeading={true} />
                                    </View>
                                )
                            }

                            <View style={[Styles.marginTop24, Styles.paddingHorizontal16]}>
                                <Text style={[Styles.interSemiBold, Styles.fontSize18, Styles.lineHeight24, { color: '#1D1B2029' }]}>
                                    Trusted by over a million{'\n'}investors across India
                                </Text>
                            </View>

                            <View style={[Styles.marginTop8, Styles.marginHorizontal16, Styles.padding8, Styles.borderRadius16, Styles.alignSelfFlexStart, Styles.marginBottom150, { backgroundColor: '#F4F4F4' }]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, { color: '#151515' }]}>
                                    AMFI & SEBI registered firm
                                </Text>
                                <View style={[Styles.rowCenter, Styles.marginTop4]}>
                                    <Icon name={'shield-tick'}
                                        size={CONSTANTS.Width16}
                                        color={'#04B488'}
                                        style={[Styles.marginRight4]} />
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, { color: '#23262F' }]}>
                                        ARN-272159
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.height72]} />

                            {/* welcome modal */}
                            {(showWelcomeModal) &&
                                <WelcomeModal
                                    show={showWelcomeModal}
                                    onClose={_handleWelcomeModal} />
                            }

                            {/* index fund modal */}
                            {
                                (showIndexFundModal) &&
                                <IndexFundModal
                                    show={showIndexFundModal}
                                    onClose={_handleIndexFundModal} />
                            }

                            {/* fund manager modal */}
                            {
                                (howItWorkModal) &&
                                <HowItWorksModal
                                    show={howItWorkModal}
                                    onClose={_handleHowItWork} />
                            }

                            {/*  */}
                            {
                                (accountModal == true && showWelcomeModal == false) &&
                                <AccountOpeningModal show={accountModal}
                                    onPressButton={_handleAccountButton}
                                    onClose={() => _handleCloseAccountModal()} />
                            }

                        </ScrollView>
                }

                {
                    (showUpdateNomineeModal) &&
                    <UpdateNomineeModal show={showUpdateNomineeModal}
                        handleClose={_handleUpdateNominee} />
                }

                {/* fatca updates modal */}
                {/* {
                    (showFatcaUpdateModal) &&
                    <FatcaUpdatesModal show={showFatcaUpdateModal}
                        handleClose={_handleFatcaUpdates} />
                } */}
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}