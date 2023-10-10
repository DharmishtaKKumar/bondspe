/* File : funds.js
 * Description :  funds screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { Fragment, memo, useEffect, useState } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, FlatList, ScrollView, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";


//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { Header, SearchInput } from "../../Components/FormElement";
import { AMCFilterModal, FundSortModal } from "../../Components/Modal";
import { FundCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { TabHeader } from "../../Components/Header";
import { Service } from "../../../Service";

FUNDCARD = [
    {
        id: 1,
        image: require('../../../Assets/images/birla.png'),
        title: 'Adity Birla Sun Life Digital India Fund Direct Growth',
        aum: '2,755.89 Cr',
    },
    {
        id: 2,
        image: require('../../../Assets/images/birla.png'),
        title: 'Unio Flexi Cap Fund Direct Growth',
        aum: '4,755.89 Cr',

    },
    {
        id: 3,
        image: require('../../../Assets/images/birla.png'),
        title: 'Navi Flexi Cap Fund Direct Growth',
        aum: '1,755.89 Cr'

    },
    {
        id: 4,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        aum: '3,755.89 Cr'

    },
];
const FUND_LIST = [
    {
        id: 1,
        image: require('../../../Assets/images/birla.png'),
        title: 'Adity Birla Sun Life Digital India Fund Direct Growth',
        aum: '2,755.89 Cr',
    },
    {
        id: 2,
        image: require('../../../Assets/images/birla.png'),
        title: 'Unio Flexi Cap Fund Direct Growth',
        aum: '4,755.89 Cr',

    },
];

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
    const [apiLoading, setApiLoading] = useState(false);
    const [amcFilterData, setAmcFilterData] = useState([]);


    // get initial data
    useEffect(() => {
        _getExploreFundList();
        _getAMCfilterData();
    }, []);


    // handling filter visibility
    const _closeAmcModal = (status) => {
        setAmcFilterModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = async (id) => {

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

    // get explore fund
    async function _getExploreFundList() {
        let is_get = false;
        let api = 'scheme/list';
        let auth_token = null;
        let params = {
            "page_num": 1,
            "page_size": 10,
            "scheme_name": ""
        };
        try {
            let response = await Service(is_get, api, params, auth_token);
            console.log('this is explore data ::=>', response.data.funds);
            if (response.status_code == 200) {
                setFundData(response.data.funds)
            } else {

            }
        } catch (error) {
            console.log('api error')
        }
    }

    // get explore data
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

    // handle search 
    async function _handleSearch(data) {
        setSearchQuery(data);
        console.log('search query data ::=>', data.length);
        setApiLoading(true);
        let is_get = false;
        let api = 'amc/search';
        let auth_token = null;
        let params = {
            "search_text": data
        }

        try {
            let response = await Service(is_get, api, params, auth_token);
            if (response.status_code == 200) {
                setSearchResult(response.data.data.amc);
                console.log('responce data ::=>', response.data.data.amc);
            } else {
                setSearchResult('');
            }
            setApiLoading(false);

        } catch (error) {
            console.log('api error')

        }

    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* heading */}
            {/* <Header title={'Explore funds'} /> */}
            <TabHeader type={2}     //? Header tab updated with 'drawer-screen' and 'notification' buttons
                title={'Explore funds'} />

            {/* search input */}
            <View style={[Styles.position, Styles.marginTop40, Styles.paddingHorizontal16, Styles.paddingTop16, (searchResults.length > 0) && Styles.activeZindex]}>
                <View style={[Styles.paddingBottom16]}>
                    <SearchInput value={searchQuery}
                        onChange={_handleSearch}
                        list={searchResults}
                        onPressFund={_handleFund} />
                </View>
            </View>

            <View style={[Styles.flexOne, Styles.marginTop70, Styles.paddingHorizontal16]}>
                {(apiLoading) ?
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size="large" />
                    </View>
                    :
                    <Fragment>
                        {(searchQuery.length > 0 && searchResults.length == 0) ?
                            <View style={[Styles.fullHeight]}>
                                <EmptyScreen
                                    title={"No result found !"}
                                    message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                            </View>
                            :
                            <Fragment>
                                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop8, Styles.paddingBottom4]}>
                                    <Fragment>
                                        {
                                            (!searchResults) &&
                                            <Fragment>
                                                {/* filter modal */}
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _closeAmcModal(true)}
                                                    style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorDarkishGrey, Styles.lineHeight24]}>
                                                        Filter
                                                    </Text>
                                                    <Icon name={'child-arrow'}
                                                        color={COLORS.LIVER}
                                                        size={CONSTANTS.Width24} />
                                                </TouchableOpacity>

                                                {/* returns modal */}
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _handleReturnFilterVisible(true)}
                                                    style={[Styles.borderRadius16, Styles.row, Styles.backgroundColorDarkGrey, Styles.paddingHorizontal12, Styles.paddingVertical4]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.paddingRight8, Styles.fontSize14, Styles.colorDarkishGrey, Styles.lineHeight24]}>
                                                        Returns
                                                    </Text>
                                                    <Icon name={'child-arrow'}
                                                        color={COLORS.LIVER}
                                                        size={CONSTANTS.Width24} />
                                                </TouchableOpacity>
                                            </Fragment>
                                        }

                                    </Fragment>

                                </View>

                                <ScrollView bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    contentContainerStyle={Styles.flexGrowOne}
                                    showsVerticalScrollIndicator={false}>

                                    {/* <FundCard/> */}
                                    <View style={[Styles.paddingVertical16, Styles.flexOne]}>
                                        <FlatList data={(searchQuery.length > 0 && searchResults.length > 0) ? searchResults : fundData}
                                            showsVerticalScrollIndicator={false}
                                            keyExtractor={(item, i) => `key-${i}`}
                                            contentContainerStyle={[Styles.marginBottom86]}
                                            renderItem={({ item, index }) => {
                                                return (
                                                    <View style={[Styles.flexOne]}>
                                                        <FundCard data={item}
                                                            type={1} />
                                                    </View>
                                                )
                                            }} />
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