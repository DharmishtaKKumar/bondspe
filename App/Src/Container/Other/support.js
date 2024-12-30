/* File : support.js
 * Description : support file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native
 * Version : v1.1
*/

import React, { Fragment, useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

//manual imports 
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { TicketCard } from "../../Components/Cards";
import { Statusbar } from "../../Components/Banner";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { EmptyScreen } from "../../Components/EmptyScreen";

SUPPORT_TAB = [
    {
        id: 0,
        label: 'Create a ticket'
    },
    {
        id: 1,
        label: 'My tickets'
    },
];

export default function Support(props) {

    //useRef variable
    const initialRenderRef = useRef(true);

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [pageLoading, setPageLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(0);
    const [queryList, setQueryList] = useState([]);
    const [listTicket, setListTicket] = useState([]);
    const [pageNum, setPageNum] = useState(1);
    const [endReached, setEndReached] = useState(false);
    const [footerLoader, setFooterLoader] = useState(false);

    useEffect(() => {
        _getQueryTypes();
    }, []);

    useEffect(() => {
        if (footerLoader == false && selectedTab == 1) {
            _listTicket();
        }
    }, []);

    useEffect(() => {
        if (pageNum == 0) {
            setPageNum(1);
        } else if (initialRenderRef.current == false) {
            setFooterLoader(true);
            _listTicket();
        }
    }, [pageNum]);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setPageLoading(true);
        if (id == 0) {
            _getQueryTypes();
        }
        if (id == 1) {
            _listTicket();
            listTicket.length = 0;
            setListTicket([]);
        }
        setPageNum(1);
        setEndReached(false);
        setSelectedTab(id);
    }

    //handling the tickets and navigate accordingly
    const _handleTicket = (name, id) => {
        navigation.navigate('createTicket', {
            data: {
                title: name,
                id: id
            }
        });
    }

    // handling the pagination
    const _handlePagination = () => {
        if (pageNum == 0) {
            setPageNum(1);
        } else {
            if (pageLoading == false && endReached == false) {
                setPageNum(pageNum + 1);
            }
        }
    }

    //API- get the types of query
    async function _getQueryTypes() {
        let get = true;
        let api = 'support/query-types';
        let params = null;

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setQueryList(response.data);
                setPageLoading(false);
            } else {
                setQueryList([]);
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            console.log('catch');
        }
    };

    // API- list of tickets
    async function _listTicket() {
        let get = false;
        let api = 'support/list-tickets';
        let params = {
            page_num: pageNum
        };

        try {
            let response = await Service(get, api, params);

            if (response.status_code == 200) {
                let ticket_list = response.data;
                let full_list = listTicket.concat(...ticket_list);
                setListTicket(full_list);
                setEndReached(false);
                setFooterLoader(false);
                setPageLoading(false);
            } else if (response.status_code == 400) {
                setEndReached(true);
                setFooterLoader(false);
            }
            setPageLoading(false);
            initialRenderRef.current = false;
        } catch (error) {
            console.log('catch');
            setFooterLoader(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}>

            {/* status bar */}
            <Statusbar />

            {/* navigation bar */}
            <View style={[]}>
                <CustomHeader type={1}
                    label={"Support"} />
            </View>

            <View style={[ Styles.height72]}>
                <CustomTab data={SUPPORT_TAB}
                    selectedTab={selectedTab}
                    spaceAround={true}
                    onPress={_handleSelectTab} />
            </View>

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[Styles.flexGrowOne]}>
                    
                {
                    (pageLoading) ?
                        <View style={[Styles.flexGrowOne]}>
                            <ActivityIndicators />
                        </View>
                        :
                        <View style={[Styles.marginTopMinus4]}>
                            {
                                (selectedTab == 0) ?
                                    <View>
                                        {
                                            queryList.map((item, index) => {
                                                return (
                                                    <View key={index}>

                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            onPress={() => _handleTicket(item.name, item.id)}
                                                            style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                                            <View style={[Styles.row, Styles.spaceBetween]}>
                                                                <View style={[Styles.column]}>
                                                                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                        {item.name}
                                                                    </Text>
                                                                    <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorLightBlack]}>
                                                                        {item.description}
                                                                    </Text>
                                                                </View>

                                                                <Icon name={'child-arrow'}
                                                                    color={COLORS.BLACK}
                                                                    size={CONSTANTS.Width24}
                                                                    style={[Styles.transForm270]} />

                                                            </View>
                                                            <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />
                                                        </TouchableOpacity>
                                                    </View>
                                                )
                                            })
                                        }
                                    </View>
                                    :
                                    <View>
                                        <FlatList data={listTicket}
                                            bounces={false}
                                            showsHorizontalScrollIndicator={false}
                                            showsVerticalScrollIndicator={false}
                                            overScrollMode="never"
                                            keyExtractor={(item, i) => `key-${i}`}
                                            onEndReachedThreshold={0.01}
                                            onEndReached={() => {
                                                _handlePagination();
                                            }}
                                            renderItem={({ item }) => {
                                                return (
                                                    <View style={[Styles.flexOne]}>
                                                        <TicketCard data={item} />
                                                    </View>
                                                )
                                            }}
                                            ListFooterComponent={() => {
                                                return (
                                                    <Fragment>
                                                        {
                                                            (footerLoader == true) &&
                                                            <View style={[Styles.flexOne, Styles.center, Styles.marginBottom16]}>
                                                                <ActivityIndicators />
                                                            </View>
                                                        }
                                                    </Fragment>
                                                )
                                            }}
                                            ListEmptyComponent={() => {
                                                return (
                                                    <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                        <EmptyScreen
                                                            image={require("../../../Assets/images/empty_screen.png")}
                                                            title={"No result found"}
                                                            message={"You don't have any tickets"} />
                                                    </View>
                                                )
                                            }} />
                                    </View>
                            }
                        </View>
                }

            </ScrollView>
        </SafeAreaView>
    )
}