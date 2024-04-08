
/* File : listing.js
 * Description : listing file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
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

export default function Listing() {

    //navigation variables
    const navigation = useNavigation();

    // useState variable
    const [selectedTabs, setSelectedTabs] = useState(0);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [executedSipData, setExecutedSipData] = useState([]);
    const [cancelledSipData, setCancelledSipData] = useState([]);
    const [activeSipData, setActiveSipData] = useState([]);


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


    // API - Get Active sip_list
    async function _getActiveSipList() {
        let get = false;
        let api = 'sip/active-list';
        let params = {
            page_num: 1,
            page_size: 100
        }
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setActiveSipData([...activeSipData, ...response.data.sips]);
            } else {
                setActiveSipData([]);
                // if (response.status_code != 400) {
                //     Toast.show({ type: 'failure', text1: response.message });
                // }
                // 401
            }
            setPageLoadingStatus(false);
        } catch (err) {
            setPageLoadingStatus(false);
            // console.log('err', err);  
        }
    };

    // API - Get Executed (processed) sip_list
    async function _getExecutedSipList() {
        let get = false;
        let api = 'sip/processed-list';
        let params = {
            page_num: 1,
            page_size: 100,
        }

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setExecutedSipData([...executedSipData, ...response.data.sips]);
            } else {
                setExecutedSipData([]);
                // if (response.status_code != 400) {
                //     Toast.show({ type: 'failure', text1: response.message });
                // }
                // 401
            }
            setPageLoadingStatus(false);
        } catch (err) {
            setPageLoadingStatus(false);
            // console.log('err', err);  
        }
    };


    // API - Get cancel sip list
    async function _getCancelledSipList() {
        let get = false;
        let api = 'sip/cancelled-list';
        let params = {
            page_num: 1,
            page_size: 100,
        }

        try {
            let response = await Service(get, api, params);

            if (response.status_code == 200) {
                setCancelledSipData([...cancelledSipData, ...response.data.sips]);
            } else {
                setCancelledSipData([]);
                // if (response.status_code != 400) {
                //     Toast.show({ type: 'failure', text1: response.message });
                // }
                // 401
            }
            setPageLoadingStatus(false);
        } catch (err) {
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
                                            }} />
                                        :
                                        null
                        }
                    </View>
            }

        </SafeAreaView>
    )
}