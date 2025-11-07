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
import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { PrimaryButton } from '../../Components/Button';

const FAQ = [
    {
        id: 1,
        question: 'What is the min amount I need to invest?',
        answer: 'answer is here'
    },
    {
        id: 2,
        question: 'How do I ensure my money is safe?',
        answer: 'answer is here'
    },
    {
        id: 1,
        question: 'What is the min amount I need to invest?',
        answer: 'answer is here'
    },
    {
        id: 1,
        question: 'How do I ensure my money is safe?',
        answer: 'answer is here'
    },
];

const INVESTMENTS_DATA = [
    {
        state: 'Kerala',
        daily: '₹1.1 Cr',
        overall: '₹4.4 Cr'
    },
    {
        state: 'Kerala',
        daily: '₹1.1 Cr',
        overall: '₹4.4 Cr'
    },
    {
        state: 'Kerala',
        daily: '₹1.1 Cr',
        overall: '₹4.4 Cr'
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
                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#151515' }]}>
                        {section.answer}
                    </Text>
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
                        <ActivityIndicators />
                    ) : (
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            nestedScrollEnabled={true}
                            showsVerticalScrollIndicator={false}>
                            <View style={[Styles.marginTop32, Styles.alignSelfCenter, Styles.paddingHorizontal24]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, { color: '#000000' }, Styles.textAlignCenter]}>
                                    Know why a mandatory investment
                                </Text>

                                <View style={[Styles.marginTop8]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.colorBlack, Styles.textAlignCenter]}>
                                        Dynamic investments{'\n'} <Text style={[Styles.colorBlue]}>tailored to your goals</Text> and{'\n'} market trends.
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
                                    Trusted by 1,000s of investors like you
                                </Text>

                                <View style={[Styles.row, Styles.alignSelfCenter, Styles.marginTop12, Styles.paddingVertical4, Styles.paddingHorizontal8, Styles.borderRadius20, { backgroundColor: '#F4F4F4' }]}>
                                    <Icon name={'shield-tick'}
                                        size={CONSTANTS.Width16}
                                        color={'#04B488'}
                                        style={[Styles.marginRight4]} />

                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                        ARN-23433
                                    </Text>
                                </View>

                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.textAlignCenter, { color: '#151515' }]}>
                                    Hear from our TEAM
                                </Text>
                            </View>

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
                                                style={[Styles.borderRadius16, Styles.width258, Styles.marginRight16, { backgroundColor: '#F9FAFF', borderColor: '#E1E7FF' }, Styles.borderWidth1]}>
                                                <Image source={{ uri: item?.thumbnail }}
                                                    resizeMode={'cover'}
                                                    style={[Styles.width258, Styles.height116, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]} />

                                                <View style={[Styles.padding4, Styles.borderRadius100, Styles.rowCenter, Styles.position, { top: CONSTANTS.Width81, left: CONSTANTS.Width12, backgroundColor: '#FFFFFF80' }]}>
                                                    <Icon name={'video-circle'}
                                                        size={CONSTANTS.Width16}
                                                        color={'#151515'}
                                                        style={[Styles.marginRight4]} />

                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                        {item?.duration}
                                                    </Text>
                                                </View>

                                                <View style={[Styles.paddingHorizontal12, Styles.paddingTop12, Styles.paddingBottom16]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, { color: '#151515' }]}>
                                                        {item?.title}
                                                    </Text>

                                                    <View style={[Styles.marginTop12, Styles.marginBottom2]}>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, { color: '#151515' }]}>
                                                            {item?.speaker_name}
                                                        </Text>
                                                    </View>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                        {item?.designation}
                                                    </Text>
                                                </View>
                                            </TouchableOpacity>
                                        )
                                    })
                                }
                            </ScrollView>

                            <View style={[Styles.paddingHorizontal16, Styles.marginTop24, Styles.marginBottom16]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight20, { color: '#151515' }, Styles.marginBottom16]}>
                                    Indian Mutual Fund Investment facts
                                </Text>

                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, { color: '#151515' }]}>
                                    Our platform features <Text style={[Styles.poppinsSemiBold]}>expert-backed</Text> allocation and is fully <Text style={[Styles.poppinsSemiBold]}>SEBI-regulated</Text> for your safety. We manage over <Text style={[Styles.poppinsSemiBold]}>₹10,000Cr</Text> in Assets, proving our commitment to long-term wealth creation.
                                </Text>
                            </View>

                            <Image source={require('../../../Assets/images/mandatory-inv-graph.png')}
                                resizeMode={'contain'}
                                style={[Styles.width328, Styles.height194, Styles.alignSelfCenter]} />

                            <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, { color: '#151515' }, Styles.marginBottom16]}>
                                    Statewise breakdown
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight16, { color: '#151515' }]}>
                                    To offer complete transparency, we visualize the geographical distribution of funds on our platform. This table reflects the total volume of assets based on the investors' reported locations.
                                </Text>

                                <View style={[Styles.marginTop16, Styles.marginBottom24]}>

                                    <View style={[Styles.row, Styles.alignItemsFlexEnd, Styles.borderBottomWidth1, { borderBottomColor: '#E1E7FF' }]}>
                                        <View style={[Styles.width70, Styles.height36, Styles.center, Styles.borderLeft2, Styles.borderTopWidth1, Styles.borderTopLeftRadius16, { borderLeftColor: '#E1E7FF', borderTopColor: '#E1E7FF', backgroundColor: '#F9FAFF' }]}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                States
                                            </Text>
                                        </View>
                                        <View style={[Styles.flexOne, Styles.center, Styles.borderRight2, Styles.borderTopWidth1, Styles.borderLeft2, Styles.height48, Styles.borderTopLeftRadius16, { borderRightColor: '#E1E7FF', borderLeftColor: '#E1E7FF', borderTopColor: '#E1E7FF', backgroundColor: '#F0F5FF' }]}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                daily Investments
                                            </Text>
                                        </View>
                                        <View style={[Styles.flexOne, Styles.center, Styles.borderTopWidth1, Styles.borderRight2, Styles.height48, Styles.borderTopRightRadius16, { borderTopColor: '#E1E7FF', borderRightColor: '#E1E7FF', backgroundColor: '#F0F5FF' }]}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                overall Investments
                                            </Text>
                                        </View>
                                    </View>

                                    <ScrollView bounces={false}
                                        overScrollMode={'never'}
                                        keyboardShouldPersistTaps={'always'}
                                        nestedScrollEnabled={true}
                                        showsVerticalScrollIndicator={false}
                                        style={[Styles.height120]}>
                                        {
                                            INVESTMENTS_DATA.map((item, index) => {
                                                return (
                                                    <View style={[Styles.row, Styles.alignItemsFlexStart]}
                                                        key={index}>
                                                        <View style={[Styles.width70, Styles.height36, Styles.center, Styles.borderLeft2, Styles.borderBottomWidth1, { borderLeftColor: '#E1E7FF', borderBottomColor: '#E1E7FF', backgroundColor: '#F9FAFF' }, index == INVESTMENTS_DATA.length - 1 && [Styles.borderBottomLeftRadius16]]}>
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight20, { color: '#151515' }]}>
                                                                {item.state}
                                                            </Text>
                                                        </View>
                                                        <View style={[Styles.flexOne, Styles.center, Styles.borderRight2, Styles.borderBottomWidth1, Styles.borderLeft2, { borderRightColor: '#E1E7FF', borderLeftColor: '#E1E7FF', borderBottomColor: '#E1E7FF', backgroundColor: '#F0F5FF' }, index == INVESTMENTS_DATA.length - 1 ? [Styles.height48, Styles.borderBottomLeftRadius16] : [Styles.height36]]}>
                                                            <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight20, { color: '#151515' }]}>
                                                                {item.daily}
                                                            </Text>
                                                        </View>
                                                        <View style={[Styles.flexOne, Styles.center, Styles.borderBottomWidth1, Styles.borderRight2, { borderBottomColor: '#E1E7FF', borderRightColor: '#E1E7FF', backgroundColor: '#F0F5FF' }, index == INVESTMENTS_DATA.length - 1 ? [Styles.height48, Styles.borderBottomRightRadius16] : [Styles.height36]]}>
                                                            <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight20, { color: '#151515' }]}>
                                                                {item.overall}
                                                            </Text>
                                                        </View>
                                                    </View>
                                                )
                                            })
                                        }
                                    </ScrollView>
                                </View>
                            </View>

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