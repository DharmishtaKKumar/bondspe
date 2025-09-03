/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : react-native-encrypted-storage,react-native-orientation-locker,@react-navigation/native,@react-native-community/netinfo,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect, Fragment, useRef } from 'react';
import { useSelector } from 'react-redux';
import { View, AppState, Text, FlatList, ScrollView, KeyboardAvoidingView, TouchableOpacity, ImageBackground, Image, ActivityIndicator, LogBox, Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import EncryptedStorage from 'react-native-encrypted-storage';
import Orientation from 'react-native-orientation-locker';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import NetInfo, { useNetInfo } from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';
import { OneSignal } from 'react-native-onesignal';

// manual import
import { Store } from '../../../Store';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle } from '../../Components/FormElement';
import { WelcomeModal, IndexFundModal, HowItWorksModal, AccountOpeningModal } from '../../Components/Modal';
import { FundCard, GoalCard, MfCard, KYCCard, InvestmentSummaryCard, KYCStatusCard, ImportFundCard } from '../../Components/Cards';
import { HomeBanner, Statusbar } from '../../Components/Banner';
import { TabHeader } from '../../Components/Header';
import { Calculator } from '../../Components/Calculator';
import { Service } from '../../../Service';
import { _getSignupProgress, _getGeneralData, _getNotificationCount } from '../../../Helper';

