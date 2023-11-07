
/* File : listing.js
 * Description : listing file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
import { View, FlatList, ScrollView, ActivityIndicator } from "react-native";
import SafeAreaView from "react-native-safe-area-view";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports 
import { Service } from "../../../Service";
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { CancelledSIPCard, ExecutedSIPCard, InvestedSipCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { Statusbar } from "../../Components/Banner";
import { ToastView } from "../../Components/Toast";

// tab data
const TAB_DATA = [
    {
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

// active data
const ACTIVE_DATA = [
    {
        id: 0,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: '06 Oct 23',
        sipdate: '06 Nov 23',
        amount: '17,000'
    },
    {
        id: 1,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: '16 Oct 23',
        sipdate: '06 Nov 23',
        amount: '27,000'
    },
    {
        id: 2,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: '26 Oct 23',
        sipdate: '16 Nov 23',
        amount: '37,000'
    },
    {
        id: 3,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        created: ' 06 Oct 23',
        sipdate: '26 Nov 23',
        amount: '47,000'
    },
    {
        id: 4,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        created: ' 06 Oct 23',
        sipdate: '26 JAN 23',
        amount: '47,000'
    },
    {
        id: 4,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        created: ' 06 Oct 23',
        sipdate: '26 FEB 23',
        amount: '47,000'
    },
]

// executed data
const EXECUTED_DATA = [
    {
        id: 0,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        amount: '62,230',
        date: '06 Nov 23',
        status: 'Success'
    },
    {
        id: 1,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        amount: '12,230',
        date: '26 Nov 23',
        status: 'Failed'
    },
    {
        id: 2,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        amount: '22,230',
        date: '16 Nov 23',
        status: 'Success'
    },
    {
        id: 3,
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        amount: '32,230',
        date: '16 Nov 23',
        status: 'Failed'
    },
    {
        id: 4,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        amount: '42,230',
        date: '26 Nov 23',
        status: 'Success'
    },

];


// cancelled data
const CANCELLED_DATA = [
    {
        id: 0,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: ' 06 Oct 23',
        sipdate: '15th of every month',
        amount: '17,000',
        cancelledon: '09 Nov 23'
    },
    {
        id: 1,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: ' 16 Oct 23',
        sipdate: '15th of every month',
        amount: '27,000',
        cancelledon: '10 Nov 23'
    },
    {
        id: 2,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'HOUSE GOAL',
        created: ' 26 Oct 23',
        sipdate: '15th of every month',
        amount: '37,000',
        cancelledon: '19 Nov 23'
    },
    {
        id: 3,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: ' 16 Oct 23',
        sipdate: '15th of every month',
        amount: '47,000',
        cancelledon: '29 Nov 23'
    },
]
export default function Listing() {

    //navigation variables
    const navigation = useNavigation();

    // useState variable
    const [selectedTabs, setSelectedTabs] = useState(0);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [apiLoading, setAPILoadingStatus] = useState(false);
    const [executedSipData, setExecutedSipData] = useState([]);
    const [cancelledSipData, setCancelledSipData] = useState([]);
    const [activeSipData, setActiveSipData] = useState([]);
    
    
    useEffect(()=> {
        const subscribe = navigation.addListener('focus', ()=> {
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
                // _getCancelledSipList();
                setPageLoadingStatus(false);
            }

        })
        return subscribe;
    },[navigation]);


    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTabs(id);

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
            // _getCancelledSipList();
        };
    }


    // API - Get Active sip_list
	async function _getActiveSipList() {
        let get= true;
        let api= 'sip/active-list';
        let params = null

        try {
            let response = await Service(get, api, params);
            // console.log("active-list   ||", JSON.stringify(response.data));

            if (response.status_code == 200) {
                setActiveSipData([...activeSipData, ...response.data]);
                setPageLoadingStatus(false);
            } else {
                setActiveSipData([]);
                setPageLoadingStatus(false);

                if (response.status_code != 400) {
                    Toast.show({ type: 'failure', text1: response.message });
                }
				// 401
			}
            setPageLoadingStatus(false);
        } catch (err) {
            setPageLoadingStatus(false);
            console.log('err', err);  
        }
    };

    // API - Get Executed (processed) sip_list
	async function _getExecutedSipList() {
        let get= true;
        let api= 'sip/processed-list';
        let params = null

        try {
            let response = await Service(get, api, params);
            // console.log("sip-listing || processed-list-list => ",JSON.stringify(response) );

            if (response.status_code == 200) {
                setExecutedSipData([...executedSipData, ...response.data]);
                setPageLoadingStatus(false);
            } else {
                setExecutedSipData([]);
                setPageLoadingStatus(false);

                if (response.status_code != 400) {
                    Toast.show({ type: 'failure', text1: response.message });
                }
				// 401
			}
            setPageLoadingStatus(false);
        } catch (err) {
            setPageLoadingStatus(false);
            console.log('err', err);  
        }
    };

     // API - Get Cancelled sip_list
	// async function _getCancelledSipList() {
    //     let get= true;
    //     let api= 'sip/active-list';
    //     let params = null

    //     try {
    //         let response = await Service(get, api, params);
    //         console.log("sip-listing ||active-list => ",JSON.stringify(response) );

    //         if (response.status_code == 200) {
    //             // setPausedSipData([...pausedSipData, ...response.data]);
    //             setPageLoadingStatus(false);
    //         } else {
    //             setPageLoadingStatus(false);
    //              if (response.status_code != 400) {
                        // Toast.show({ type: 'failure', text1: response.message });
                    // }
	// 			// 401
	// 		}
    //         setPageLoadingStatus(false);
    //     } catch (err) {
    //         setPageLoadingStatus(false);
    //         console.log('err', err);  
    //     }
    // };

    // API - Cancel sip
	async function _cancelSip(id) {
        setPageLoadingStatus(true);
        let get= false;
        let api= 'sip/cancel';
        let params = {
            sip_id: id
        }

        try {
            let response = await Service(get, api, params);
            // console.log("respo cancell !!!!   ||", {params}, JSON.stringify(response));

            if (response.status_code == 200) {
                activeSipData.length = 0;
                setActiveSipData([]);
                _getActiveSipList();
                Toast.show({ type: 'success', text1: 'SIP cancelled successfully' });
            } else {
                setPageLoadingStatus(false);
                Toast.show({ type: 'failure', text1: response.message });
				// 401
			}
        } catch (err) {
            setPageLoadingStatus(false);
            console.log('err', err);  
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
                        (selectedTabs == 0 )?
                            <FlatList data={activeSipData}    // ACTIVE_DATA
                                bounces={false}
                                showsHorizontalScrollIndicator={false}
                                showsVerticalScrollIndicator={false}
                                style={[Styles.flexOne, Styles.paddingTop16]}
                                contentContainerStyle={[ Styles.flexGrowOne, Styles.paddingBottom32]}
                                overScrollMode="never"
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item }) => {
                                    return (
                                        <InvestedSipCard data={item} 
                                            onCancelSip={_cancelSip}/>
                                    )
                                }}
                                ListEmptyComponent={() => {
                                    return (
                                        <View style={[Styles.flexOne]}>
                                            <EmptyScreen
                                                image={require("../../../Assets/images/empty_screen.png")}
                                                title={"No result found !"}
                                                message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                                        </View>
                                    )
                                }} />
                            :
                            (selectedTabs == 1) ?
                                <FlatList data={executedSipData}
                                    bounces={false}
                                    showsHorizontalScrollIndicator={false}
                                    showsVerticalScrollIndicator={false}
                                    style={[Styles.flexOne, Styles.paddingTop16]}
                                    contentContainerStyle={[ Styles.flexGrowOne, Styles.paddingBottom32]}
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
                                                    message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                                            </View>
                                        )
                                    }}/>
                                :
                                (selectedTabs == 2) ?
                                    <FlatList data={cancelledSipData}
                                        bounces={false}
                                        showsHorizontalScrollIndicator={false}
                                        showsVerticalScrollIndicator={false}
                                        style={[Styles.flexOne, Styles.paddingTop16]}
                                        contentContainerStyle={[ Styles.flexGrowOne, Styles.paddingBottom32]}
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
                                                        message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                                                </View>
                                            )
                                        }}/>
                                    :
                                    null
                    }
                    </View>
            }

            {/* toast view */}
            <ToastView />
        </SafeAreaView>
    )
}