
/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : '@react-native-community/netinfo, react-native-orientation-locker, react-native-splash-screen
 * Version : v1.1
*/

import React, { useState, useEffect, useContext, Fragment } from 'react';
import { View, Text, FlatList, ScrollView, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, ImageBackground, Image } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import EncryptedStorage from 'react-native-encrypted-storage';
import Orientation from 'react-native-orientation-locker';
import { useNavigation } from '@react-navigation/native';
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
// const GOAL_DATA = [
//     {
//         id: 0,
//         imageUrl: require('../../../Assets/images/retirement.png'),
//         goal: 'retirement'
//     },
//     {
//         id: 1,
//         imageUrl: require('../../../Assets/images/studies.png'),
//         goal: 'kidsEducation'
//     },
//     {
//         id: 2,
//         imageUrl: require('../../../Assets/images/house.png'),
//         goal: 'homeGoal'
//     }
// ];



export default function Home() {

    // navigation variable
    const navigation = useNavigation();

    // useContext variables
    const { signOut } = useContext(AuthContext);

    // useState variables
    const [showWelcomeModal, setShowWelcomeModal] = useState(false);
    const [showIndexFundModal, setShowIndexFundModal] = useState(false);
    const [calculatorData, setCalculatorData] = useState([{ sip: 1000, lumpsum: 1000, sip_tenure: 15, lumpsum_tenure: 15, annual_step: 0 }]);
    const [invested, setInvested] = useState(true);
    const [goalListData, setGoalListData] = useState([{
        "active": true,
        "description": "College, Abroad",
        "goal_id": 4,
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/kid.png",
        "is_goal": true,
        "name": "Invest for my kid's eduction",
        "short_name": "Kids Education"
    },  {
        "active": true,
        "description": "Villa, Apartment",
        "goal_id": 1,
        "icon": "https://finvesto-static-assets.s3.ap-south-1.amazonaws.com/goals/icon/house.png",
        "is_goal": true,
        "name": "Invest for buying your dream home ",
        "short_name": "House"
    },]);

    useEffect(() => {
        _getGoalList();
        console.log('goallistdata', goalListData)
    }, [])


    useEffect(() => {
        SplashScreen.hide();
        const unsubscribe = NetInfo.addEventListener(state => {
            if (!state.isConnected) {
                navigation.push('connectivityError');
            }
        });

        return unsubscribe;
    }, []);

    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
        Orientation.lockToPortrait();   // lock App orientation to portrait mode 
        _handleWelcomeModal();
    }, []);


    // add goal
    async function _addGoal(goalId) {
        let app_installation_status = await Store.getState().Reducer.USER_TOKEN;

        if (app_installation_status == null) {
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


    // handel navigation
    function _handleKyc() {
        console.log('handel kyc flow');
        navigation.navigate('verifypan');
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

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* tab header =>  //? Header tab updated with 'drawer-screen' and 'notification' buttons*/}
                <TabHeader />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>


                    {/* <View style={[Styles.marginTop161]}> */}
                    {
                        invested == true ?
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


                    {/* </View> */}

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
                            <GoalCard data={goalListData}
                                onPress={_addGoal} />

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
                            <FlatList data={FUND_DATA}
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
                                            lastItem={FUND_DATA.length == item.id} />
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
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}