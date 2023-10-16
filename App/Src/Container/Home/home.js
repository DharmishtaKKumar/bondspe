
/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : '@react-native-community/netinfo, react-native-orientation-locker,react-native-splash-screen
 * Version : v1.1
*/

import React, { useState, useEffect, useContext, Fragment } from 'react';
import { View, Text, FlatList, ScrollView, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, ImageBackground, Image, ActivityIndicator } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import EncryptedStorage from 'react-native-encrypted-storage';
import Orientation from 'react-native-orientation-locker';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';

// manual import
import { Store } from '../../../Store';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle, } from '../../Components/FormElement';
import { WelcomeModal, IndexFundModal } from '../../Components/Modal';
import { FundCard, GoalCard, KYCCard, InvestmentSummaryCard, KYCStatusCard } from '../../Components/Cards';
import { AuthContext } from '../../../Navigator/route';
import { HomeBanner, Statusbar } from '../../Components/Banner';
import { TabHeader } from '../../Components/Header';
import { Calculator } from '../../Components/Calculator';
import { _findGoalName, _getGoalList } from '../../../Helper/api';
import { Service } from '../../../Service';


// fund data
const FUND_DATA = [
    {
        id: 1,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: ' ₹25,000',
        invested: ' ₹16,000',
        returns: ' 53.02 +0.9%',
        aum: '3,755.89 Cr',
        xirr: '  7.98%'
    },
    {
        id: 2,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: ' ₹25,000',
        invested: ' ₹16,000',
        returns: ' 53.02 +0.9%',
        xirr: '  7.98%',
        aum: '6,755.89 Cr',
    },
    {
        id: 3,
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        current: ' ₹25,000',
        invested: ' ₹16,000',
        returns: ' 53.02 +0.9%',
        xirr: '  7.98%',
        aum: '1,755.89 Cr',
    },
    {
        id: 4,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        current: ' ₹25,000',
        invested: ' ₹16,000',
        returns: ' 53.02 +0.9%',
        xirr: '  7.98%',
        aum: '2,755.89 Cr',
    },
];

// goal data
const GOAL_DATA = [
    {
        id: 0,
        imageUrl: require('../../../Assets/images/retirement.png'),
        goal: 'retirement'
    },
    {
        id: 1,
        imageUrl: require('../../../Assets/images/studies.png'),
        goal: 'kidsEducation'
    },
    {
        id: 2,
        imageUrl: require('../../../Assets/images/house.png'),
        goal: 'homeGoal'
    }
];


export default function Home() {

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useContext variables
    const { signOut } = useContext(AuthContext);

    // useState variables
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);
    const [showIndexFundModal, setShowIndexFundModal] = useState(false);
    const [calculatorData, setCalculatorData] = useState([{ sip: 1000, lumpsum: 1000, sip_tenure: 15, lumpsum_tenure: 15, annual_step: 0 }]);
    const [isInvested, setInvestedStatus] = useState(true);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [goals, setGoals] = useState();
    const [invested, setInvested] = useState(true);
    const [goalListData, setGoalListData] = useState([{
        "active": true,
        "description": "College, Abroad",
        "goal_id": 4,
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/kid.png",
        "is_goal": true,
        "name": "Invest for my kid's eduction",
        "short_name": "Kids Education"
    }, {
        "active": true,
        "description": "Villa, Apartment",
        "goal_id": 1,
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
        "is_goal": true,
        "name": "Invest for buying your dream home ",
        "short_name": "House"
    },]);

    useEffect(() => {
        SplashScreen.hide();
        _getGoalList();
    }, [])

    const [goalList, setGoalList] = useState([]);   // goal-list array
    const [pendingGoalList, setPendingGoalList] = useState([]);    // pending_goal  array
    const [mutualFundList, setMutualFundList] = useState([]);   // mf_categories array
    const [fundList, setFundList] = useState([]);   // Fund-list data
    const [bannerData, setBannerData] = useState([]);  // Banner-list array
    const [kycData, setKycData] = useState(null);   // KYC status related data object
    const [userName, setUserName] = useState(null);   // KYC status related data object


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


    // add goal
    async function _addGoal(goalId) {
        auth_token = await Store.getState().Reducer.USER_TOKEN;
        console.log('user token ::=>', auth_token);

        if (auth_token == null) {
            console.log('this is not working');
            signOut(false);
        } else {
            navigation.navigate(goalId);
            // console.log('goalId ::=>', goalId);
        }
    }

    // const _goalList = async (data) => {
    //     // let status = await _authStatus();
    //     // let goal_screen_name = await _findGoalName(data.short_name);
    //     let goal_screen_name = await _findGoalName('Car');
    //     console.log('pressed///', goal_screen_name)


    //     if (goal_screen_name != null) {
    //         navigation.navigate(goal_screen_name, {
    //             // goalId: data.goal_id,
    //             // isInvested: false,
    //             // subGoalId: data.parent_goal == false && data.sub_goal_id
    //         });
    //     }
    // };

    // handle search
    // async function _getList() { 
    //     let is_get = true;
    //     let api = 'goal/list';
    //     let auth_token = null;
    //     let params = null;
    //     try {
    //         let response = await Service(is_get, api, params, auth_token);
    //         if (response.status_code == 200) {

    //             console.log('response....', response)

    //         } else {

    //         }

    //     } catch (error) {
    //         console.log('api error');
    //     }
    // }


    // handel goal navigation
    function _handleGoalNavigation() {
        navigation.navigate('lifegoals');
    }


    // handel kyc card navigation
    async function _handleKyc() {
        auth_token = await Store.getState().Reducer.USER_TOKEN;
        console.log('user token ::=>', auth_token);
        if (auth_token == null) {
            signOut(false);
        } else {
            navigation.navigate('verifypan');
        }
    }

    // handel welcome modal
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

    // handel learn index fund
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
    function _handleKycNavigation() {
        console.log('handel kyc navigation ');
    }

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
                setUserName(data.name); // user name
                setGoalList(data.goal);
                setPendingGoalList(data.pending_goal);
                setMutualFundList(data.mf_categories);
                setFundList(data.fund_list);
                setBannerData(data.banner_data);

                // update notification-count to redux
                Store.dispatch({
                    type: 'NOTIFICATION',
                    payload: data.notification_count
                });

                // update kyc-status if it's not empty
                if (Object.keys(kyc_data).length != 0) {
                    setKycData(kyc_data);
                };

            } else {
                // response fail with 400, 401, etc
                console.log('failed !!!', response.message);
            };

            setPageLoadingStatus(false);

        } catch (error) {
            console.log('error_in_' + api, { error });
            setPageLoadingStatus(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* Header  - navigation tab =>  //? 'drawer-screen-button', 'user-name' and 'notification-button' */}
                <TabHeader userName={userName} />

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

                            {/* temporarily disable  */}
                            {/* <Fragment>
                                <KYCStatusCard
                                    type={1} 
                                    onPress={_handleKycNavigation}/>
                            </Fragment> */}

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
                                            // console.log("item +++++++", item);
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
                            <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                                <KYCCard
                                    onPress={_handleKyc} />
                            </View>

                            {/* sip/ lumpsum calculator */}
                            <View style={[Styles.marginTop24]}>
                                <Calculator type={1} />
                            </View>


                            <View style={[Styles.borderRadius16, Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginHorizontal16, Styles.marginTop24, Styles.marginBottom40, Styles.backgroundColorHawkesBlue]}>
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
                            </View>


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
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}