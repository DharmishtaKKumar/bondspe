/* File : funds.js
 * Description :  funds screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { Fragment, memo, useEffect, useState, useRef } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, FlatList, ScrollView } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { SearchInput } from "../../Components/FormElement";
import { AMCFilterModal, FundSortModal } from "../../Components/Modal";
import { FundCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { TabHeader } from "../../Components/Header";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";

export default memo(Funds);
function Funds(props) {

    // navigation declaration
    const navigation = useNavigation();
    const isFocused = useIsFocused();
    const initialRender = useRef(true);
    const searchEnabled = useRef(false);

    //useState variables
    const [fundData, setFundData] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState([]);
    const [amcFilterModalVisible, setAmcFilterModalVisible] = useState(false);
    const [returnsFilterModalVisible, setReturnsFilterModalVisible] = useState(false);
    const [apiLoading, setApiLoading] = useState(true);
    const [pageNum, setPageNum] = useState(1);
    const [filterData, setFilterData] = useState({amc: [], category: []});
    const [amcFilterData, setAmcFilterData] = useState([]);
    const [amcFilterSelection, setAmcFilterSelection] = useState([]);
    const [categoryFilterSelection, setCategoryFilterSelection] = useState([]);
    const [pageLoading, setPageLoading] = useState(false);
    const [endReached, setEndReached] = useState(false);
    const [sortType, setSortType] = useState(1);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            
            let selected_category = props.route.params;
            if (selected_category != undefined) {
                if (selected_category.category != undefined) {
                    setCategoryFilterSelection(selected_category.category);
                    setPageLoading(true);
                    setEndReached(false);
                    setPageNum(1);
                    fundData.length= 0;
                    _getExploreFundList();
                    setFundData([]);
                    // console.log('Funds :: ',props.route?.params?.category, categoryFilterSelection)
                } 
            }
            setApiLoading(true);
            // setPageLoading(true);
            // setEndReached(false);
            // setPageNum(1);
            // fundData.length= 0;
            // setFundData([]);
            _getAMCfilterData();
        });

        // Return the function to unsubscribe from the event so it gets removed on unmount
        return ()=> {
            unsubscribe;
            
        };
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
            setSearchResult([]);
            setEndReached(false);
            setPageNum(1);
        }
    }, [searchQuery]);

    useEffect(() => {
        if (searchEnabled.current == false && searchResult.length == 0) {
            _getExploreFundList();
        } else if ((searchEnabled.current == true) && (searchQuery.length > 0) && (searchResult.length > 0)) {
            _handleSearch();
        }
    }, [pageNum]);
    

    useEffect(() => {
        
        if (amcFilterSelection.length != 0 || categoryFilterSelection.length != 0) {
            _getExploreFundList();
            setAmcFilterModalVisible(false);
        }
    }, [amcFilterSelection, categoryFilterSelection]);

    useEffect(()=> {
        // updating data to reflect in filter for next time
        if (props.route.params != undefined) {
            props.route.params.category = [...categoryFilterSelection];
        }
    }, [categoryFilterSelection]);

    useEffect(() => {
        setApiLoading(true);
        setEndReached(false);
        setPageNum(1);
        fundData.length= 0;
        setFundData([]);
        _getExploreFundList();
    }, [sortType]);

    // handling filter visibility
    const _closeAmcModal = (status) => {
        setAmcFilterModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = (amc_list , category_list) => {
        // console.log('category_list :: ',category_list)
        setApiLoading(true);
        setEndReached(false);
        setAmcFilterSelection([...amc_list]);
        setCategoryFilterSelection([...category_list]);
        fundData.length = 0;
        setFundData([]);
        setPageNum(1);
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
                let amc_list= response.data?.amc?.length > 0 ? response.data.amc : [];
                let category_list= response.data?.category?.length > 0 ? response.data.category : [];

                setAmcFilterData(response.data.amc);
                setFilterData({
                    amc: amc_list,
                    category: category_list
                });
            } else {
                setAmcFilterData('');
            }
            setApiLoading(false);
        } catch (error) {
            // setApiLoading(false);
            console.log('api error', error)
        }
    }

    // API : List funds
    async function _getExploreFundList() {
        let scheme_category= categoryFilterSelection.length === 0 ? null : categoryFilterSelection[0] == null ? null : categoryFilterSelection;
        let fund_data = fundData;
        let is_get = false;
        let api = 'scheme/list';
        let auth_token = null;
        let params = {
            page_num: pageNum,
            page_size: 10,
            scheme_name: '',
            amc_code: amcFilterSelection[0] == null ? null : amcFilterSelection,    // Array of id [180, 181]
            sort: sortType,        // 1=> AUM , 2=> sort by returns
            scheme_category: scheme_category,     // Array of category ["Debt", "Hybrid"]
        };

        
        try {
            let response = await Service(is_get, api, params, auth_token);
            // console.log('explore fund list :: =>', {params}, response.data.funds.length);
            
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
            // console.log('!!!! _handleSearch Search???', { params }, JSON.stringify(response));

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
            forceInset={CONSTANTS.forceInset}>

            {/* heading */}
            <TabHeader type={2}
                title={'Explore funds'} />

            {/* search input */}
            <View style={[Styles.position, Styles.marginTop40, Styles.paddingHorizontal16, Styles.paddingTop16]}>
                <View style={[Styles.paddingBottom16]}>
                    <SearchInput value={searchQuery}
                        list={searchResult}
                        onChange={(query, focusOutSearch) => {
                            setSearchQuery(query);
                            if (focusOutSearch === true) {
                                searchEnabled.current = false;
                            }
                        }}
                        onPressFund={_handleFund} />
                </View>
            </View>

            <View style={[Styles.flexGrowOne, Styles.marginTop70, Styles.paddingHorizontal16]}>
                {
                    (apiLoading) == true ?
                        <ActivityIndicators />
                        :
                        <Fragment>
                            {
                                // (searchQuery.length > 0 && searchResult.length == 0) ?
                                //     <View style={[Styles.fullHeight]}>
                                //         <EmptyScreen
                                //             image={require("../../../Assets/images/empty_screen.png")}
                                //             title={"No result found !"}
                                //             message={"There is nothing to show right now "} />
                                //     </View>
                                //     :
                                    <View>
                                        {
                                            (searchEnabled.current === true && searchQuery.length > 0 && searchResult.length > 0) ? 
                                                null
                                            :
                                                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop8, Styles.paddingBottom81, { marginBottom: 12 }]}>
                                                    {
                                                        <Fragment>
                                                            {/* filter modal */}
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                onPress={() => _closeAmcModal(true)}
                                                                style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorLightViolet, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                                                                <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorBlue, Styles.lineHeight24]}>
                                                                    Filter
                                                                </Text>
                                                                <Icon name={'child-arrow'}
                                                                    color={COLORS.LIVER}
                                                                    size={CONSTANTS.Width24} />
                                                            </TouchableOpacity>

                                                            {/* returns modal */}
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorLightViolet, Styles.paddingHorizontal12, Styles.paddingVertical4]}
                                                                onPress={() => _handleReturnFilterVisible(true)}>
                                                                <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorBlue, Styles.lineHeight24]}>
                                                                    {(sortType === 1 || sortType === 2) ? 'AUM' : 'Returns'}
                                                                </Text>
                                                                <Icon name={'child-arrow'}
                                                                    color={COLORS.LIVER}
                                                                    size={CONSTANTS.Width24} />
                                                            </TouchableOpacity>
                                                        </Fragment>
                                                    }
                                                </View>
                                        }

                                        <View style={[Styles.paddingBottom180]}>
                                            <FlatList data={((searchEnabled.current === true) && (searchQuery.length > 0) && (searchResult.length > 0)) ? searchResult : fundData}
                                                bounces={false}
                                                overScrollMode="never"
                                                showsVerticalScrollIndicator={false}
                                                keyExtractor={(item, i) => `key-${i}`}
                                                style={[Styles.flexGrowOne]}
                                                contentContainerStyle={[searchQuery.length == 0  && Styles.paddingBottom184]}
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
                                                            type={1} />
                                                    )
                                                }}
                                                ListEmptyComponent={() => {
                                                    setTimeout(() => {
                                                        return (
                                                            <View style={[Styles.alignItemsCenter]}>
                                                                <EmptyScreen
                                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                                    title='Nothing in here'
                                                                    message='There is nothing to show right now ' />
                                                            </View>
                                                        )
                                                    }, 5000);
                                                }}
                                                ListFooterComponent={() => {
                                                    return (
                                                        <Fragment>
                                                            {
                                                                (pageLoading == true) &&
                                                                <View style={[Styles.marginTop16, Styles.marginBottom16]}>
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
            </View >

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