export default function Home() {

    //useSelector variable
    const NOTIFICATION_COUNT = useSelector((state) => state.Reducer.NOTIFICATION_COUNT ? state.Reducer.NOTIFICATION_COUNT : null);
    const ACCOUNT_MODAL_STATUS = useSelector((state) => state.Reducer.ACCOUNT_STATUS)

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // reference variables
    const onlineRef = useRef(true);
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

    // Callback  - initial_callback on screen_focused
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            _getInitialHomeData();
            _signupProgress();      // initial get signup progress data
            _getNotificationId();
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

    function _handleExploreNavigation() {
        navigation.navigate('explorefund');
    }

    function _handleLearncard() {
        setHowItWorkModal(true);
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

    // handle learn index fund
    function _handleLearn() {
        setShowIndexFundModal(true);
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

    // handel your investment navigation
    function _handleYourInvestment() {
        navigation.navigate('portfolio');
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

    // API  - GET: home_screen default_data
    async function _getInitialHomeData() {
        let get = true;
        let api = 'home/get';
        let params = null;

        try {
            let response = await Service(get, api, params);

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

                if (data['signup_progress'] == "INVESTED") {
                    setInvestedStatus(true);
                    setInvestmentData(data.investment_data);
                }

                // update kyc-status if it's not empty
                if (Object.keys(kyc_data).length != 0) {
                    setKycData(kyc_data);
                    if (kyc_data.status == 0 && ACCOUNT_MODAL_STATUS == false && showWelcomeModal == false) {
                        setAccountModal(true);
                    }
                };

                // update notification-count to redux
                Store.dispatch({
                    type: 'NOTIFICATION',
                    payload: data.notification_count
                });

            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
            setPageLoadingStatus(false);

        } catch (error) {
            Toast.show({ type: 'failure', text1: error });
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
        let permission = OneSignal.Notifications.hasPermission();
        let device_id = await OneSignal.User.pushSubscription.getPushSubscriptionId();
        if (permission === true) {
            _saveNotificationId(device_id);
        };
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
                style={[Styles.width104, Styles.borderRadius16, Styles.paddingVertical12, Styles.paddingHorizontal8, { backgroundColor: background_colour }]}
                onPress={() => { _handleBasketNavigation(props.data) }}>
                <View style={[Styles.heightWidth38, Styles.borderRadius38, Styles.backgroundColorBlur]}>
                    <Image source={{ uri: props.data.icon }}
                        resizeMode='contain'
                        style={[Styles.flexOne, Styles.center]} />
                </View>

                <View style={[Styles.height38, Styles.Width90]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorWhite, Styles.marginTop8]}>
                        {props.data.name}
                    </Text>
                </View>

                <View style={[Styles.marginTop8, Styles.flexOne, Styles.row, Styles.alignItemsCenter]}>
                    <View style={[Styles.column]}>
                        <View style={[]}>
                            {/* <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
                                {props?.data?.returns?.tenure_text} returns
                            </Text> */}
                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
                                Ideal for 10Y 
                            </Text>
                        </View>

                        {/*
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkGreen]}>
                            {props.data.returns.returns_percentage_text}
                        </Text>
                         */}
                    </View>

                    <View style={[Styles.column, Styles.center, Styles.alignItemsFlexEnd, Styles.flexOne]}>
                        <View style={[Styles.heightWidth24]}>
                            <Icon name={'child-arrow'}
                                size={CONSTANTS.Width24}
                                color={COLORS.WHITE}
                                style={[Styles.transForm270]} />
                        </View>
                    </View>
                </View>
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


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}>

                {/* Header  - navigation tab =>  //? 'drawer-screen-button', 'user-name' and 'notification-button' */}
                <TabHeader
                    notificationCount={NOTIFICATION_COUNT} />


                {
                    (pageLoading) ?
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} />
                        </View>
                        :
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom120]}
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
                                            <InvestmentSummaryCard data={investmentData} />

                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={_handleYourInvestment}
                                                style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginTop16]}>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                                    See details
                                                </Text>
                                                <Icon name={'back-arrow'}
                                                    color={COLORS.BLACK}
                                                    style={[Styles.fontSize10, Styles.marginLeft8, Styles.transForm180]} />
                                            </TouchableOpacity>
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

                            {/* basket card */}
                            <View style={[Styles.marginTop24]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight26, Styles.colorBlack, Styles.marginHorizontal16]}>
                                    1 Click Investing
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack, Styles.marginHorizontal16]}>
                                    Fastest Way to invest in index funds
                                </Text>

                                <FlatList data={basketData}
                                    bounces={false}
                                    showsVerticalScrollIndicator={false}
                                    showsHorizontalScrollIndicator={false}
                                    keyboardShouldPersistTaps={'always'}
                                    horizontal={true}
                                    overScrollMode={'never'}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    contentContainerStyle={[Styles.flexOne, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop4]}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <BasketCard data={item} />
                                        )
                                    }} />

                                <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
                                    <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorDavyGreySolid]}>
                                        {homeData.returns_text}
                                    </Text>
                                </View>

                            </View>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.paddingTop24, Styles.paddingHorizontal16]}
                                onPress={() => _handleLearncard()}>
                                <Image source={require("../../../Assets/images/learn_card.png")}
                                    style={[Styles.height80, Styles.width328]} />
                            </TouchableOpacity>

                            {/* invest life goals */}
                            <View style={[Styles.marginTop24]}>

                                <SectionTitle title={'Invest in smart goals'} />

                                <View style={[Styles.paddingHorizontal16]}>

                                    {/* goal card */}
                                    <GoalCard data={goalList}
                                        type={2} />

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={_handleGoalNavigation}
                                        style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                            View all
                                        </Text>
                                        <Icon name={'back-arrow'}
                                            color={COLORS.BLACK}
                                            style={[Styles.fontSize10, Styles.marginLeft8, Styles.transForm180]} />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            {/* explore top funds */}
                            {
                                (fundList) &&
                                <View style={[Styles.marginTop24]}>
                                    <SectionTitle title={'Explore funds'} />
                                    <View style={[Styles.fullWidth]}>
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
                                            renderItem={({ item }) => {
                                                return (
                                                    <FundCard data={item}
                                                        type={2}
                                                        lastItem={fundList.length == item.id} />
                                                )
                                            }} />

                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginTop16]}
                                            onPress={_handleExploreNavigation}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                                View all
                                            </Text>
                                            <Icon name={'back-arrow'}
                                                color={COLORS.BLACK}
                                                style={[Styles.fontSize10, Styles.marginLeft8, Styles.transForm180]} />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                            }

                            {/* learn card */}
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleLearn}
                                style={[Styles.borderRadius16, Styles.width328, Styles.marginHorizontal16, Styles.marginTop24, Styles.backgroundColorOrangeYellowLight]}>
                                {/* <ImageBackground source={require('../../../Assets/images/learnbg.png')}> */}
                                <ImageBackground source={{ uri: bannerData.banner_data?.image_url }}>
                                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.padding16]}>
                                        <Image source={require('../../../Assets/images/learnlogo.png')}
                                            style={[Styles.heightWidth48]} />
                                        <View>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                                                Learn how an index fund works.
                                            </Text>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginTop4]}>
                                                Start your investment journey here
                                            </Text>
                                        </View>
                                        <Icon name={'back-arrow'}
                                            color={COLORS.BLACK}
                                            style={[Styles.fontSize10, Styles.marginLeft8, Styles.transForm180]} />
                                    </View>
                                </ImageBackground>
                            </TouchableOpacity>

                            {/* Index fund categories */}
                            <View style={[Styles.marginTop24]}>

                                <SectionTitle title={'Index fund categories'}
                                    style={[Styles.marginBottomMinus4]} />

                                <View style={[Styles.paddingHorizontal16]}>

                                    {/* goal card */}
                                    <MfCard data={mutualFundList}
                                        type={2} />
                                </View>
                            </View>

                            {/* kyc status */}
                            {   // 0 : YET_TO_START   1: PENDING    2: E-sign    3:KYC_REJECTED     4: KYC-Submitted      5: Completed
                                // (kycData.status == 0 || kycData.status == 1) &&
                                (kycData.status == 0) &&
                                <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                                    <KYCCard
                                        onPress={_handleKyc} />
                                </View>
                            }


                            {/* sip/ lumpsum calculator */}
                            <View style={[Styles.marginTop24, Styles.marginBottom48]}>
                                <Calculator type={1} />
                            </View>

                            {/* import fund card
                            <ImportFundCard
                                type={1}
                                onPress={_handleImport} />
                             */}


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
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}