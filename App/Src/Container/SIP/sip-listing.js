/* File : listing.js
 * Description : listing file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect, Fragment, useRef } from "react";
import { View, FlatList, ActivityIndicator, TouchableOpacity, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports 
import { Service } from "../../../Service";
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { CancelledSIPCard, ExecutedSIPCard, InvestedSipCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { Statusbar } from "../../Components/Banner";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";
import { SipFilterModal } from "../../Components/Modal";
import { Store } from "../../../Store";

// tab data
const TAB_DATA = [
    {
        id: 0,
        label: 'Active'
    },
    {
        id: 3,
        label: 'External SIPs'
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
        id: 'goal',
        name: 'Goal'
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
        id: null,
        name: 'All'
    },
    {
        id: -1,
        name: 'My portfolio'
    },
];

export default function SIPListing() {

    //navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    //useRef variable
    const initialRenderRef = useRef(true);

    // useState variable
    const [selectedTabs, setSelectedTabs] = useState(0);
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [executedSipData, setExecutedSipData] = useState([]);
    const [cancelledSipData, setCancelledSipData] = useState([]);
    const [activeSipData, setActiveSipData] = useState([]);
    const [externalSipData, setExternalSipData] = useState([]);
    const [activePageNum, setActivePageNum] = useState(1);
    const [footerLoaderActive, setFooterLoaderActiveStatus] = useState(false);
    const [endReachedActive, setEndReachedActive] = useState(false);
    const [executedPageNum, setExecutedPageNum] = useState(1);
    const [footerLoaderExecuted, setFooterLoaderExecutedStatus] = useState(false);
    const [endReachedExecuted, setEndReachedExecuted] = useState(false);
    const [cancelledPageNum, setCancelledPageNum] = useState(1);
    const [footerLoaderCancel, setFooterLoaderCancelStatus] = useState(false);
    const [endReachedCancel, setEndReachedCancel] = useState(false);
    const [externalPageNum, setExternalPageNum] = useState(1);
    const [footerLoaderExternal, setFooterLoaderExternal] = useState(false);
    const [endReachedExternal, setEndReachedExternal] = useState(false);

    const [cardStyle, setCardStyle] = useState(1); // 1 for small and 2 for big;
    const [showFilter, setShowFilter] = useState(false);
    const [totalAmount, setTotalAmount] = useState('');

    const [selectedType, setSelectedType] = useState(null);
    const [familyMembersList, setFamilyMembersList] = useState(FAMILY_LIST);
    const [familyId, setFamilyId] = useState(-1);

    const [filterString, setFilterString] = useState('All');

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            let family_list = Store.getState().Reducer.FAMILY_MEMBERS_LIST;
            if (family_list?.length != 0) setFamilyMembersList(family_list);

            _resetVariables(selectedTabs);
        });
        return subscribe;
    }, [navigation]);

    useEffect(() => {
        if (isFocused) {
            if (selectedTabs == 0) {
                _getActiveSipList();
            } else if (selectedTabs == 1) {
                _getExecutedSipList();
            } else if (selectedTabs == 2) {
                _getCancelledSipList();
            } else if (selectedTabs == 3) {
                _getExternalSipList();
            }
        }
    }, [isFocused, selectedTabs, selectedType, familyId, activePageNum, executedPageNum, cancelledPageNum]);

    useEffect(() => {
        let filter_string = 'All';
        if (familyId == null && selectedType == null) {
            filter_string = 'All';
        } else if (familyId == null && selectedType != null) {
            filter_string = selectedType;
        } else if (familyId != null && selectedType == null) {
            filter_string = familyMembersList?.filter((item) => item?.id == familyId)[0]?.name;
        } else if (familyId != null && selectedType != null) {
            filter_string = `${familyMembersList?.filter((item) => item?.id == familyId)[0]?.name} & ${selectedType}`;
        }
        setFilterString(filter_string);
    }, [selectedType, familyId]);

    // Function - handling filter
    const _handleFilter = async (selected_type, family_id) => {
        setShowFilter(false);
        if (selected_type[0] != selectedType || family_id[0] != familyId) {
            _resetVariables(selectedTabs);
            await Store.dispatch({ type: 'UPDATE_SIP_FILTER', payload: { family_id: family_id[0], investment_type: selected_type[0] } });
            setSelectedType(selected_type[0]);
            setFamilyId(family_id[0]);
            setPageLoadingStatus(true);
        }
    }

    // handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTabs(id);
        setPageLoadingStatus(true);
        _resetVariables(id);
    }

    // Function - resetting variables
    const _resetVariables = (id) => {
        if (id == 0) {                 // active list
            setActiveSipData([]);
            setActivePageNum(1);
        } else if (id == 1) {          // executed list
            setExecutedSipData([]);
            setExecutedPageNum(1);
        } else if (id == 2) {                        // cancelled list
            setCancelledSipData([]);
            setCancelledPageNum(1);
        } else if (id == 3) {           // external
            setExternalSipData([]);
            setExternalPageNum(1);
        }
    }

    //handle pagination
    const _handlePagination = () => {
        if (selectedTabs == 0) {
            if (pageLoading == false && endReachedActive == false) {
                setActivePageNum(activePageNum + 1);
            }
        } else if (selectedTabs == 1) {
            if (pageLoading == false && endReachedExecuted == false) {
                setExecutedPageNum(executedPageNum + 1);
            }
        } else if (selectedTabs == 2) {
            if (pageLoading == false && endReachedCancel == false) {
                setCancelledPageNum(cancelledPageNum + 1);
            }
        } else if (selectedTabs == 3) {
            if (pageLoading == false && endReachedExternal == false) {
                setExternalPageNum(externalPageNum + 1);
            }
        }
    }

    // API - Get Active sip_list
    async function _getActiveSipList() {

        // kill api and relead if params available
        let filters = await Store.getState().Reducer.SIP_FILTER;
        console.log('filters |', filters);

        if (filters?.family_id != familyId || filters?.investment_type != selectedType) {
            setFamilyId(filters?.family_id);
            setSelectedType(filters?.investment_type);
            return;
        }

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

            } else if (response.status_code == 400) {
                // setExecutedSipData([]);
                setEndReachedActive(true);
                setFooterLoaderActiveStatus(false);
                if (activePageNum == 1) {
                    setTotalAmount('');
                }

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

        // kill api and relead if params available
        let filters = await Store.getState().Reducer.SIP_FILTER;
        if (filters?.family_id != familyId || filters?.investment_type != selectedType) {
            setFamilyId(filters?.family_id);
            setSelectedType(filters?.investment_type);
            return;
        }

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

        // kill api and relead if params available
        let filters = await Store.getState().Reducer.SIP_FILTER;
        if (filters?.family_id != familyId || filters?.investment_type != selectedType) {
            setFamilyId(filters?.family_id);
            setSelectedType(filters?.investment_type);
            return;
        }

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

    // API - external SIP list
    const _getExternalSipList = async () => {

        // kill api and relead if params available
        let filters = await Store.getState().Reducer.SIP_FILTER;
        if (filters?.family_id != familyId) {
            setFamilyId(filters?.family_id);
            return;
        }

        let get = false;
        let api = 'sip/external-list';
        let params = {
            page_num: externalPageNum,
            page_size: PAGE_NUM,
            family_detail_id: familyId,
        }

        try {
            let response = await Service(get, api, params, null, true);
            console.log(api, "response |", JSON.stringify(response), params);

            if (response.status_code == 200) {
                let external_data = response.data.sips;
                let merged_external_data = executedSipData.concat(...external_data);
                setExternalSipData(merged_external_data);
                setEndReachedExternal(false);
                setTotalAmount(response?.data?.total_amount_text ?? '');
                setFooterLoaderExternal(false);
                setPageLoadingStatus(false);

            } else if (response.status_code == 400) {
                console.log('error');
                // setExecutedSipData([]);
                setEndReachedExternal(true);
                setFooterLoaderExternal(false);
                setPageLoadingStatus(false);
                if (executedPageNum == 1) {
                    setTotalAmount('');
                }
            }

            initialRenderRef.current = false;
            setPageLoadingStatus(false);
        } catch (err) {
            setFooterLoaderExternal(false);
            setPageLoadingStatus(false);
            console.log('err', err);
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

                    <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight18, { color: '#44475B', maxWidth: CONSTANTS.Width180 }]}
                        numberOfLines={1}
                        ellipsizeMode={'head'}>
                        Filter by: {filterString}
                    </Text>

                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width16}
                        color={'#44475B'} />
                </TouchableOpacity>
            </View>

            {/* custom tab */}
            <CustomTab data={TAB_DATA}
                type={2}
                selectedTab={selectedTabs}
                onPress={_handleSelectTab} />
            {
                (pageLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        {/* <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} /> */}
                        <IFSHIndicator />
                    </View>
                    :
                    <View style={[Styles.flexGrowOne, Styles.marginTopMinus4]}>

                        {
                            (totalAmount != undefined && totalAmount?.length != 0) && (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.backgroundColorBlue, Styles.borderRadius24, Styles.padding4, Styles.margin16]}>
                                    <View style={[Styles.backgroundColorWhite, Styles.borderRadius24, Styles.padding12]}>
                                        <Text style={[Styles.interSemiBold, Styles.fontSize8, { color: '#757575' }]}>
                                            {selectedTabs == 0 ? 'Total Monthly SIP Amount' : selectedTabs == 1 ? 'Total Executed Amount' : selectedTabs == 2 ? 'Toatal Cancelled Amount' : 'Total External SIP Amount'}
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
                                    {TAB_DATA?.filter((item) => item.id == selectedTabs)[0]?.label} SIPs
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
                                        (selectedTabs == 3) ?
                                            // external SIP list
                                            <FlatList data={externalSipData}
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
                                                                message={"You haven't placed any external SIP"} />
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
                    tab={selectedTabs}
                    selectedType={[selectedType]}
                    onClose={() => { setShowFilter(false) }}
                    onChangeFilter={_handleFilter} />
            }
        </SafeAreaView>
    )
}