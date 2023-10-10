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
    const [searchQuery, setSearchQuery] = useState(null);
    const [amcFilterModalVisible, setAmcFilterModalVisible] = useState(false);
    const [returnsFilterModalVisible, setReturnsFilterModalVisible] = useState(false);
    const [searchResults, setSearchResult] = useState([]);


    // temp search input working
    useEffect(() => {
        if (searchQuery?.length > 0) {
            setSearchResult(FUND_LIST);

        } else {
            setSearchResult('');
        }

    }, [searchQuery]);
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


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* heading */}
            {/* <Header title={'Explore funds'} /> */}
            <TabHeader type={2}     //? Header tab updated with 'drawer-screen' and 'notification' buttons
                title={'Explore funds'} />

            {/* search input */}
            <View style={[Styles.position, Styles.marginTop40, Styles.paddingHorizontal16,Styles.paddingTop16, (searchResults.length > 0 )&& Styles.activeZindex]}>
                <View style={[Styles.paddingBottom16]}>
                    <SearchInput value={searchQuery}
                        onChange={(val) => setSearchQuery(val)}
                        list={searchResults}
                        onPressFund={_handleFund} />
                </View>
            </View>

            <View style={[Styles.marginTop70, Styles.paddingHorizontal16]}>
                {(searchResults.length < 0) ?
                    <View style={[Styles.fullHeight]}>
                        <EmptyScreen
                            title={"No result found !"}
                            message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                    </View>
                    :
                    <Fragment>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop8, Styles.paddingBottom4]}>

                            {(searchResults.length > 0) ?
                                null
                                :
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
                        </View>

                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={Styles.flexGrowOne}
                            showsVerticalScrollIndicator={false}>

                            {/* <FundCard/> */}
                            <View style={[Styles.paddingVertical16,Styles.flexOne, Styles.marginBottom32]}>
                                <FlatList data={(searchResults) ? searchResults : FUNDCARD}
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
            </View>



            {/* AMC filter */}
            {
                (amcFilterModalVisible == true) &&
                    <AMCFilterModal show={amcFilterModalVisible}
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