/*
    File: initial-invest-options.js
    Description: initial invest options screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image, FlatList, ActivityIndicator, Modal, TouchableWithoutFeedback, TextInput } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { Chart, VerticalAxis, HorizontalAxis, Line, Area } from 'react-native-responsive-linechart';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { EmptyScreen } from '../../Components/EmptyScreen';
import { _formatToRupees } from '../../../Helper';
import { IFSHIndicator } from '../../Components/Activity-Indicator';
import { InfoModal } from '../../Components/Modal';
import { Store } from '../../../Store';

const OPTIONS = [

    {
        id: 'GOLD/SILVER',
        name: 'Gold/Silver',
    },
    {
        id: 'DEBT',
        name: 'Debt',
    },
    {
        id: 'EQUITY',
        name: 'Equity',
    },
    {
        id: 'EXPLORE',
        name: 'Explore',
    },
];

export default function InitialInvestOptions(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [searchEnabled, setSearchEnabled] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('GOLD/SILVER');
    const [apiLoading, setApiLoading] = useState(true);
    const [funds, setFunds] = useState([]);
    const [showWhyModal, setShowWhyModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState([]);
    const [endReached, setEndReached] = useState(false);
    const [pageNum, setPageNum] = useState(0);
    const [pageLoading, setPageLoading] = useState(false);
    const [showVerificationPendingModal, setShowVerificationPendingModal] = useState(false);

    useEffect(() => {
        _getExploreFundList(selectedCategory);
    }, []);

    useEffect(() => {
        if (searchEnabled) {
            _handleSearch();
        }
    }, [searchQuery, searchEnabled, pageNum]);

    // handling back button
    const _handleback = () => {
        if (searchEnabled) {
            setSearchEnabled(false);
        } else {
            navigation.goBack();
        }
    }

    // handling invest now
    const _handleInvestNow = (id, name) => {
        setSelectedCategory(id);
        setFunds([]);
        _getExploreFundList(id);
    }

    // toggling search
    const _toggleSearch = (status) => {
        setSearchEnabled(status);
    }

    // toggling why modal
    const _toggleWhyModal = (status) => {
        setShowWhyModal(status);
    }

    const _handleInvest = (item) => {
        // NRI with pending bank verification (proof uploaded) can't invest yet — show pending modal
        let signup_progress = Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.status;
        console.log('signup_progress |', signup_progress);
        
        if (signup_progress == 'BANK_VERIFICATION_PENDING') {
            setShowVerificationPendingModal(true);
            return;
        }
        // navigation.navigate("startInvestment", {fundData: item});
        navigation.navigate('investmentSummaryAuth', {
            mf_id: item.mf_id,
            type: 'MF',
            is_invest_more: false,
            authFlow: true,
            data: item
        });
    }

    // pending modal -> dismiss and stay on invest options
    const _handleClosePendingModal = () => {
        setShowVerificationPendingModal(false);
    }


    // API : List funds
    async function _getExploreFundList(id) {
        setApiLoading(true);
        let is_get = false;
        let api = 'scheme/list';
        let params = {
            page_num: 1,
            page_size: 100,
            scheme_name: '',
            onboarding: true,
            amc_code: null,
            sort: 1,        // 1=> AUM , 2=> sort by returns
            fund_category: id,
        };


        try {
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setFunds(response?.data?.funds ?? [])
            } else if (response.status_code == 400) {
                setFunds([]);
            }
            setApiLoading(false);
        } catch (error) {
            console.log('api error', error)
        }
    }

    // API - Search funds
    async function _handleSearch() {
        let is_get = false;
        let api = 'scheme/list';
        let params = {
            page_num: 1,
            page_size: 100,
            scheme_name: searchQuery,
            onboarding: true,
        };

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                if ((pageNum > 1) && (searchResult.length > 0)) {
                    setSearchResult(searchResult.concat(response.data.funds));
                } else {
                    setSearchResult([...response.data.funds]);
                };

                setApiLoading(false);
                setPageLoading(false);
            } else if (response.status_code == 400) {
                setEndReached(true);
                if (pageNum == 1) {
                    setSearchResult([]);
                };
            }
            setApiLoading(false);
            setPageLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error)
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                <View style={[Styles.flexOne]}>

                    <CustomHeader type={1}
                        isV2={true}
                        onBack={_handleback}
                        label={searchEnabled ? 'Explore Mutual Funds' : ''} />

                    {
                        (!searchEnabled) && (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _toggleWhyModal(true)}
                                style={[Styles.position, { top: CONSTANTS.Width24, right: CONSTANTS.Width16 }]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlue]}>
                                    Why Mandatory invest?
                                </Text>
                            </TouchableOpacity>
                        )
                    }

                    {
                        (!searchEnabled) ? (


                            // ---------------------------- TOP PICKS UI ----------------------------
                            <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>

                                <View style={[Styles.rowCenter, Styles.justifyCenter, Styles.marginBottom6]}>
                                    <Image source={require('../../../Assets/images/feather-right.png')}
                                        resizeMode={'contain'}
                                        style={[{ width: CONSTANTS.Width8, height: CONSTANTS.Width14 }, Styles.transForm180, Styles.marginRight8]} />

                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorOrngoonGreen]}>
                                        Top picks for you
                                    </Text>

                                    <Image source={require('../../../Assets/images/feather-right.png')}
                                        resizeMode={'contain'}
                                        style={[{ width: CONSTANTS.Width8, height: CONSTANTS.Width14 }, Styles.marginLeft6]} />
                                </View>

                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.textAlignCenter, { color: '#151515' }]}>
                                    Index funds are already trusted with <Text style={[Styles.poppinsSemiBold]}>₹3.2 lakh crore in India.</Text>
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.textAlignCenter, Styles.marginTop4, { color: '#151515' }]}>
                                    Your <Text style={[Styles.poppinsSemiBold]}>personalised portfolio</Text> follows the same disciplined, low-cost approach
                                </Text>

                                {/* categories */}
                                <View style={[Styles.row, Styles.marginTop24, Styles.marginBottom8]}>
                                    <ScrollView bounces={false}
                                        overScrollMode={'never'}
                                        horizontal={true}
                                        showsHorizontalScrollIndicator={false}>
                                        {
                                            OPTIONS.map((item, index) => {

                                                let is_selected = item.id == selectedCategory;
                                                return (
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => -_handleInvestNow(item.id, item.name)}
                                                        key={index}
                                                        style={[Styles.paddingHorizontal12, Styles.paddingVertical6, Styles.borderRadius24, Styles.marginRight8, is_selected ? [Styles.backgroundColorBlue] : [{ backgroundColor: '#EBEFFF' }]]}>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, is_selected ? [Styles.colorWhite] : [{ color: '#262626' }]]}>
                                                            {item.name}
                                                        </Text>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                    </ScrollView>
                                </View>

                                {/* funds list */}
                                {
                                    (apiLoading) ?
                                        <View style={[Styles.flexOne, Styles.center]}>
                                            <IFSHIndicator type={2} />
                                        </View>
                                        :
                                        <View style={[Styles.flexOne]}>
                                            <FlatList data={funds}
                                                bounces={false}
                                                showsVerticalScrollIndicator={false}
                                                horizontal={false}
                                                overScrollMode={'never'}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                contentContainerStyle={[Styles.paddingTop16]}
                                                renderItem={({ item, index }) => {
                                                    // console.log("", item)
                                                    return (
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => _handleInvest(item)}
                                                            style={[Styles.flexOne, Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, Styles.marginBottom16, { borderColor: '#BFD8FE', backgroundColor: '#EFF5FF' }]}>
                                                            <View style={[Styles.flexOne, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                                                                <View style={[Styles.flexOne, Styles.rowCenter, Styles.paddingBottom8, Styles.borderBottomWidth1, { borderBottomColor: '#BFD8FE' }]}>
                                                                    <Image source={{ uri: item.image }}
                                                                        resizeMode={'contain'}
                                                                        style={[Styles.heightWidth32]} />

                                                                    <View style={[Styles.flexOne, Styles.marginLeft8]}>
                                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.flexOne]}
                                                                            numberOfLines={1}
                                                                            ellipsizeMode={'tail'}>
                                                                            {item.scheme_name}
                                                                        </Text>

                                                                        <View style={[Styles.rowCenter]}>
                                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                                Commodities
                                                                            </Text>
                                                                            <View style={[Styles.height2, Styles.borderRadius10, Styles.marginHorizontal4, { width: CONSTANTS.Width2, backgroundColor: '#93B5E9' }]} />
                                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                                {item.asset_category}
                                                                            </Text>
                                                                        </View>
                                                                    </View>

                                                                    <Icon name={'chevron-down'}
                                                                        size={CONSTANTS.Width16}
                                                                        color={COLORS.BLUE}
                                                                        style={Styles.transForm270} />
                                                                </View>
                                                            </View>

                                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop12]}>
                                                                <View>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                                        Last {item?.returns?.tenure_text ?? ''}
                                                                    </Text>
                                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                                        {item?.returns?.returns_percentage_text ?? ''}
                                                                    </Text>
                                                                </View>

                                                                <View>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                                        Min invest
                                                                    </Text>
                                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                                        {_formatToRupees(item?.min_investment?.lumpsum)}
                                                                    </Text>
                                                                </View>

                                                                <View>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                                        Fund size
                                                                    </Text>
                                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                                        {item?.fund_size ?? ''}
                                                                    </Text>
                                                                </View>
                                                            </View>
                                                        </TouchableOpacity>
                                                    )
                                                }}
                                                ListEmptyComponent={() => {
                                                    return (
                                                        <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                            <EmptyScreen image={require("../../../Assets/images/empty_screen.png")}
                                                                title={'No result found'}
                                                                message='There is nothing to show right now' />
                                                        </View>
                                                    )
                                                }}
                                                // ListFooterComponent={() => {
                                                //     return (
                                                        
                                                //     )
                                                // }}
                                                 />
                                            <View>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _toggleSearch(true)}
                                                    style={[Styles.backgroundColorLightViolet, Styles.padding12, Styles.borderRadius16, Styles.rowCenter, Styles.marginVertical16]}>
                                                    <View style={[Styles.flexOne]}>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, { color: '#151515' }]}>
                                                            Explore our full range of funds and find more expert-backed investment opportunities.
                                                        </Text>

                                                        <View style={[Styles.marginTop8, Styles.paddingHorizontal8, Styles.paddingVertical4, Styles.borderRadius16, Styles.backgroundColorBlue, Styles.alignSelfFlexStart]}>
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.colorWhite]}>
                                                                Explore More Funds
                                                            </Text>
                                                        </View>
                                                    </View>

                                                    <Image source={require('../../../Assets/images/search.png')}
                                                        resizeMode={'cover'}
                                                        style={[Styles.heightWidth40]} />
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                }
                            </View>
                        ) : (


                            // ---------------------------- SEARCH UI ----------------------------
                            <View style={[Styles.flexOne]}>

                                {/* search input */}
                                <View style={[Styles.marginHorizontal16, Styles.height48, Styles.marginBottom16, Styles.paddingHorizontal16, Styles.row, Styles.alignItemsCenter, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorLiteLightGrey]}>

                                    {/* search icon */}
                                    <Icon name={'search-normal'}
                                        size={CONSTANTS.Width24}
                                        color={COLORS.LITE_GREY} />

                                    <TextInput value={searchQuery}
                                        allowFontScaling={false}
                                        placeholder={'Search with fund name'}
                                        selectionColor={COLORS.LAVENDER_GREY}
                                        placeholderTextColor={COLORS.LAVENDER_GREY}
                                        cursorColor={COLORS.PRIMARY_COLOR}
                                        style={[Styles.height48, Styles.poppinsRegular, Styles.fontSize14, Styles.flexOne, Styles.paddingLeft16, Styles.colorBlack, { textAlign: 'justify' }]}
                                        onChangeText={(query) => setSearchQuery(query)} />

                                    {
                                        (searchQuery != null && searchQuery.length != 0) &&
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            hitSlop={{ bottom: 10, left: 10, right: 10, top: 10 }}
                                            onPress={() => {
                                                setSearchQuery('');
                                            }}>
                                            <Icon name={'close'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.BLACK}
                                                style={[Styles.marginLeft8]} />
                                        </TouchableOpacity>
                                    }
                                </View>

                                {
                                    (apiLoading) ? (
                                        <View style={[Styles.flexOne, Styles.center]}>
                                            {/* <ActivityIndicator color={COLORS.PRIMARY_COLOR} size={'small'} /> */}
                                            <IFSHIndicator type={2} />
                                        </View>
                                    ) : (
                                        <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>
                                            <FlatList data={searchResult}
                                                bounces={false}
                                                showsVerticalScrollIndicator={false}
                                                horizontal={false}
                                                overScrollMode={'never'}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                contentContainerStyle={[Styles.paddingTop16]}
                                                renderItem={({ item, index }) => {
                                                    return (
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => _handleInvest(item)}
                                                            style={[Styles.flexOne, Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, Styles.marginBottom16, { borderColor: '#BFD8FE', backgroundColor: '#EFF5FF' }]}>
                                                            <View style={[Styles.flexOne, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                                                                <View style={[Styles.flexOne, Styles.rowCenter, Styles.paddingBottom8, Styles.borderBottomWidth1, { borderBottomColor: '#BFD8FE' }]}>
                                                                    <Image source={{ uri: item.image }}
                                                                        resizeMode={'cover'}
                                                                        style={[Styles.heightWidth32]} />

                                                                    <View style={[Styles.flexOne, Styles.marginLeft8]}>
                                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.flexOne]}
                                                                            numberOfLines={1}
                                                                            ellipsizeMode={'tail'}>
                                                                            {item.scheme_name}
                                                                        </Text>

                                                                        <View style={[Styles.rowCenter]}>
                                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                                Commodities
                                                                            </Text>
                                                                            <View style={[Styles.height2, Styles.borderRadius10, Styles.marginHorizontal4, { width: CONSTANTS.Width2, backgroundColor: '#93B5E9' }]} />
                                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                                {item.asset_category}
                                                                            </Text>
                                                                        </View>
                                                                    </View>

                                                                    <Icon name={'chevron-down'}
                                                                        size={CONSTANTS.Width16}
                                                                        color={COLORS.BLUE}
                                                                        style={Styles.transForm270} />
                                                                </View>
                                                            </View>

                                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop12]}>
                                                                <View>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                                        Last {item?.returns?.tenure_text ?? ''}
                                                                    </Text>
                                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                                        {item?.returns?.returns_percentage_text ?? ''}
                                                                    </Text>
                                                                </View>

                                                                <View>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                                        Min invest
                                                                    </Text>
                                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                                        {_formatToRupees(item?.min_investment?.lumpsum)}
                                                                    </Text>
                                                                </View>

                                                                <View>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                                        Fund size
                                                                    </Text>
                                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                                        {item?.fund_size ?? ''}
                                                                    </Text>
                                                                </View>
                                                            </View>
                                                        </TouchableOpacity>
                                                    )
                                                }}
                                                ListEmptyComponent={() => {
                                                    return (
                                                        <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                            <EmptyScreen
                                                                image={require("../../../Assets/images/empty_screen.png")}
                                                                title={(searchQuery.length > 0) && (searchResult.length === 0) ? 'No result found' : 'Nothing in here'}
                                                                message='There is nothing to show right now' />
                                                        </View>
                                                    )
                                                }} />
                                        </View>
                                    )
                                }
                            </View>
                        )
                    }

                </View>
            </KeyboardAvoidingView>

            {
                (showWhyModal) && (
                    <Modal animationType={'fade'}
                        statusBarTranslucent
                        transparent
                        visible={showWhyModal}
                        onRequestClose={() => _toggleWhyModal(false)}>

                        {/* close modal */}
                        <TouchableWithoutFeedback>
                            <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
                        </TouchableWithoutFeedback>

                        <View style={[Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                            <View style={[Styles.padding16, Styles.backgroundColorWhite, Styles.borderTopRightRadius16, Styles.borderTopLeftRadius16, Styles.safeAreaBottom]}>
                                <View style={[Styles.row, Styles.spaceBetween, Styles.marginBottom16]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                        Why Mandatory invest?
                                    </Text>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                        onPress={() => _toggleWhyModal(false)}>
                                        <Icon name={'close'}
                                            size={CONSTANTS.Width20}
                                            color={COLORS.BLACK} />
                                    </TouchableOpacity>
                                </View>

                                <View style={[Styles.marginBottom16]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                        The initial investment is not just a payment, it is the <Text style={[Styles.poppinsSemiBold]}>final mandatory step in creating and activating your official investment portfolio</Text> on our regulated platform. Once this small investment is successfully processed, your investor account is officially registered with the Asset Management Company (AMC) and the platform, which then <Text style={[Styles.poppinsSemiBold]}>unlocks your personalized home screen and all portfolio tracking features.</Text>
                                        {/* Please complete your first transaction to personalize your experience and proceed to the next step. */}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </Modal>
                )
            }

            {
                (showVerificationPendingModal) && (
                    <InfoModal show={showVerificationPendingModal}
                        image={require('../../../Assets/images/bank-pending.png')}
                        title={`We’re verifying your details`}
                        description={`This usually takes up to 12 hours. We’ll notify you once it’s complete.`}
                        primaryBtnTxt={'Got it'}
                        onPrimarySubmit={_handleClosePendingModal} />
                )
            }
        </SafeAreaView>
    )
}