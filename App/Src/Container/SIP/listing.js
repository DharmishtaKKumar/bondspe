
/* File : listing.js
 * Description : listing file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,
 * Version : v1.1
*/

import React, { useState, useEffect, Fragment, useRef } from "react";
import { View, FlatList, ActivityIndicator, SafeAreaView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports 
import { Service } from "../../../Service";
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { CancelledSIPCard, ExecutedSIPCard, InvestedSipCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { Statusbar } from "../../Components/Banner";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { cancel } from "redux-saga/effects";

// tab data
const TAB_DATA = [{
    id: 0,
    label: 'Active'
},
{
    id: 1,
    label: 'Executed'
},
{
    id: 2,
    label: 'Cancelled'
},
];

const PAGE_NUM = 10;

export default function Listing() {

    //navigation variables
    const navigation = useNavigation();

    const initialRenderRef = useRef(true);

    // useState variable
    const [selectedTabs, setSelectedTabs] = useState(0);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [executedSipData, setExecutedSipData] = useState([]);
    const [cancelledSipData, setCancelledSipData] = useState([]);
    const [activeSipData, setActiveSipData] = useState([]);
    const [activePageNum, setActivePageNum] = useState(1);
    const [footerLoaderActive, setFooterLoaderActiveStatus] = useState(false);
    const [endReachedActive, setEndReachedActive] = useState(false);
    const [executedPageNum, setExecutedPageNum] = useState(1);
    const [footerLoaderExecuted, setFooterLoaderExecutedStatus] = useState(false);
    const [endReachedExecuted, setEndReachedExecuted] = useState(false);
    const [cancelledPageNum, setCancelledPageNum] = useState(1);
    const [footerLoaderCancel, setFooterLoaderCancelStatus] = useState(false);
    const [endReachedCancel, setEndReachedCancel] = useState(false);



    useEffect(() => {
        if (!pageLoading && executedPageNum > 0) {
            setPageLoadingStatus(true);
            _getExecutedSipList();
        }
        if (!pageLoading && cancelledPageNum > 0) {
            setPageLoadingStatus(true);
            _getCancelledSipList();
        }
    }, []);


    // initial set data
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            if (selectedTabs === 0) {
                activeSipData.length = 0;
                setActiveSipData([]);
                _getActiveSipList();
            } else if (selectedTabs === 1) {
                executedSipData.length = 0;
                setExecutedSipData([]);
                _getExecutedSipList();
            } else {
                cancelledSipData.length = 0;
                setCancelledSipData([]);
                _getCancelledSipList();
                setPageLoadingStatus(false);
            }
        })
        return subscribe;
    }, [navigation]);

    useEffect(() => {
        if (activePageNum == 0) {
            setActivePageNum(1);
        } else if (initialRenderRef.current == false) {
            setFooterLoaderActiveStatus(true);
            _getActiveSipList();
        }
    }, [activePageNum]);

    useEffect(() => {
        if (executedPageNum == 0) {
            setExecutedPageNum(1);
        } else if (initialRenderRef.current == false) {
            setFooterLoaderExecutedStatus(true);
            _getExecutedSipList();
        }
    }, [executedPageNum]);

    useEffect(() => {
        if (cancelledPageNum == 0) {
            setCancelledPageNum(1);
        } else if (initialRenderRef.current == false) {
            setFooterLoaderCancelStatus(true);
            _getCancelledSipList();
        }
    }, [cancelledPageNum]);



    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTabs(id);
        setPageLoadingStatus(true);
        if (id === 0) {   // active list
            activeSipData.length = 0;
            setActiveSipData([]);
            _getActiveSipList();
        } else if (id === 1) {    // executed list
            executedSipData.length = 0;
            setExecutedSipData([]);
            _getExecutedSipList();
        } else {    // cancelled list
            cancelledSipData.length = 0;
            setCancelledSipData([]);
            _getCancelledSipList();
        };
    }


    const _handlePagination = () => {
        if (selectedTabs == 0) {
            if (activePageNum == 0) {
                setActivePageNum(1);
            } else {
                if (pageLoading == false && endReachedActive == false) {
                    console.log('canceled page ===>', activePageNum);
                    setActivePageNum(activePageNum + 1);
                }
            }
        } else if (selectedTabs == 1) {
            if (executedPageNum == 0) {
                setExecutedPageNum(1);
            } else {
                if (pageLoading == false && endReachedExecuted == false) {
                    console.log('canceled page ===>', executedPageNum);
                    setExecutedPageNum(executedPageNum + 1);
                }
            }
        } else if (selectedTabs == 2) {
            if (cancelledPageNum == 0) {
                setCancelledPageNum(1);
            } else {
                if (pageLoading == false && endReachedCancel == false) {
                    console.log('canceled page ===>', cancelledPageNum);
                    setCancelledPageNum(cancelledPageNum + 1);
                }
            }
        }
    }


    // API - Get Active sip_list
    async function _getActiveSipList() {
        let get = false;
        let api = 'sip/active-list';
        let params = {
            page_num: activePageNum,
            page_size: PAGE_NUM
        }
        try {
            let response = await Service(get, api, params);
            console.log('response========>', response, params);
            let active_data = response.data.sips;
            let merged_active_data = activeSipData.concat(...active_data);
            if (response.status_code == 200) {
                console.log('successs');
                console.log('2');
                setActiveSipData(merged_active_data);
                setEndReachedActive(false);
                setFooterLoaderActiveStatus(false);
                setPageLoadingStatus(false);

            } else if (response.status_code == 400) {
                console.log('failure');
                if (activePageNum == 1) {
                    console.log('bcncdcjkd e');
                } else {
                    console.log('nxcmxcnxbcs');
                }
                console.log('3');
                setExecutedSipData(merged_active_data);
                setEndReachedActive(true);
                setFooterLoaderActiveStatus(false);
                setPageLoadingStatus(false);
            }

            initialRenderRef.current = false;
            setPageLoadingStatus(false);
        } catch (err) {
            setFooterLoaderActiveStatus(false);
            setPageLoadingStatus(false);
            console.log('err', err);
        }
    };

    // API - Get Executed (processed) sip_list
    async function _getExecutedSipList() {
        let get = false;
        let api = 'sip/processed-list';
        let params = {
            page_num: executedPageNum,
            page_size: PAGE_NUM,
        }

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                let executed_data = response.data.sips;
                let merged_executed_data = executedSipData.concat(...executed_data);
                setExecutedSipData(merged_executed_data);
                setEndReachedExecuted(false);
                setFooterLoaderExecutedStatus(false);
                setPageLoadingStatus(false);

            } else if (response.status_code == 400) {
                console.log('error');
                // setExecutedSipData([]);
                setEndReachedExecuted(true);
                setFooterLoaderExecutedStatus(false);
                setPageLoadingStatus(false);
            }

            initialRenderRef.current = false;
            setPageLoadingStatus(false);
        } catch (err) {
            setFooterLoaderExecutedStatus(false);
            setPageLoadingStatus(false);
            console.log('err', err);
        }
    };


    // API - Get cancel sip list
    async function _getCancelledSipList() {
        let get = false;
        let api = 'sip/cancelled-list';
        let params = {
            page_num: cancelledPageNum, // cancelledPageNum
            page_size: PAGE_NUM
        }
        console.log('params...', params);
        try {
            let response = await Service(get, api, params);
            console.log('response===>', response);
            if (response.status_code == 200) {
                if (response.data.sips.length == 0) {
                    // setCancelledSipData([]);
                    setEndReachedCancel(true);
                    setFooterLoaderCancelStatus(false);
                    setPageLoadingStatus(false);
                } else {
                    let cancelled_date = response.data.sips;
                    let merged_cancelled_data = cancelledSipData.concat(...cancelled_date);
                    setCancelledSipData(merged_cancelled_data);
                    setEndReachedCancel(false);
                    setFooterLoaderCancelStatus(false);
                    setPageLoadingStatus(false);

                }

            } else if (response.status_code == 400) {
                console.log('error');
                setCancelledSipData([]);
                setEndReachedCancel(true);
                setFooterLoaderCancelStatus(false);
                setPageLoadingStatus(false);
            }

            initialRenderRef.current = false;
            setPageLoadingStatus(false);
        } catch (err) {
            setFooterLoaderCancelStatus(false);
            setPageLoadingStatus(false);
            console.log('err', err);
        }

    }



    // API - Cancel sip
    async function _cancelSip(id) {
        setPageLoadingStatus(true);
        let get = false;
        let api = 'sip/cancel';
        let params = {
            sip_id: id
        }
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                activeSipData.length = 0;
                setSelectedTabs(2);
                setCancelledSipData([]);
                _getCancelledSipList();
                Toast.show({ type: 'success', text1: 'SIP cancelled successfully' });
            } else {
                setPageLoadingStatus(false);
                Toast.show({ type: 'failure', text1: response.message });
                // 401
            }
        } catch (err) {
            setPageLoadingStatus(false);
            // console.log('err', err);  
        }
    };

    return (
        <SafeAreaView forceInset={CONSTANTS.forceInset}
            style={[Styles.container]}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader
                type={1}
                label={"Manage SIP"} />

            {/* custom tab */}
            <View>
                <CustomTab data={TAB_DATA}
                    selectedTab={selectedTabs}
                    onPress={_handleSelectTab} />
            </View>
            {
                (pageLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                    :
                    <View style={[Styles.flexGrowOne, Styles.paddingTop16]}>
                        {
                            (selectedTabs == 0) ?
                                // active sip list
                                <FlatList data={activeSipData}    // ACTIVE_DATA
                                    bounces={false}
                                    showsHorizontalScrollIndicator={false}
                                    showsVerticalScrollIndicator={false}
                                    style={[Styles.flexOne, Styles.paddingTop16]}
                                    contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                    overScrollMode="never"
                                    keyExtractor={(item, i) => `key-${i}`}
                                    onEndReachedThreshold={0.01}
                                    onEndReached={() => {
                                        _handlePagination();
                                    }}
                                    renderItem={({ item }) => {
                                        return (
                                            <InvestedSipCard data={item}
                                                onCancelSip={_cancelSip} />
                                        )
                                    }}
                                    ListEmptyComponent={() => {
                                        return (
                                            <View style={[Styles.flexOne]}>
                                                <EmptyScreen
                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                    title={"No result found !"}
                                                    message={"You haven't placed any active SIP"} />
                                            </View>
                                        )
                                    }}
                                    ListFooterComponent={() => {
                                        return (
                                            <Fragment>
                                                {
                                                    (footerLoaderActive == true) &&
                                                    <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                        <ActivityIndicators />
                                                    </View>
                                                }
                                            </Fragment>
                                        )
                                    }} />
                                :
                                (selectedTabs == 1) ?
                                    // executed sip list
                                    <FlatList data={executedSipData}
                                        bounces={false}
                                        showsHorizontalScrollIndicator={false}
                                        showsVerticalScrollIndicator={false}
                                        style={[Styles.flexOne, Styles.paddingTop16]}
                                        contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                        overScrollMode="never"
                                        keyExtractor={(item, i) => `key-${i}`}
                                        onEndReachedThreshold={0.01}
                                        onEndReached={() => {
                                            _handlePagination();
                                        }}
                                        renderItem={({ item }) => {
                                            return (
                                                <ExecutedSIPCard data={item} />
                                            )
                                        }}
                                        ListEmptyComponent={() => {
                                            return (
                                                <View style={[Styles.flexOne]}>
                                                    <EmptyScreen
                                                        image={require("../../../Assets/images/empty_screen.png")}
                                                        title={"No result found !"}
                                                        message={"You don't have any executed SIP"} />
                                                </View>
                                            )
                                        }}
                                        ListFooterComponent={() => {
                                            return (
                                                <Fragment>
                                                    {
                                                        (footerLoaderExecuted == true) &&
                                                        <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                            <ActivityIndicators />
                                                        </View>
                                                    }
                                                </Fragment>
                                            )
                                        }} />
                                    :
                                    (selectedTabs == 2) ?
                                        //cancelled sip list
                                        <FlatList data={cancelledSipData}
                                            bounces={false}
                                            showsHorizontalScrollIndicator={false}
                                            showsVerticalScrollIndicator={false}
                                            style={[Styles.flexOne, Styles.paddingTop16]}
                                            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                            overScrollMode="never"
                                            keyExtractor={(item, i) => `key-${i}`}
                                            onEndReachedThreshold={0.01}
                                            onEndReached={() => {
                                                _handlePagination();
                                            }}
                                            renderItem={({ item }) => {
                                                return (
                                                    <CancelledSIPCard data={item} />
                                                )
                                            }}
                                            ListEmptyComponent={() => {
                                                return (
                                                    <View style={[Styles.flexOne]}>
                                                        <EmptyScreen
                                                            image={require("../../../Assets/images/empty_screen.png")}
                                                            title={"No result found !"}
                                                            message={"You haven't cancelled any SIP"} />
                                                    </View>
                                                )
                                            }}
                                            ListFooterComponent={() => {
                                                return (
                                                    <Fragment>
                                                        {
                                                            (footerLoaderCancel == true) &&
                                                            <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                                <ActivityIndicators />
                                                            </View>
                                                        }
                                                    </Fragment>
                                                )
                                            }} />
                                        :
                                        null
                        }
                    </View>
            }

        </SafeAreaView>
    )
}