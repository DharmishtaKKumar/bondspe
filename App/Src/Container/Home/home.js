
/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : react-native-encrypted-storage,react-native-orientation-locker,@react-navigation/native,@react-native-community/netinfo,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect, Fragment } from 'react';
import { View, Text, FlatList, ScrollView, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, ImageBackground, Image, ActivityIndicator } from 'react-native';
import EncryptedStorage from 'react-native-encrypted-storage';
import Orientation from 'react-native-orientation-locker';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';

// manual import
import { Store } from '../../../Store';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle, } from '../../Components/FormElement';
import { WelcomeModal, IndexFundModal } from '../../Components/Modal';
import { FundCard, GoalCard, KYCCard, InvestmentSummaryCard, KYCStatusCard, ImportFundCard } from '../../Components/Cards';
import { HomeBanner, Statusbar } from '../../Components/Banner';
import { TabHeader } from '../../Components/Header';
import { Calculator } from '../../Components/Calculator';
import { Service } from '../../../Service';
import { _getSignupProgress } from '../../../Helper';
import { ToastView } from "../../Components/Toast";


export default function Home() {

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();


    // useState variables
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);
    const [showIndexFundModal, setShowIndexFundModal] = useState(false);
    const [isInvested, setInvestedStatus] = useState(true);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [goalList, setGoalList] = useState([]);   // goal-list array
    const [pendingGoalList, setPendingGoalList] = useState([]);    // pending_goal  array
    const [mutualFundList, setMutualFundList] = useState([]);   // mf_categories array
    const [fundList, setFundList] = useState([]);   // Fund-list data
    const [bannerData, setBannerData] = useState([]);  // Banner-list array
    const [kycStatus, setKycStatus] = useState(false);
    const [kycData, setKycData] = useState([]);   // KYC status related data object
    const [basketData, setBasketData] = useState([]); // basket data

    // initial get signup progress data
    useEffect(() => {
        _signupProgress();
    }, []);

    // Callback  - initial_callback on screen_focused
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            _getInitialHomeData();
        })
        return subscribe;
    }, [isFocused]);

    // Callback  - check_network_status
    useEffect(() => {
        Orientation.lockToPortrait();   // lock App orientation to portrait mode 
        _handleWelcomeModal();
        const unsubscribe = NetInfo.addEventListener(state => {
            if (!state.isConnected) {
                navigation.push('connectivityError');
            }
        });

        return unsubscribe;
    }, []);


    const _handleImport = () => {
        navigation.navigate('external-portfolio');
    }

    // get signup progress
    async function _signupProgress() {
        let update_signup_progress = await _getSignupProgress();
        setKycStatus(update_signup_progress.data.kyc_data.is_kyc_compliant);
    }
    // add goal
    async function _addGoal(goalId) {
        navigation.navigate(goalId);
    }

    // handle goal navigation
    function _handleGoalNavigation() {
        navigation.navigate('lifegoals');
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
        let today_date = new Date().toLocaleDateString();
        let welcome_modal_date = await EncryptedStorage.getItem('@WELCOME_MODAL');
        if (welcome_modal_date != today_date) {
            setShowWelcomeModal(true);
            await EncryptedStorage.setItem('@WELCOME_MODAL', today_date);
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
            // navigation.navigate('fundSummary');
            // need to confirm this navigation screen
        }
    }

    // handel your investment navigation
    function _handleYourInvestment() {
        navigation.navigate('portfolio');
    }

    // handel kyc navigation
    function _handleKycNavigation(type) {
        if (type == 0) {
            navigation.navigate('verifypan');
        } else if (type == 1) {
            navigation.navigate('kycSummary', { status: kycStatus });
        } else if (type == 2) {
            _getEsignUrl();
        } else if (type == 5) {
            navigation.navigate('explorefund');
        }

    }

    // handle basket navigation
    function _handleBasketNavigation(data) {
        navigation.navigate('detail', { data: data });
    }

    // API  - GET: home_screen default_data
    async function _getInitialHomeData() {
        let get = true;
        let api = 'home/get';
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log('home/get response >>', JSON.stringify(response.data));

            if (response.status_code == 200) {
                let data = response.data;
                let kyc_data = response.data.kyc;

                // update variables
                setGoalList(data.goal);
                setFundList(data.fund_list);
                setBannerData(data.banner_data);
                setPendingGoalList(data.pending_goal);
                setMutualFundList(data.mf_categories);
                setBasketData(data.basket);

                // update kyc-status if it's not empty
                if (Object.keys(kyc_data).length != 0) {
                    // console.log('kyc_data ::=>', kyc_data);
                    setKycData(kyc_data);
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
            console.log('error ::=>', error);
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
                console.log('E-sign url ::=>', response.data.redirect_url);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });

        }
    }

    // INLINE COMPONENT for the basket card 
    function BasketCard(props) {
        return (
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => { _handleBasketNavigation(props.data) }}
                style={[Styles.borderRadius16, Styles.paddingVertical12, Styles.paddingHorizontal8, Styles.backgroundColorBlue, (props.lastItem) ? null : Styles.marginRight8]}>
                <View style={[Styles.heightWidth38, Styles.borderRadius38, Styles.backgroundColorBlur]}>
                    {console.log(props.lastItem)}
                    <Image source={{ uri: props.data.icon }}
                        resizeMode='contain'
                        style={[Styles.flexOne, Styles.center]} />
                </View>
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorWhite, Styles.marginTop4]}>
                    {props.data.short_name}
                </Text>
                <View style={[Styles.row, Styles.marginTop16]}>
                    <View>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight18, Styles.colorWhite]}>
                            Avg returns
                        </Text>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkGreen]}>
                            {props.data.returns.returns_percentage_text}
                        </Text>
                    </View>
                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width24}
                        style={[Styles.colorWhite, Styles.transForm270, Styles.marginLeft6]} />
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* Header  - navigation tab =>  //? 'drawer-screen-button', 'user-name' and 'notification-button' */}
                <TabHeader />

                {
                    (pageLoading) ?     // fullscreen loader
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} />
                        </View>
                        :
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            showsVerticalScrollIndicator={false}>


                            {/* Header  -Banner || Investment-Summary-Card */}
                            {
                                isInvested == true ?
                                    <HomeBanner />
                                    :
                                    <View>
                                        {/* your investment */}
                                        <SectionTitle title={'Your investments'} />

                                        <View style={[Styles.paddingHorizontal16]}>

                                            {/* investment summary card */}
                                            <InvestmentSummaryCard />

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

                            {/* basket card */}
                            <View style={[Styles.marginTop24]}>
                                <SectionTitle title={'Invest in baskets'} />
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
                                                lastItem={basketData.length - 1 == index} />
                                        )
                                    }} />

                            </View>

                            {/* kyc status card */}
                            <Fragment>
                                {
                                    (kycData.status != 0 && kycData.status != null) &&
                                    <KYCStatusCard
                                        type={kycData.status}
                                        onPress={_handleKycNavigation} />
                                }
                            </Fragment>

                            {/* invest life goals */}
                            <View style={[Styles.marginTop24]}>

                                <SectionTitle title={'Invest in life goals'} />

                                <View style={[Styles.paddingHorizontal16]}>

                                    {/* goal card */}
                                    <GoalCard data={goalList}
                                        type={2}
                                        onSelectGoal={_addGoal} />

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={_handleGoalNavigation}
                                        style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                            See all
                                        </Text>
                                        <Icon name={'back-arrow'}
                                            color={COLORS.BLACK}
                                            style={[Styles.fontSize10, Styles.marginLeft8, Styles.transForm180]} />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            {/* explore top funds */}
                            <View style={[Styles.marginTop24]}>
                                <SectionTitle title={'Explore top fund’s'} />
                                <View style={[Styles.fullWidth]}>
                                    <FlatList data={fundList}
                                        bounces={false}
                                        showsVerticalScrollIndicator={false}
                                        showsHorizontalScrollIndicator={false}
                                        keyboardShouldPersistTaps={'always'}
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
                                        style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginTop16]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                            See all
                                        </Text>
                                        <Icon name={'back-arrow'}
                                            color={COLORS.BLACK}
                                            style={[Styles.fontSize10, Styles.marginLeft8, Styles.transForm180]} />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            {/* learn card */}
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleLearn}
                                style={[Styles.borderRadius16, Styles.width328, Styles.marginHorizontal16, Styles.marginTop24, Styles.backgroundColorOrangeYellowLight]}>
                                <ImageBackground source={require('../../../Assets/images/learnbg.png')}>
                                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.padding16]}>
                                        <Image source={require('../../../Assets/images/learnlogo.png')}
                                            style={[Styles.heightWidth48]} />
                                        <View>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                                                Learn how index fund works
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

                            {/* kyc status */}
                            {(kycData.status == 0 || kycData.status == 1) &&
                                // 0 : YET_TO_START   1: PENDING    3:KYC_REJECTED

                                <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                                    <KYCCard
                                        onPress={_handleKyc} />
                                </View>

                            }

                            {/* sip/ lumpsum calculator */}
                            <View style={[Styles.marginTop24]}>
                                <Calculator type={1}
                                />
                            </View>

                            <View>
                                <ImportFundCard
                                    type={1}
                                    onPress={_handleImport} />
                            </View>
                            {/* <View style={[Styles.borderRadius16, Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginHorizontal16, Styles.marginTop24, Styles.marginBottom40, Styles.backgroundColorHawkesBlue]}>
                                <View style={[Styles.Width194]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight18, Styles.colorBlack]}>
                                        Import external portfolio
                                    </Text>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLightBlack]}>
                                        Import & manage your external portfolio in just 5 minutes.
                                    </Text>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.borderRadius16, Styles.backgroundColorBlue, Styles.Width90, Styles.height30, Styles.marginTop24]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorWhite, Styles.paddingVertical8, Styles.textAlignCenter]}>
                                            Import
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                <View style={[Styles.marginTopMinus24]}>
                                    <Image source={require('../../../Assets/images/cloud_money.png')}
                                        resizeMode='contain'
                                        style={[Styles.width104, Styles.height84]} />
                                </View>
                            </View> */}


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

                        </ScrollView>
                }
                {/* toast view */}
                <ToastView />
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}