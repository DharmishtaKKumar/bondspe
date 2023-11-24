
/* File : support.js
 * Description : support file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { Fragment, useState, useEffect, useRef } from "react";
import { View, Text, SafeAreaView, ScrollView, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

//manual imports 
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { TicketCard } from "../../Components/Cards";
import { Statusbar } from "../../Components/Banner";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";


SUPPORTTAB = [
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

    const initialRenderRef = useRef(true);


    //navigation 
    const navigation = useNavigation();
    const [pageLoading, setPageLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(0);
    const [queryList, setQueryList] = useState([]);
    const [listTicket, setListTicket] = useState([]);
    const [pageNum, setPageNum] = useState(1);
    const [endReached, setEndReached] = useState(false);
    const [footerLoader, setFooterLoader] = useState(false);

    useEffect(() => {
        setPageLoading(true);
        _getQueryTypes();
    }, []);

    useEffect(() => {
        if (!pageLoading && (pageNum > 0)) {
            setPageLoading(true);
            _listTicket();
        }
        console.log('pagenum>>>', pageNum);
    }, [selectedTab]);

    useEffect(() => {
        if (footerLoader == false) {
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

        console.log('footer', footerLoader);
    }, [pageNum]);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        if (id == 1) {
            listTicket.length = 0;
            setListTicket([]);
        }
        setPageNum(0);
        setEndReached(false);
        setSelectedTab(id);

    }


    const _handleTicket = (name, id) => {
        navigation.navigate('createTicket', {
            data: {
                title: name,
                id: id
            }
        });
    }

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
            console.log('respose,,,,', response)
            if (response.status_code == 200) {
                setQueryList(response.data);
            } else {
                setQueryList([]);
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
            console.log('list ticket response', response);
            if (response.status_code == 200) {
                setListTicket(response.data);
                setEndReached(false);
                setFooterLoader(false);
                setPageLoading(false);
            } else if (response.status_code == 400) {
                if (pageNum == 1) {
                    setListTicket([]);
                }
                setEndReached(true);
                setFooterLoader(false);
            }
            initialRenderRef.current = false;
        } catch (error) {
            console.log('catch');
            setFooterLoader(false);
            setPageLoading(false);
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

            <View>
                <CustomTab data={SUPPORTTAB}
                    selectedTab={selectedTab}
                    spaceAround={true}
                    onPress={_handleSelectTab} />
            </View>
            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}>
                {
                    (pageLoading) ?
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicators />
                        </View>
                        :
                        <View style={[Styles.paddingTop16]}>
                            {
                                selectedTab == 0 ?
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
                                                            < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />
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
                                                            <View style={[Styles.flexOne, Styles.center]}>
                                                                <ActivityIndicators />
                                                            </View>
                                                        }
                                                    </Fragment>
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