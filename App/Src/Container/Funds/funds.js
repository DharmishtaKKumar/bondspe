/* File : funds.js
 * Description :  funds screen
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native, react-native-safe-area-view
 * Version : v1.1
*/

import React, { Fragment, memo, useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, Platform, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useIsFocused } from "@react-navigation/native";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { SearchInput, SectionTitle } from "../../Components/FormElement";
import { AMCFilterModal, FundSortModal } from "../../Components/Modal";
import { FundCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { TabHeader } from "../../Components/Header";
import { Service } from "../../../Service";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";

export default memo(Funds);
function Funds(props) {

    // navigation declaration
    const navigation = useNavigation();
    const isFocused = useIsFocused();
    const initialRender = useRef(true);
    const searchEnabled = useRef(false);
    const fetchDataRef = useRef(false);
    const pageRef = useRef(1);

    //useState variables
    const [fundData, setFundData] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState([]);
    const [amcFilterModalVisible, setAmcFilterModalVisible] = useState(false);
    const [returnsFilterModalVisible, setReturnsFilterModalVisible] = useState(false);
    const [apiLoading, setApiLoading] = useState(true);
    const [pageNum, setPageNum] = useState(1);
    const [filterData, setFilterData] = useState({ amc: [], category: [] });
    const [amcFilterData, setAmcFilterData] = useState([]);
    const [amcFilterSelection, setAmcFilterSelection] = useState([]);
    const [categoryFilterSelection, setCategoryFilterSelection] = useState([]);
    const [pageLoading, setPageLoading] = useState(false);
    const [endReached, setEndReached] = useState(false);
    const [sortType, setSortType] = useState(2);
    const [showFilterBadge, setFilterBadgeStatus] = useState(false);
    const [FilterBadgeCount, setFilterBadgeCount] = useState(0);
    const [filterLoading, setFilterLoading] = useState(false);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {

            let selected_category = props.route.params;
            if (selected_category != undefined) {

                if (selected_category.category != undefined) {
                    setSearchQuery('');
                    searchEnabled.current = false;
                    setCategoryFilterSelection([...selected_category.category]);
                    setPageLoading(true);
                    setEndReached(false);
                    fundData.length = 0;
                    setFundData([]);
                    setPageNum(1);
                }
            }
            setApiLoading(true);
            setPageNum(1);
            _getAMCfilterData()
        });

        // Return the function to unsubscribe from the event so it gets removed on unmount
        return () => unsubscribe;
    }, [isFocused]);

    useEffect(() => {
        if (searchQuery.length != 0) {
            if (initialRender.current == false) {
                searchEnabled.current = true;
                setPageNum(1);
                setApiLoading(true);
                _handleSearch();
            } else {
                initialRender.current = false;
            }
        } else {
            searchEnabled.current = false;
            searchResult.length = 0;
            setFilterLoading(true);
            setSearchResult([]);
            setEndReached(false);
            setPageNum(1);
        }
    }, [searchQuery]);

    useEffect(() => {
        if (pageNum > 1) {
            if (fetchDataRef.current == false && searchEnabled.current == false && searchResult.length == 0) {
                _getExploreFundList();
            } else if ((searchEnabled.current == true) && (searchQuery.length > 0) && (searchResult.length > 0)) {
                _handleSearch();
            }
        }
    }, [pageNum]);


    useEffect(() => {
        if (amcFilterSelection.length > 0 || categoryFilterSelection.length > 0) {
            pageRef.current = 1;
            _getExploreFundList();
        };

        if (props.route.params != undefined && initialRender.current == false) {  // updating props.route.params to reflect in filter for next time
            props.route.params.category = [...categoryFilterSelection];
        };

        let amc_filter_selected_count = (amcFilterSelection.length > 0 && amcFilterSelection[0] != null) ? amcFilterSelection.length : 0;
        let category_filter_selected_count = (categoryFilterSelection.length > 0 && categoryFilterSelection[0] != null) ? categoryFilterSelection.length : 0;
        let total_filter_count = amc_filter_selected_count + category_filter_selected_count;

        if (amc_filter_selected_count != 0 || category_filter_selected_count != 0) {
            setFilterBadgeCount(total_filter_count);
            setFilterBadgeStatus(true);
        } else {
            setFilterBadgeCount(0);
            setFilterBadgeStatus(false);
        };

    }, [amcFilterSelection, categoryFilterSelection]);


    useEffect(() => {
        if ((props.route?.params?.category == undefined) || (fetchDataRef.current == false && initialRender.current == false && (JSON.stringify(props.route?.params?.category) === JSON.stringify(categoryFilterSelection)))) {
            setApiLoading(true);
            setEndReached(false);
            setPageNum(1);
            fundData.length = 0;
            setFundData([]);
            pageRef.current = 1;
            _getExploreFundList();

        }
    }, [sortType]);

    // handling filter visibility
    const _closeAmcModal = (status) => {
        setAmcFilterModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = (amc_list, category_list) => {
        setApiLoading(true);
        setEndReached(false);
        setFilterLoading(true);
        setAmcFilterSelection([...amc_list]);
        setCategoryFilterSelection([...category_list]);
        fundData.length = 0;
        setFundData([]);
        setPageNum(1);
        setAmcFilterModalVisible(false);
    }

    const _handleOnChangeSortType = (id) => {
        if (sortType != id) {
            setSortType(id);
        };
        setReturnsFilterModalVisible(false);
    }

    //handling return filter modal
    const _handleReturnFilterVisible = (status) => {
        setReturnsFilterModalVisible(status);
    }

    // handling fund navigation
    const _handleFund = () => {
        navigation.navigate('fundDetail');
    }

    // handling the pagination
    const _handlePagination = () => {
        if (pageLoading == false && endReached == false) {
            pageRef.current = pageNum + 1;
            setPageNum(pageNum + 1);
            setPageLoading(true);
        }
    }

    // API : Funds filter data
    async function _getAMCfilterData() {
        let is_get = true;
        let api = 'scheme/filter-data';
        let auth_token = null;
        let params = null;
        try {
            let response = await Service(is_get, api, params, auth_token);

            if (response.status_code == 200) {
                let amc_list = response.data?.amc?.length > 0 ? response.data.amc : [];
                let category_list = response.data?.category?.length > 0 ? response.data.category : [];

                setAmcFilterData(response.data.amc);
                setFilterData({
                    amc: amc_list,
                    category: category_list
                });
            } else {
                setAmcFilterData('');
            }

            if (fetchDataRef.current == false) {
                setApiLoading(false);
            }
        } catch (error) {
            // setApiLoading(false);
            console.log('api error', error)
        }
    }

    // API : List funds
    async function _getExploreFundList() {
        fetchDataRef.current = true;    // ref variable for get-fundList API call started
        let scheme_category = categoryFilterSelection.length === 0 ? null : categoryFilterSelection[0] == null ? null : categoryFilterSelection;
        let fund_data = fundData;
        let is_get = false;
        let api = 'scheme/list';
        let auth_token = null;
        let params = {
            page_num: pageRef.current,
            page_size: 10,
            scheme_name: '',
            amc_code: amcFilterSelection[0] == null ? null : amcFilterSelection,    // Array of id [180, 181]
            sort: sortType,        // 1=> AUM , 2=> sort by returns
            scheme_category: scheme_category,     // Array of category ["Debt", "Hybrid"]
        };


        try {
            let response = await Service(is_get, api, params, auth_token);

            // console.log('response', params, JSON.stringify(response));
            fetchDataRef.current = false;
            initialRender.current = false;

            if (response.status_code == 200) {
                setFundData(fund_data.concat(response.data.funds));
                setPageLoading(false);
                setApiLoading(false);
                setEndReached(false);

            } else if (response.status_code == 400) {
                setEndReached(true);
                setApiLoading(false);
                setPageLoading(false);
            }

        } catch (error) {
            fetchDataRef.current = false;
            console.log('api error', error)
        }
    }

    // API - Search funds
    async function _handleSearch() {
        let is_get = false;
        let api = 'scheme/list';
        let auth_token = null;
        let params = {
            page_num: pageNum,
            page_size: 100,
            scheme_name: searchQuery
        };

        try {
            let response = await Service(is_get, api, params, auth_token);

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
            console.log('api error', error)
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges= {CONSTANTS.edges}>

            {/* heading */}
            <TabHeader type={2}
                title={'Explore funds'} />

            {/* search input */}
            <View style={[Styles.marginHorizontal16, Styles.height56, Styles.marginBottom16, Styles.paddingHorizontal16, Styles.row, Styles.alignItemsCenter, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorLiteLightGrey]}>

                {/* search icon */}
                <Icon name={'search-normal'}
                    size={CONSTANTS.Width24}
                    color={COLORS.LITE_GREY} />

                <TextInput value={searchQuery}
                    editable={(filterLoading != false) ? true : false}
                    allowFontScaling={false}
                    placeholder={'Search with fund name'}
                    selectionColor={COLORS.LAVENDER_GREY}
                    placeholderTextColor={COLORS.LAVENDER_GREY}
                    cursorColor={COLORS.PRIMARY_COLOR}
                    style={[Styles.height56, Styles.poppinsRegular, Styles.fontSize14, Styles.flexOne, Styles.paddingLeft16, Styles.colorBlack, { textAlign: 'justify' }]}
                    onChangeText={(query) => setSearchQuery(query)} />

                {
                    (searchQuery != null && searchQuery.length != 0) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        hitSlop={{ bottom: 10, left: 10, right: 10, top: 10 }}
                        onPress={() => {
                            setSearchQuery('');
                            searchEnabled.current = false;
                        }}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width24}
                            color={COLORS.BLACK}
                            style={[Styles.marginLeft8]} />
                    </TouchableOpacity>
                }
            </View>

            <View style={[Styles.flexGrowOne, Styles.paddingHorizontal16]}>
                {
                    (apiLoading) == true ?
                        <IFSHIndicator type={2} />
                        :
                        <Fragment>
                            {
                                <View style={[]}>
                                    {
                                        (searchEnabled.current === true && searchQuery.length > 0) ?
                                            <View>
                                                <SectionTitle style={[Styles.marginHorizontal0]}
                                                    title={'Search results'} />
                                            </View>
                                            :
                                            <View style={[Styles.row, Styles.spaceBetween, { marginBottom: 12 }]}>
                                                {
                                                    <Fragment>
                                                        {/* filter modal */}
                                                        <View>
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                onPress={() => _closeAmcModal(true)}
                                                                style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                                                                <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorDarkishGrey, Styles.lineHeight24]}>
                                                                    Filter
                                                                </Text>
                                                                <Icon name={'child-arrow'}
                                                                    color={COLORS.DARKISH_GREY}
                                                                    size={CONSTANTS.Width24} />
                                                            </TouchableOpacity>

                                                            {
                                                                (showFilterBadge) &&    // active Badge for filter-button highlight on selecting filter items
                                                                <View style={[Styles.heightWidth18, Styles.backgroundColorBlue, Styles.borderRadius16, Styles.center, Styles.position, Styles.topMinus5, Styles.right0]}>
                                                                    <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.interRegular, Styles.textAlignCenter, Styles.colorWhite]}>
                                                                        {FilterBadgeCount}
                                                                    </Text>
                                                                </View>
                                                            }
                                                        </View>

                                                        {/* returns modal */}
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4]}
                                                            onPress={() => _handleReturnFilterVisible(true)}>
                                                            <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorDarkishGrey, Styles.lineHeight24]}>
                                                                {(sortType === 1 || sortType === 2) ? 'AUM' : 'Returns'}
                                                            </Text>
                                                            <Icon name={'child-arrow'}
                                                                color={COLORS.DARKISH_GREY}
                                                                size={CONSTANTS.Width24} />
                                                        </TouchableOpacity>
                                                    </Fragment>
                                                }
                                            </View>
                                    }

                                    <View style={[{ paddingBottom: CONSTANTS.Width336}]}>
                                        <FlatList data={(searchQuery.length > 0) ? searchResult : fundData}
                                            bounces={false}
                                            overScrollMode="never"
                                            showsVerticalScrollIndicator={false}
                                            keyExtractor={(item, i) => `key-${i}`}
                                            style={[Styles.flexGrowOne]}
                                            contentContainerStyle={[searchQuery.length == 0 && Styles.paddingBottom184]}
                                            onEndReachedThreshold={0.01}
                                            onEndReached={() => {
                                                _handlePagination();
                                            }}
                                            renderItem={({ item, index }) => {
                                                if (item.image == null) {
                                                    return;
                                                }
                                                return (
                                                    <FundCard data={item}
                                                        type={1}
                                                        lastItem={(searchQuery.length > 0) ? searchResult.length - 1 == index : fundData.length - 1 == index} />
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
                                            }}
                                            ListFooterComponent={() => {
                                                return (
                                                    <Fragment>
                                                        {
                                                            (pageLoading == true) &&
                                                            <View style={[Styles.marginBottom16, Styles.marginTopMinus24]}>
                                                                <ActivityIndicators />
                                                            </View>
                                                        }
                                                    </Fragment>
                                                )
                                            }}
                                        />
                                    </View>
                                </View>
                            }
                        </Fragment>
                }

                <View style={[Styles.height72]} />
            </View>

            {/* AMC filter */}
            {
                (amcFilterModalVisible == true) &&
                <AMCFilterModal show={amcFilterModalVisible}
                    // data={amcFilterData}
                    amcFilterSelection={amcFilterSelection.length > 0 ? amcFilterSelection : null}
                    categoryFilterSelection={categoryFilterSelection.length > 0 ? categoryFilterSelection : null}
                    fundFilterData={filterData}
                    onClose={() => _closeAmcModal(false)}
                    onChangeFilter={_handleChangeFilter} />
            }

            {/* returns filter */}
            {
                (returnsFilterModalVisible == true) &&
                <FundSortModal show={returnsFilterModalVisible}
                    selectedId={sortType}
                    onChangeFilter={_handleOnChangeSortType}
                    onClose={() => _handleReturnFilterVisible(false)} />
            }
        </SafeAreaView>

    )
}