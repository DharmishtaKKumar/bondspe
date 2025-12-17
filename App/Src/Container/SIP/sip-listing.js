/* File : listing.js
 * Description : listing file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect, Fragment, useRef } from "react";
import { View, FlatList, ActivityIndicator, TouchableOpacity, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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
import { SipFilterModal } from "../../Components/Modal";
import { Store } from "../../../Store";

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

const TYPES = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 'fund',
        name: 'Fund'
    },
    {
        id: 'basket',
        name: 'Basket'
    },
    {
        id: 'internal',
        name: 'Internal'
    },
    {
        id: 'external',
        name: 'External'
    },
];

const PAGE_NUM = 10;

const FAMILY_LIST = [
    {
        id: -1,
        name: 'My portfolio'
    },
];

export default function SIPListing() {

    //navigation variables
    const navigation = useNavigation();

    //useRef variable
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

    const [cardStyle, setCardStyle] = useState(1); // 1 for small and 2 for big;
    const [showFilter, setShowFilter] = useState(false);
    const [totalAmount, setTotalAmount] = useState('');

    const [selectedType, setSelectedType] = useState(null);
    const [familyMembersList, setFamilyMembersList] = useState(FAMILY_LIST);
    const [familyId, setFamilyId] = useState(-1);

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
            let family_list = Store.getState().Reducer.FAMILY_MEMBERS_LIST;
            if (family_list?.length != 0) setFamilyMembersList(family_list);

            setSelectedType(null);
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

    const _handleFilter = (selected_type, family_id) => {
        setShowFilter(false);
        if (selected_type[0] != selectedType || family_id[0] != familyId) {
            setSelectedType(selected_type[0]);
            setFamilyId(family_id[0]);
            setPageLoadingStatus(true);
        }
    }

    useEffect(() => {
        if (selectedType?.length !== 0 || selectedType === null) {
            if (selectedTabs === 0) {
                activeSipData.length = 0;
                setActiveSipData([]);
                setActivePageNum(1);
                _getActiveSipList();
            } else if (selectedTabs === 1) {
                executedSipData.length = 0;
                setExecutedSipData([]);
                setExecutedPageNum(1);
                _getExecutedSipList();
            } else {
                cancelledSipData.length = 0;
                setCancelledSipData([]);
                setCancelledPageNum(1)
                _getCancelledSipList();
                setPageLoadingStatus(false);
            }
        }
    }, [selectedType, familyId]);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTabs(id);
        setPageLoadingStatus(true);
        if (id === 0) {   // active list
            setActivePageNum(0);
            activeSipData.length = 0;
            setActiveSipData([]);
            // _getActiveSipList();
        } else if (id === 1) {    // executed list
            executedSipData.length = 0;
            setExecutedPageNum(0);
            setExecutedSipData([]);
            // _getExecutedSipList();
        } else {    // cancelled list
            cancelledSipData.length = 0;
            setCancelledPageNum(0)
            setCancelledSipData([]);
            // _getCancelledSipList();
        };
    }

    //handle pagination
    const _handlePagination = () => {
        if (selectedTabs == 0) {
            if (activePageNum == 0) {
                setActivePageNum(1);
            } else {
                if (pageLoading == false && endReachedActive == false) {
                    setActivePageNum(activePageNum + 1);
                }
            }
        } else if (selectedTabs == 1) {
            if (executedPageNum == 0) {
                setExecutedPageNum(1);
            } else {
                if (pageLoading == false && endReachedExecuted == false) {
                    setExecutedPageNum(executedPageNum + 1);
                }
            }
        } else if (selectedTabs == 2) {
            if (cancelledPageNum == 0) {
                setCancelledPageNum(1);
            } else {
                if (pageLoading == false && endReachedCancel == false) {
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
            page_size: PAGE_NUM,
            filter_type: selectedType,
            family_detail_id: familyId,
        }
        try {
            let response = await Service(get, api, params, null, true);
            console.log(api, "response |", JSON.stringify(response), params);

            if (response.status_code == 200) {
                let active_data = response.data.sips;
                let merged_active_data = activeSipData.concat(...active_data);
                setTotalAmount(response?.data?.total_amount_text ?? '');
                setActiveSipData(merged_active_data);
                setEndReachedActive(false);
                setFooterLoaderActiveStatus(false);
                setPageLoadingStatus(false);

            } else if (response.status_code == 400) {
                // setExecutedSipData([]);
                setEndReachedActive(true);
                setFooterLoaderActiveStatus(false);
                setPageLoadingStatus(false);
                if (activePageNum == 1) {
                    setTotalAmount('');
                }

            }

            initialRenderRef.current = false;
            setPageLoadingStatus(false);
        } catch (err) {
            console.log('1');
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
            filter_type: selectedType,
            family_detail_id: familyId,
        }

        try {
            let response = await Service(get, api, params, null, true);
            console.log(api, "response |", JSON.stringify(response), params);

            if (response.status_code == 200) {
                let executed_data = response.data.sips;
                let merged_executed_data = executedSipData.concat(...executed_data);
                setExecutedSipData(merged_executed_data);
                setEndReachedExecuted(false);
                setTotalAmount(response?.data?.total_amount_text ?? '');
                setFooterLoaderExecutedStatus(false);
                setPageLoadingStatus(false);

            } else if (response.status_code == 400) {
                console.log('error');
                // setExecutedSipData([]);
                setEndReachedExecuted(true);
                setFooterLoaderExecutedStatus(false);
                setPageLoadingStatus(false);
                if (executedPageNum == 1) {
                    setTotalAmount('');
                }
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
            page_size: PAGE_NUM,
            filter_type: selectedType,
            family_detail_id: familyId,
        }
        console.log('params...', params);
        try {
            let response = await Service(get, api, params, null, true);
            console.log(api, "response |", JSON.stringify(response), params);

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
                    setTotalAmount(response?.data?.total_amount_text ?? '')
                }
            } else if (response.status_code == 400) {
                console.log('error');
                setCancelledSipData([]);
                setEndReachedCancel(true);
                setFooterLoaderCancelStatus(false);
                setPageLoadingStatus(false);
                if (cancelledPageNum == 1) {
                    setTotalAmount('');
                }
            }
            initialRenderRef.current = false;
            setPageLoadingStatus(false);
        } catch (err) {
            setFooterLoaderCancelStatus(false);
            setPageLoadingStatus(false);
            // console.log('err', err);
        }
    }

    // API - Cancel sip
    async function _cancelSip(id) {
        console.log('id', id);
        setPageLoadingStatus(true);
        let get = false;
        let api = 'sip/cancel';
        let params = {
            sip_id: id
        }
        try {
            let response = await Service(get, api, params, undefined, true);
            if (response.status_code == 200) {
                activeSipData.length = 0;
                setSelectedTabs(2);
                setCancelledSipData([]);
                _getCancelledSipList();
                Toast.show({ type: 'success', text1: 'SIP cancellation request submitted successfully.' });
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
        <SafeAreaView edges={CONSTANTS.edges}
            style={[Styles.container]}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.padding16]}>
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => navigation.goBack()}>
                        <Icon name={'chevron-down'}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLACK}
                            style={Styles.transForm90} />
                    </TouchableOpacity>
                    <Text style={[Styles.poppinsRegular, Styles.marginLeft4, Styles.fontSize14, Styles.lineHeight22, Styles.colorOrngoonGreen]}>
                        Manage Sip
                    </Text>
                </View>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.rowCenter, Styles.paddingVertical4, Styles.paddingHorizontal6, Styles.borderWidth2, Styles.borderRadius15, { borderColor: '#E9E9EB' }]}
                    onPress={() => setShowFilter(true)}>
                    <Icon name={'sort'}
                        size={CONSTANTS.Width16}
                        color={'#44475B'}
                        style={[Styles.marginRight4]} />

                    <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight18, { color: '#44475B' }]}>
                        Filter by: {selectedType == null ? 'All' : selectedType}
                    </Text>

                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width16}
                        color={'#44475B'} />
                </TouchableOpacity>
            </View>

            {/* custom tab */}
            <CustomTab data={TAB_DATA}
                type={3}
                selectedTab={selectedTabs}
                onPress={_handleSelectTab} />
            {
                (pageLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                    :
                    <View style={[Styles.flexGrowOne, Styles.marginTopMinus4]}>

                        {
                            (totalAmount != undefined && totalAmount?.length != 0) && (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.backgroundColorBlue, Styles.borderRadius24, Styles.padding4, Styles.margin16]}>
                                    <View style={[Styles.backgroundColorWhite, Styles.borderRadius24, Styles.padding12]}>
                                        <Text style={[Styles.interSemiBold, Styles.fontSize8, { color: '#757575' }]}>
                                            {selectedTabs == 0 ? 'Total Monthly SIP Amount' : selectedTabs == 1 ? 'Total Executed Amount' : 'Toatal Cancelled Amount'}
                                        </Text>

                                        <View style={[Styles.marginTop8]}>
                                            <Text style={[Styles.fontSize20, Styles.interSemiBold, { color: '#1D1B20' }]}>
                                                {totalAmount}
                                            </Text>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            )
                        }

                        <View style={[Styles.padding16, Styles.rowCenter, Styles.spaceBetween]}>
                            <View>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.interRegular, { color: '#1D1B20' }]}>
                                    {TAB_DATA[selectedTabs]?.label} SIPs
                                </Text>
                            </View>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => setCardStyle(cardStyle == 1 ? 2 : 1)}>
                                <Icon name={cardStyle == 1 ? 'grids' : 'row-vertical'}
                                    size={CONSTANTS.Width16}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>
                        </View>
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
                                                cardStyle={cardStyle}
                                                onCancelSip={_cancelSip} />
                                        )
                                    }}
                                    ListEmptyComponent={() => {
                                        return (
                                            <View style={[Styles.flexOne]}>
                                                <EmptyScreen
                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                    title={"No result found"}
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
                                                <ExecutedSIPCard data={item}
                                                    cardStyle={cardStyle} />
                                            )
                                        }}
                                        ListEmptyComponent={() => {
                                            return (
                                                <View style={[Styles.flexOne]}>
                                                    <EmptyScreen
                                                        image={require("../../../Assets/images/empty_screen.png")}
                                                        title={"No result found"}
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
                                                    <CancelledSIPCard data={item}
                                                        cardStyle={cardStyle} />
                                                )
                                            }}
                                            ListEmptyComponent={() => {
                                                return (
                                                    <View style={[Styles.flexOne]}>
                                                        <EmptyScreen
                                                            image={require("../../../Assets/images/empty_screen.png")}
                                                            title={"No result found"}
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

            {
                (showFilter == true) &&
                <SipFilterModal show={showFilter}
                    familyList={familyMembersList}
                    familyId={[familyId]}
                    types={TYPES}
                    selectedType={[selectedType]}
                    onClose={() => { setShowFilter(false) }}
                    onChangeFilter={_handleFilter} />
            }

        </SafeAreaView >
    )
}