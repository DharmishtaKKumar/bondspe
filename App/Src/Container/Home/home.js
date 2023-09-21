
/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useEffect, useRef, useContext, Fragment } from 'react';
import { View, Text, Button, FlatList, ScrollView, SafeAreaView, KeyboardAvoidingView, Keyboard, TouchableOpacity, ImageBackground, Image } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import Config from "react-native-config";
import EncryptedStorage from 'react-native-encrypted-storage';
import Orientation from 'react-native-orientation-locker';

// manual import
import { useNavigation } from '@react-navigation/native';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle, CustomerSlider, AmountTextInput, } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { WelcomeModal } from '../../Components/Modal';
import { FundCard, GoalCard, FundCategoryCard, KYCStatusCard, InvestmentSummaryCard, CalculatorCard } from '../../Components/Cards';
import { AuthContext } from '../../../Navigator/route';
import { Statusbar } from '../../Components/Banner';
import { CustomTab, TabHeader, CustomHeader } from '../../../Navigator/Tab';
import { AmountChip } from '../../Components/Chip';
import { Calculator } from '../../Components/Calculator';



// tab bar data 
const TAB_DATA = [
    { id: 0, label: 'SIP' },
    { id: 1, label: 'Lumpsum' },
];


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
        goal: 'studies'
    },
    {
        id: 2,
        imageUrl: require('../../../Assets/images/house.png'),
        goal: 'house'
    }
];


// fund category data
const FUND_CATEGORY_DATA = [
    {
        id: 0,
        imageUrl: require('../../../Assets/images/largcap.png'),
        category: "largcap"
    },
    {
        id: 1,
        imageUrl: require('../../../Assets/images/midcap.png'),
        category: "midcap"
    },
    {
        id: 2,
        imageUrl: require('../../../Assets/images/smallcap.png'),
        category: "smallcap"
    },
    {
        id: 3,
        imageUrl: require('../../../Assets/images/other.png'),
        category: "other"
    }
];


export default function Home() {

    // navigation variable
    const navigation = useNavigation();

    // const [selectedTab, setSelectedTab] = useState(0);

    // usecontext variable
    const { signOut } = useContext(AuthContext);

    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
        Orientation.lockToPortrait();   // lock App orientation to protrait mode 
    }, []);

    // add goal
    async function _addGoal(goalId) {
        app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        if (app_installation_status == null) {
            signOut(false);
        }
    }

    // handle goal navigation
    function _handleGoalNavigation() {
        navigation.navigate('lifegoals');
    }


    // handle radio selected item
    function _handleSelectItem(id) {
        setSelectedItem(id)
    }

    // tab component
    // const Tab = () => {
    //     return (
    //         <View key={index}
    //             style={[Styles.marginRight24, Styles.justifyCenter]}>
    //             {/* tab item */}
    //             <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
    //                 disabled={selectedTab == item.id}
    //                 hitSlop={{ top: CONSTANTS.Width16, bottom: CONSTANTS.Width16 }}
    //                 onPress={() => _onPressTab(item.id)}>
    //                 <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight18, Styles.marginBottom14, (item.id != selectedTab) ? Styles.colorLiver : Styles.colorBlue]}>
    //                     {item.label}
    //                 </Text>
    //             </TouchableOpacity>
    //             {
    //                 (item.id == selectedTab) &&
    //                 <View style={[Styles.backgroundColorBlue, Styles.positionAbsoluteBottom, Styles.height2, Styles.fullWidth]} />
    //             }
    //         </View>
    //     )
    // }

    // handle navigation
    function _handleKyc() {
        // navigation.navigate('verifypan');
        navigation.navigate('ipvScreen');
    }
    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'never'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* tab header */}
                    <TabHeader />

                    {/* your investment */}
                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Your investments'} />
                        <View style={[Styles.paddingHorizontal16]}>
                            {/* investment summary card */}
                            <InvestmentSummaryCard />
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginTop16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                    See details
                                </Text>
                                <Icon name={'back-arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </TouchableOpacity>
                        </View>

                    </View>

                    {/* invest life goals */}
                    <View style={[Styles.marginTop24]}>

                        <SectionTitle title={'Invest in life goals'} />

                        <View style={[Styles.paddingHorizontal16]}>

                            {/* goal card */}
                            <GoalCard data={GOAL_DATA}
                                onSelectGoal={_addGoal} />

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={_handleGoalNavigation}
                                style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                    See all
                                </Text>
                                <Icon name={'back-arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* explore top funds */}
                    <View style={[Styles.marginTop24]}>
                        <SectionTitle title={'Explore top fund’s'} />
                        <View style={[Styles.paddingLeft16]}>
                            <FlatList data={FUND_DATA}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                showsHorizontalScrollIndicator={false}
                                horizontal={true}
                                overScrollMode={'never'}
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item }) => {
                                    return (
                                        <FundCard data={item}
                                            lastItem={FUND_DATA.length == item.id}
                                            type={2} />
                                    )
                                }} />

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.marginTop16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                    See all
                                </Text>
                                <Icon name={'back-arrow'}
                                    color={COLORS.BLACK}
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* learn card */}
                    <View style={[Styles.borderRadius16, Styles.width328, Styles.marginHorizontal16, Styles.marginTop24, Styles.backgroundColorOrangeYellowLight]}>
                        <ImageBackground source={require('../../../Assets/images/learnbg.png')}
                            style={[]}>
                            <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.padding16,]}>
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
                                    style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                            </View>
                        </ImageBackground>
                    </View>

                    {/* kyc status */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                        <KYCStatusCard
                            onPress={_handleKyc} />
                    </View>

                    {/* sip/ lumpsum calculator */}
                    <View style={[Styles.marginTop24]}>
                        <CalculatorCard 
                        type={1}/>
                    </View>


                    <View style={[Styles.width328, Styles.borderRadius16, Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginHorizontal16, Styles.marginTop24, Styles.marginBottom40, { backgroundColor: '#D9DBFF' }]}>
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
                                style={[Styles.width104, Styles.height84,]} />
                        </View>
                    </View>


                    {/* welcome modal */}
                    {/* <WelcomeModal /> */}

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}