/*
    File: mandatory-investment-info.js
    Description: info page for mandatory investment
    Author URL: https://evoqins.com
    Integration: react-native-toast-message, react-native-collapsible/Accordion
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image, Modal, FlatList, Linking } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import Accordion from 'react-native-collapsible/Accordion';
import SplashScreen from 'react-native-splash-screen';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { ActivityIndicators, IFSHIndicator } from '../../Components/Activity-Indicator';
import { PrimaryButton } from '../../Components/Button';
import { _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';

const FAQ = [
    {
        id: 1,
        question: "What's the minimum investment?",
    },
    {
        id: 2,
        question: "How do I ensure my money is safe?",
    },
];

const INVESTMENTS_DATA = [
    {
        state: 'Equity',
        daily: '₹2.1 Lakh Cr',
    },
    {
        state: 'Bonds',
        daily: '₹1.01 Lakh Cr',
    },
    {
        state: 'Gold & Silver ETF',
        daily: '₹1.4 Lakh Cr',
    },
];

export default function MandatoryInvestmentInfo(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [activeSection, setActiveSection] = useState([]);
    const [videosList, setVideosList] = useState([]);

    useEffect(() => {
        SplashScreen.hide();
        _logAppsFlyerEvent(AF_EVENTS.SIP_ACTIVATION_VIEWED);
        _getInfo();
    }, []);

    // handling faq accordian
    const _handleFAQ = (index, is_active) => {
        if (is_active) {
            setActiveSection(activeSection.filter((item) => item != index));
        } else {
            setActiveSection(activeSection.concat(index));
        }
    }

    // handling video links
    const _handleYoutubePlayer = async (item) => {
        navigation.navigate('youtube-player-auth', {
            id: item?.video_id
        })
    }

    // handlig primary button
    const _startInvesting = async () => {
        _logAppsFlyerEvent(AF_EVENTS.INVEST_NOW_CLICKED);
        _logAppsFlyerEvent(AF_EVENTS.INVESTMENT_INITIATED);
        navigation.navigate('initialInvestmentOptions');
    }

    // API - initial info data
    const _getInfo = async () => {
        let get = true;
        let api = 'videos/get';
        let params = null;

        try {
            setScreenLoading(true);
            let response = await Service(get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setVideosList(response.data);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // Inline component - faq header
    function _renderHeader(section, index, isActive) {
        return (
            <View style={[Styles.paddingHorizontal16, Styles.paddingVertical12, (!isActive) && [Styles.borderBottomWidth1, { borderBottomColor: '#EBEBEB' }]]}>
                <TouchableOpacity style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleFAQ(index, isActive)}>
                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.width281, { color: '#151515' }]}>
                        {section.question}
                    </Text>

                    <Icon name={'chevron-down'}
                        size={CONSTANTS.Width16}
                        style={isActive ? Styles.transForm180 : []}
                        color={'#151515'} />
                </TouchableOpacity>
            </View>
        );
    };

    // Inline component - faq content
    const _renderContent = (section, index, isActive) => {
        return (
            <View style={[Styles.paddingHorizontal16, (isActive) ? [Styles.borderBottomWidth1, { borderBottomColor: '#EBEBEB' }, Styles.paddingBottom8] : [Styles.marginBottom16]]}>
                <View style={[Styles.paddingTop2]}>
                    {
                        (section.id == 1) && (
                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#151515' }]}>
                                We don't set the minimums—the investment funds do. But here's the good news: many popular funds let you start your journey for as little as <Text style={[Styles.poppinsBold]}>₹500!</Text> Getting started is easier and more accessible than you think.
                            </Text>
                        )
                    }
                    {
                        (section.id == 2) && (
                            <Fragment>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#151515' }]}>
                                    Your security is our <Text style={[Styles.poppinsBold]}>top priority.</Text>
                                </Text>

                                <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginTop12]}>
                                    <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginRight16, Styles.marginTop6, { backgroundColor: '#151515' }]} />

                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.flexOne, { color: '#151515' }]}>
                                        <Text style={[Styles.poppinsBold]}>Regulated and Licensed:</Text>We are fully regulated by <Text style={[Styles.poppinsBold]}>SEBI</Text> (Securities and Exchange Board of India) and licensed under <Text style={[Styles.poppinsBold]}>AMFI</Text> (Association of Mutual Funds in India). This means we operate under the strictest government oversight.
                                    </Text>
                                </View>

                                <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginTop12]}>
                                    <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginRight16, Styles.marginTop6, { backgroundColor: '#151515' }]} />

                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.flexOne, { color: '#151515' }]}>
                                        <Text style={[Styles.poppinsBold]}>Direct Investment:</Text>The money you invest is <Text style={[Styles.poppinsBold]}>never</Text> held by us. It goes <Text style={[Styles.poppinsBold]}>directly</Text> to the Asset Management Company (AMC) you choose. We act purely as a secure platform, ensuring <Text style={[Styles.poppinsBold]}>complete safety</Text> for your capital.
                                    </Text>
                                </View>
                            </Fragment>
                        )
                    }
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {
                    (screenLoading) ? (
                        <IFSHIndicator type={2} />
                    ) : (
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            nestedScrollEnabled={true}
                            showsVerticalScrollIndicator={false}>
                            <View style={[Styles.marginTop32, Styles.alignSelfCenter]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, { color: '#000000' }, Styles.textAlignCenter]}>
                                    Welcome to a <Text style={[Styles.colorBlue]}>smarter way to invest</Text>
                                </Text>

                                <View style={[Styles.marginTop8]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.colorBlack, Styles.textAlignCenter]}>
                                        Your profile is now set.{'\n'}Based on your goals and risk{'\n'}comfort, we'll giude you with{'\n'}<Text style={[Styles.colorBlue]}>personolised investment choices</Text>
                                    </Text>
                                </View>

                                <Image source={require('../../../Assets/images/assets-under-management.png')}
                                    resizeMode={'contain'}
                                    style={[Styles.width328, Styles.height194, Styles.alignSelfCenter, Styles.marginTop24]} />
                            </View>

                            <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.marginTop16, Styles.borderTopWidth1, { borderTopColor: '#EBEBEB' }]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, { color: '#151515' }, Styles.textAlignCenter]}>
                                    OUR PROMISE
                                </Text>

                                <View style={[Styles.row, Styles.marginTop8, Styles.marginBottom16, Styles.borderWidth1, { borderColor: '#EBEBEB' }, Styles.borderRadius16, Styles.padding10]}>
                                    <View style={[{ width: '50%', borderRightColor: '#EBEBEB' }, Styles.alignItemsCenter, Styles.borderRightWidth1]}>
                                        <Icon name={'percentage-square'}
                                            size={CONSTANTS.Width16}
                                            color={COLORS.ORNGOON_GREEN}
                                            style={[Styles.marginBottom4]} />

                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.textAlignCenter, { color: '#000000' }]}>
                                            Expert-backed asset allocation
                                        </Text>
                                    </View>
                                    <View style={[{ width: '50%' }, Styles.alignItemsCenter]}>
                                        <Icon name={'moneys'}
                                            size={CONSTANTS.Width16}
                                            color={COLORS.ORNGOON_GREEN}
                                            style={[Styles.marginBottom4]} />

                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.textAlignCenter, { color: '#000000' }]}>
                                            Smarter and simpler investments
                                        </Text>
                                    </View>
                                </View>

                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight12, Styles.textAlignCenter, { color: '#151515' }]}>
                                    Trusted by <Text style={[Styles.poppinsSemiBold]}>1,40,89,501 folios of investors</Text> like you
                                </Text>

                                <View style={[Styles.row, Styles.alignSelfCenter, Styles.marginTop12, Styles.paddingVertical4, Styles.paddingHorizontal8, Styles.borderRadius20, { backgroundColor: '#F4F4F4' }]}>
                                    <Icon name={'shield-tick'}
                                        size={CONSTANTS.Width16}
                                        color={'#04B488'}
                                        style={[Styles.marginRight4]} />

                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                        ARN-272159
                                    </Text>
                                </View>
                            </View>

                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize10, Styles.lineHeight12, Styles.textAlignCenter, Styles.marginTop16, { color: '#151515' }]}>
                                SEBI & AMFI registered firm
                            </Text>

                            <View style={[Styles.paddingHorizontal16, Styles.marginTop24, Styles.marginBottom16]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight20, { color: '#151515' }, Styles.marginBottom16]}>
                                    Indian Index Fund Industry Facts
                                </Text>

                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.textAlignCenter, { color: '#151515' }]}>
                                    Our customers invest <Text style={[Styles.poppinsSemiBold]}>exclusively in low-cost index funds</Text> and results speak for themeselves.
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, Styles.textAlignCenter, { color: '#151515' }]}>
                                    By <Text style={[Styles.poppinsSemiBold]}>avoiding costly active funds</Text> they consistently outperform 98% of mutual fund investors and so called "expert" fund managers
                                </Text>
                            </View>

                            <Image source={require('../../../Assets/images/mandatory-inv-graph.png')}
                                resizeMode={'contain'}
                                style={[Styles.width328, Styles.height194, Styles.alignSelfCenter]} />

                            <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#151515' }, Styles.marginBottom8]}>
                                    Asset-wise Breakdown
                                </Text>

                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, { color: '#151515' }]}>
                                    As of October 2025, India's Index Fund & ETF industry has <Text style={[Styles.poppinsSemiBold]}>crossed ₹3.2 lakh crore in Assets Under Management</Text> a strong sign of how quickly investors are shifting to transparent, rules-based, market-linked investing.
                                </Text>
                            </View>

                            <View style={[Styles.marginTop16, Styles.marginBottom24, Styles.marginHorizontal16, Styles.center]}>

                                <View style={[Styles.row, Styles.alignItemsFlexEnd, Styles.borderBottomWidth1, { borderBottomColor: '#E1E7FF' }]}>
                                    <View style={[Styles.width100, Styles.height36, Styles.center, Styles.borderLeft2, Styles.borderTopWidth1, Styles.borderTopLeftRadius16, { borderLeftColor: '#E1E7FF', borderTopColor: '#E1E7FF', backgroundColor: '#F9FAFF' }]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                            Asset Class
                                        </Text>
                                    </View>
                                    <View style={[Styles.width140, Styles.center, Styles.borderRight2, Styles.borderTopWidth1, Styles.borderLeft2, Styles.height48, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, { borderRightColor: '#E1E7FF', borderLeftColor: '#E1E7FF', borderTopColor: '#E1E7FF', backgroundColor: '#F0F5FF' }]}>
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                            Total Allocation
                                        </Text>
                                    </View>
                                </View>

                                {
                                    INVESTMENTS_DATA.map((item, index) => {
                                        return (
                                            <View style={[Styles.row, Styles.alignItemsFlexStart]}
                                                key={index}>
                                                <View style={[Styles.width100, Styles.height36, Styles.center, Styles.borderLeft2, Styles.borderBottomWidth1, { borderLeftColor: '#E1E7FF', borderBottomColor: '#E1E7FF', backgroundColor: '#F9FAFF' }, index == INVESTMENTS_DATA.length - 1 && [Styles.borderBottomLeftRadius16]]}>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight20, { color: '#151515' }]}>
                                                        {item.state}
                                                    </Text>
                                                </View>
                                                <View style={[Styles.width140, Styles.center, Styles.borderRight2, Styles.borderLeft2, { borderRightColor: '#E1E7FF', borderLeftColor: '#E1E7FF', borderBottomColor: '#E1E7FF', backgroundColor: '#F0F5FF' }, index == INVESTMENTS_DATA.length - 1 ? [Styles.height48, Styles.borderBottomLeftRadius16, Styles.borderBottomRightRadius16] : [Styles.height36, Styles.borderBottomWidth1]]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight20, { color: '#151515' }]}>
                                                        {item.daily}
                                                    </Text>
                                                </View>
                                            </View>
                                        )
                                    })
                                }
                            </View>

                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.textAlignCenter, { color: '#151515' }]}>
                                Hear from our TEAM
                            </Text>

                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                horizontal={true}
                                keyboardShouldPersistTaps={'always'}
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={[Styles.marginTop16, Styles.paddingLeft16]}>
                                {
                                    videosList?.map((item, index) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                key={index}
                                                onPress={() => _handleYoutubePlayer(item)}
                                                style={[Styles.borderRadius16, Styles.width156, Styles.marginRight16, { backgroundColor: '#F9FAFF', borderColor: '#E1E7FF' }, Styles.borderWidth2]}>
                                                <Image source={{ uri: item?.thumbnail }}
                                                    resizeMode={'cover'}
                                                    style={[Styles.width156, Styles.height52, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]} />

                                                <View style={[Styles.padding4, Styles.borderRadius100, Styles.rowCenter, Styles.position, { top: CONSTANTS.Width22, left: CONSTANTS.Width12, backgroundColor: '#FFFFFF80' }]}>
                                                    <Icon name={'video-circle'}
                                                        size={CONSTANTS.Width16}
                                                        color={'#151515'}
                                                        style={[Styles.marginRight4]} />

                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                        {item?.duration}
                                                    </Text>
                                                </View>

                                                <View style={[Styles.padding8, Styles.paddingBottom12]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#000000' }]}>
                                                        {item?.title}
                                                    </Text>

                                                    <View style={[Styles.marginTop12, Styles.marginBottom2]}>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                            {item?.speaker_name}
                                                        </Text>
                                                    </View>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, { color: '#151515' }]}>
                                                        {item?.designation}
                                                    </Text>
                                                </View>
                                            </TouchableOpacity>
                                        )
                                    })
                                }
                            </ScrollView>
                            <Accordion
                                activeSections={activeSection}
                                touchableComponent={View}
                                sections={FAQ}
                                renderHeader={_renderHeader}
                                renderContent={_renderContent}
                            />
                        </ScrollView>
                    )
                }
                <View style={[Styles.padding16]}>
                    <PrimaryButton label={"Start Investing"}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _startInvesting()} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}