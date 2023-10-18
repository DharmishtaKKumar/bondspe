/* File : funds.js
 * Description :  funds screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { Fragment, memo, useEffect, useState } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, FlatList, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { Header, SearchInput } from "../../Components/FormElement";
import { AMCFilterModal, FundSortModal } from "../../Components/Modal";
import { FundCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { TabHeader } from "../../Components/Header";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";


export default memo(Funds);
function Funds() {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [fundData, setFundData] = useState([]);
    const [searchQuery, setSearchQuery] = useState([]);
    const [amcFilterModalVisible, setAmcFilterModalVisible] = useState(false);
    const [returnsFilterModalVisible, setReturnsFilterModalVisible] = useState(false);
    const [searchResults, setSearchResult] = useState([]);
    const [apiLoading, setApiLoading] = useState(true);
    const [pageNum, setPageNum] = useState(1);
    const [amcFilterData, setAmcFilterData] = useState([]);
    const [pageLoading, setPageLoading] = useState(false);
    const [endReached, setEndReached] = useState(false);
    


    // console.log('amcFilterData...', amcFilterData)
    // get initial data
    useEffect(()=> {
        _getAMCfilterData();
        _getExploreFundList();
    }, []);

    useEffect(() => {
        if (pageNum != 1) {
            _getExploreFundList();
        }
        
    }, [setPageNum]);


    // handling filter visibility
    const _closeAmcModal = (status) => {
        setAmcFilterModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = async (filterSelection) => {
        setPageLoading(true);
        setFundData([]);
        setAmcFilterData(filterSelection);
        setAmcFilterModalVisible(false);
        setEndReached(false);
        setPageNum(0);
        // setCategorySelections(catSelections);
        // setFundHouseSelections(fundSelections);
      
    }

    const _handleFundChangeFilter = async (id) => {

    }

    //handling return filter modal
    const _handleReturnFilterVisible = (status) => {
        setReturnsFilterModalVisible(status);
    }

    // handling fund navigation
    const _handleFund = () => {
        navigation.navigate('fundDetail')
    }

    // handling the pagination
    const _handlepagination = () => {
            
        if (pageLoading == false && endReached == false) {
            console.log('Pagination :: ',pageNum)
            setPageNum(pageNum + 1);
            setPageLoading(true);
        }
    }

    // API : get explore data
    async function _getAMCfilterData() {
        let is_get = true;
        let api = 'scheme/filter-data';
        let auth_token = null;
        let params = null;
        try {
            
            let response = await Service(is_get, api, params, auth_token);
            // console.log('this is explore data ::=>', response.data.amc);
            if (response.status_code == 200) {
                setAmcFilterData(response.data.amc)
            } else {
                setAmcFilterData('');
            }
        } catch (error) {
            console.log('api error')
        }
    }

    // API : Fund list
    async function _getExploreFundList() {
        console.log('pageNum ::',pageNum)
        let fund_data = fundData;
        let is_get = false;
        let api = 'scheme/list';
        let auth_token = null;
        let params = {
            page_num: pageNum,
            page_size: 10,
            scheme_name: ""
        };

        try {
            let response = await Service(is_get, api, params, auth_token);
            console.log('explore fund list data', response.status_code, pageNum);
            if (response.status_code == 200) {
                setFundData(fund_data.concat(response.data.funds));
                
                // setFundData(...fundData, response.data.funds);
                setPageLoading(false);
                setApiLoading(false);
                console.log(fund_data.concat(response.data.funds).length);
            } else {

            }
            
        } catch (error) {
            console.log('api error')
        }
    }

    // API : Scheme search
    async function _handleSearch(data) {
        setSearchQuery(data);
        // console.log('search query data ::=>', data.length);
        setApiLoading(true);
        let is_get = false;
        let api = 'amc/search';
        let auth_token = null;
        let params = {
            "search_text": data
        }

        let search_params = {
            page_num: 1,
            page_size: 10,
            scheme_name: searchQuery,
        }

        try {
            if (is_search == false) {
                setPageLoading(true);
            }
            // apiLoading(true)
            let response = await Service(is_get, api, auth_token, is_search == true ? search_params : params);
            if (response.status_code == 200) {
                setSearchResult(response.data.data.amc);
                // console.log('response data ::=>', response.data.data.amc);
            } else {
                setSearchResult('');
            }
            setApiLoading(false);

        } catch (error) {
            setApiLoading(false)
            console.log('api error')
        }

    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* heading */}
            <TabHeader type={2}
                title={'Explore funds'} />

            {/* search input */}
            <View style={[Styles.position, Styles.marginTop40, Styles.paddingHorizontal16, Styles.paddingTop16, (searchResults.length > 0) && Styles.activeZindex]}>
                <View style={[Styles.paddingBottom16]}>
                    <SearchInput value={searchQuery}
                        onChange={(val) => setSearchQuery(val)}
                        list={searchResults}
                        onPressFund={_handleFund} />
                </View>
            </View>

            <View style={[Styles.flexOne, Styles.marginTop70, Styles.paddingHorizontal16]}>

                {
                    (apiLoading) == true ? 
                        <ActivityIndicators />
                    :
                        <Fragment>
                            {
                                (searchQuery.length > 0 && searchResults.length == 0) ?
                                    <View style={[Styles.fullHeight]}>
                                        <EmptyScreen
                                            title={"No result found !"}
                                            message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                                    </View>
                                :
                                    <Fragment>
                                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop8, Styles.paddingBottom4]}>
                                            <Fragment>
                                                {/* {
                                            (!searchResults) && */}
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
                                                        onPress={() => _handleReturnFilterVisible(true)}
                                                        style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorLightViolet, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                                                        <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorBlue, Styles.lineHeight24]}>
                                                            Returns
                                                        </Text>
                                                        <Icon name={'child-arrow'}
                                                            color={COLORS.LIVER}
                                                            size={CONSTANTS.Width24} />
                                                    </TouchableOpacity>
                                                </Fragment>
                                                {/* } */}

                                            </Fragment>

                                        </View>

                                        <ScrollView bounces={false}
                                            overScrollMode={'never'}
                                            keyboardShouldPersistTaps={'always'}
                                            contentContainerStyle={Styles.flexGrowOne}
                                            showsVerticalScrollIndicator={false}>

                                            <View style={[Styles.paddingVertical16, Styles.flexOne]}>
                                                <FlatList data={(searchQuery.length > 0 && searchResults.length > 0) ? searchResults : fundData}
                                                    bounces={false}
                                                    overScrollMode="never"
                                                    showsVerticalScrollIndicator={false}
                                                    keyExtractor={(item, i) => `key-${i}`}
                                                    contentContainerStyle={[Styles.marginBottom86]}
                                                    scrollEnabled={searchQuery != null ? false : true}
                                                    onEndReachedThreshold={0.9}
                                                    onEndReached={()=>{
                                                        console.log('1111');
                                                        _handlepagination();
                                                    }}
                                                    
                                                    ListEmptyComponent={() => {
                                                        return (
                                                            <View style={[Styles.alignItemsCenter]}>
                                                                <EmptyScreen
                                                                    text='Nothing in here'
                                                                    description='There is nothing to show right now ' />
                                                            </View>
                                                        )
                                                    }}
                                                    renderItem={({ item, index }) => {
                                                        // console.log('item :: ',item)
                                                        return (
                                                            <FundCard data={item}
                                                                type={1} />
                                                        )
                                                    }}
                                                    ListFooterComponent={() => {
                                                        return (
                                                            <View style={[Styles.marginBottom10]}>
                                                                {
                                                                    pageLoading == true
                                                                        ? (
                                                                            <ActivityIndicators />
                                                                        ) : null
                                                                }
                                                            </View>
                                                        )
                                                    }} />

                                                {/* //  data={(searchQuery.length > 0 && searchResults.length > 0) ? searchResults : fundData}
                                                //     showsVerticalScrollIndicator={false}
                                                //     keyExtractor={(item, i) => `key-${i}`}
                                                //     contentContainerStyle={[Styles.marginBottom86]}
                                                //     renderItem={({ item, index }) => {
                                                //         return (
                                                //             <View style={[Styles.flexOne]}>
                                                //                 <FundCard data={item}
                                                //                     type={1} />
                                                //             </View>
                                                //         )
                                                //     }} /> */}

                                            </View>
                                        </ScrollView>
                                    </Fragment>
                            }
                        </Fragment>
                }
            </View >



            {/* AMC filter */}
            {
                (amcFilterModalVisible == true) &&
                <AMCFilterModal show={amcFilterModalVisible}
                    data={amcFilterData}
                    onClose={() => _closeAmcModal(false)}
                    onChangeFilter={_handleChangeFilter} />
            }

            {/* returns filter */}
            {
                (returnsFilterModalVisible == true) &&
                <FundSortModal show={returnsFilterModalVisible}
                    onChangeFilter={_handleFundChangeFilter}
                    onClose={() => _handleReturnFilterVisible(false)} />
            }
        </SafeAreaView >

    )
}