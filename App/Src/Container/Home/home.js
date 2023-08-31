

/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React, { useState, useEffect, useRef, useContext } from 'react';
import { View, Text, Button, FlatList, ScrollView, SafeAreaView, KeyboardAvoidingView, TouchableOpacity } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import Config from "react-native-config";
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { SectionTitle, CustomerSlider } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { WelcomeModal } from '../../Components/Modal';
import { FundCard, GoalCard, FundCategoryCard, KYCStatusCard } from '../../Components/Cards';
import { AuthContext } from '../../../Navigator/route';
import { Statusbar } from '../../Components/Banner';

const FUND_DATA = [
    { id: 0 },
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 }
];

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

    const [apiLoading, setApiLoading] = useState(false);
    const [sliderValue, setSliderValue] = useState(0);

    // usecontext variable
    const { signOut } = useContext(AuthContext);

    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
        console.log("config type ::=>", Config.ENV);
        Store.dispatch({ type: 'PROFILE', data: [{ name: "user1" }] });
    }, []);

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle sign out 
    function _handleSignout() {
        signOut(true);
    }

    // add goal
    async function _addGoal() {
        app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        console.log('app_installation_status ::=>', app_installation_status);
        if (app_installation_status == null) {
            signOut(false);
        }
    }

    // handle slider value
    function _handleSliderValue(value) {
        setSliderValue(value);
        console.log('slider value :=>', value);
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={Styles.flexGrowOne}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* status bar */}
                    <Statusbar />

                    {/* invest life goals */}
                    <SectionTitle title={'Invest in life goals'} />
                    <View style={[Styles.paddingHorizontal16]}>
                        <FlatList data={GOAL_DATA}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item }) => {
                                return (
                                    <GoalCard data={item} />
                                )
                            }} />
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                See all
                            </Text>
                            <Icon name={'back_arrow'}
                                color={COLORS.BLACK}
                                style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                        </TouchableOpacity>
                    </View>

                    {/* explore top funds */}
                    <SectionTitle title={'Explore top fund’s'} />
                    <View style={[Styles.paddingHorizontal16]}>
                        <FlatList data={FUND_DATA}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={true}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            renderItem={({ item }) => {
                                return (
                                    <FundCard data={item} />
                                )
                            }} />

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.row, Styles.justifyCenter, Styles.alignItemsCenter, Styles.paddingTop16]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                See all
                            </Text>
                            <Icon name={'back_arrow'}
                                color={COLORS.BLACK}
                                style={[Styles.fontSize10, Styles.marginLeft8, { transform: [{ rotate: "180deg" }] }]} />
                        </TouchableOpacity>
                    </View>

                    {/* index fund categories */}
                    <SectionTitle title={'Index fund categories'} />
                    <View style={[Styles.paddingHorizontal16]}>
                        <FlatList data={FUND_CATEGORY_DATA}
                            columnWrapperStyle={[Styles.spaceBetween]}
                            numColumns={2}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            contentContainerStyle={[Styles.flexOne]}
                            renderItem={({ item }) => {
                                return (
                                    <FundCategoryCard data={item} />
                                )
                            }} />
                    </View>

                    {/* kyc status */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop8]}>
                        <KYCStatusCard />
                    </View>

                    {/* spi/ lumpsum calculator */}
                    <SectionTitle title={'SIP/Lumpsum calculator'} />
                    <View style={[Styles.paddingHorizontal16]} >
                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginBottom16]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                Annual step up(%)
                            </Text>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                {sliderValue}
                            </Text>
                        </View>
                        <CustomerSlider
                            min={CONSTANTS.Width1}
                            max={CONSTANTS.Width10}
                            sliderLength={CONSTANTS.Width328}
                            step={1}
                            onValuesChange={_handleSliderValue} />
                    </View>



                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"Sign out"}
                            loading={apiLoading}
                            onPress={() => _handleSignout()} />
                    </View>

                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"Add Goal"}
                            loading={apiLoading}
                            onPress={() => _addGoal()} />

                    </View>

                    {/* welcome modal */}
                    <WelcomeModal />

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}