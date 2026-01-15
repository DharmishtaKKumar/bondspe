/* File : sip-details.js
 * Description : details page
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect, Fragment, useRef } from "react";
import { View, FlatList, ActivityIndicator, TouchableOpacity, Text, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports 
import { Service } from "../../../Service";
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { ManageSipModal, UpdateNomineeModal } from "../../Components/Modal";
import { useSelector } from "react-redux";
import { _amountInWords } from "../../../Helper";
import { IFSHIndicator } from "../../Components/Activity-Indicator";

const TYPES = [
    {
        id: 1,
        name: 'Cancel SIP',
        icon: 'delete'
    },
    {
        id: 2,
        name: 'Edit SIP',
        icon: 'edit'
    },
];

const CANCELLED_TYPES = [
    {
        id: 2,
        name: 'Edit SIP',
        icon: 'edit'
    },
];

export default function SipDetails(props) {

    //navigation variables
    const navigation = useNavigation();
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [showOptionModal, setShowOptionModal] = useState(false);
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);
    const [sipData, setSipData] = useState({})

    useEffect(() => {
        _sipDetails();
    }, [])

    const _handleSIP = (id) => {

        if (id == 1) { // cancel SIP
            setShowOptionModal(false);
            navigation.navigate('cancelSip', { sip_id: props?.route?.params?.data?.sip_id });   // navigate to cancel-sip-modal with sip-data
        } else if (id == 2) { // edit SIP
            setShowOptionModal(false);
            if (!PROFILE?.nominee_updated) {
                setTimeout(() => {
                    setShowUpdateNomineeModal(true);
                }, 500)
                return;
            }
            navigation.navigate('editSip', { data: props?.route?.params?.data });   // navigate to edit-sip-modal with sip-data
        } else {
            setShowOptionModal(false);
        }
    }

    const _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }

    // API - Cancel sip
    async function _sipDetails() {
        // setPageLoadingStatus(true);
        let get = false;
        let api = 'sip/detail';
        let params = {
            sip_id: props?.route?.params?.data?.sip_id
        }

        try {
            let response = await Service(get, api, params, undefined, true);
            console.log(api, "response |", JSON.stringify(response), params)

            if (response.status_code == 200) {
                setSipData(response.data);
                setScreenLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setTimeout(() => {
                    navigation.goBack();
                }, 500)
            }
        } catch (err) {
            console.log('err', err);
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
                        SIP detail
                    </Text>
                </View>

                {
                    (!screenLoading && sipData?.status != 'Cancelled' && (props?.route?.params?.data?.member_id == null || props?.route?.params?.data?.member_id == undefined)) && (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => setShowOptionModal(true)}>
                            <Icon name={'bullet'}
                                size={CONSTANTS.Width8}
                                color={'#44475B'}
                                style={[Styles.marginRight4]} />

                            <Icon name={'bullet'}
                                size={CONSTANTS.Width8}
                                color={'#44475B'}
                                style={[Styles.marginRight4, { marginTop: -4 }]} />

                            <Icon name={'bullet'}
                                size={CONSTANTS.Width8}
                                color={'#44475B'}
                                style={[Styles.marginRight4, { marginTop: -4 }]} />
                        </TouchableOpacity>
                    )
                }
            </View>
            {
                (screenLoading) ?
                    <View style={[Styles.flexOne, Styles.center]}>
                        {/* <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} /> */}
                        <IFSHIndicator />
                    </View>
                    :
                    <View style={[Styles.flexOne]}>
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            showsVerticalScrollIndicator={false}>
                            <View style={[Styles.row, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                <Image source={{ uri: sipData?.icon ?? '' }}
                                    style={[Styles.heightWidth30]}
                                    resizeMode={'contain'} />

                                <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                                    <View style={[Styles.spaceBetween, Styles.row]}>
                                        <Text style={[Styles.fontSize10, Styles.width210, Styles.poppinsRegular, Styles.lineHeight14, { color: 'rgba(35, 38, 47, 1)' }]}>
                                            {sipData?.name ?? '-'}
                                        </Text>
                                        <View style={[Styles.marginLeft4]}>
                                            <Text style={[Styles.fontSize10, Styles.interSemiBold, Styles.lineHeight14, { color: 'rgba(35, 38, 47, 1)' }]}>
                                                ₹{_amountInWords(sipData.amount)}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.marginTop4]}>
                                        <View style={[Styles.borderWidth2, { borderColor: sipData.is_active ? '#04B488' : sipData?.status === 'Cancelled' ? '#A52306' : 'grey' }, Styles.borderRadius100, Styles.paddingHorizontal4, Styles.paddingVertical2]}>
                                            <Text style={[Styles.fontSize9, Styles.interMedium, { color: sipData.is_active ? '#04B488' : sipData?.status === 'Cancelled' ? '#A52306' : 'grey' }]}>
                                                {sipData?.status ?? '-'}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            </View>

                            <View style={[Styles.borderBottomWidth1, { borderColor: '#E4E9F1' }, Styles.fullWidth]} />

                            {
                                (sipData?.fund_details?.length || []) > 0 &&
                                <View style={[Styles.paddingTop16]}>
                                    <View style={[Styles.paddingHorizontal16]}>
                                        <Text style={[Styles.poppinsRegular, Styles.marginLeft4, Styles.fontSize16, Styles.lineHeight22, Styles.colorOrngoonGreen]}>
                                            Fund Details
                                        </Text>
                                    </View>
                                    {
                                        (sipData?.fund_details || [])?.map((item, index) => {
                                            return (
                                                <View key={index} style={[Styles.row, Styles.marginTop16, Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.borderBottomWidth1, { borderColor: '#E4E9F1' }, Styles.fullWidth]}>
                                                    <Image source={{ uri: item?.icon ?? '' }}
                                                        style={[Styles.heightWidth30]}
                                                        resizeMode={'contain'} />

                                                    <View style={[Styles.flexOne, Styles.paddingLeft8]}>

                                                        <Text style={[Styles.fontSize10, Styles.width210, Styles.poppinsRegular, Styles.lineHeight14, { color: 'rgba(35, 38, 47, 1)' }]}>
                                                            {item?.name ?? '-'}
                                                        </Text>
                                                    </View>
                                                </View>
                                            )
                                        })
                                    }

                                </View>
                            }

                            {
                                (sipData?.status === 'Active' || sipData?.status === 'Pending') &&
                                <View style={[Styles.padding16]}>
                                    <Text style={[Styles.poppinsRegular, Styles.marginLeft4, Styles.fontSize16, Styles.lineHeight22, Styles.colorOrngoonGreen]}>
                                        Upcoming SIP
                                    </Text>

                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop16]}>
                                        <Icon name={'calendar'}
                                            size={CONSTANTS.Width16}
                                            color={'#C3C3C3'}
                                            style={[Styles.marginRight4]} />

                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, { color: '#151515' }]}>
                                            {sipData?.upcoming_sip?.full_date ?? '-'}
                                        </Text>
                                    </View>
                                </View>
                            }

                            <View style={[Styles.borderBottomWidth1, { borderColor: '#E4E9F1' }, Styles.fullWidth]} />
                            {
                                (sipData?.previous_installments?.length > 0) &&
                                <View style={[Styles.padding16]}>
                                    <Text style={[Styles.poppinsRegular, Styles.marginLeft4, Styles.fontSize16, Styles.lineHeight22, Styles.colorOrngoonGreen]}>
                                        Previous SIP instalment
                                    </Text>
                                    <View style={[Styles.marginTop16]}>
                                        {
                                            (sipData?.previous_installments || []).map((item, index) => {
                                                return (
                                                    <View style={[Styles.row]} key={index}>
                                                        <View style={(index != sipData?.previous_installments.length - 1) && [Styles.center]}>
                                                            <Image source={item.status === 'Processed' ? require('../../../Assets/images/tick.png') : require('../../../Assets/images/info.png')}
                                                                style={[item.status === 'Processed' ? Styles.heightWidth20 : { width: 28, height: 28, marginLeft: -3 }, Styles.marginTop4]} />
                                                            {
                                                                (index != sipData?.previous_installments.length - 1) &&
                                                                <Image source={require('../../../Assets/images/line.png')}
                                                                    style={{ height: 32, width: 2 }} />
                                                            }
                                                        </View>
                                                        <TouchableOpacity activeOpacity={0.8}
                                                            disabled={item?.view_order_available == false}
                                                            onPress={() => {
                                                                navigation.navigate('orderDetail', {
                                                                    data: item,
                                                                })
                                                            }}
                                                            style={Styles.marginLeft4}>
                                                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorOrngoonGreen]}>
                                                                    {item?.full_date ?? '-'}
                                                                </Text>
                                                                {
                                                                    (item?.view_order_available) &&
                                                                    <Icon name={'chevron-down'}
                                                                        size={CONSTANTS.Width16}
                                                                        color={COLORS.BLACK}
                                                                        style={Styles.transForm270} />
                                                                }
                                                            </View>
                                                            {
                                                                (item?.view_order_available) &&
                                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, { color: '#1C359F' }]}>
                                                                    View Order
                                                                </Text>
                                                            }
                                                        </TouchableOpacity>
                                                    </View>
                                                )
                                            })
                                        }
                                    </View>
                                </View>
                            }
                        </ScrollView>
                    </View>
            }

            {
                showOptionModal &&
                <ManageSipModal show={showOptionModal}
                    types={sipData?.status == 'Cancelled' ? CANCELLED_TYPES : TYPES}
                    onClose={_handleSIP} />
            }

            {
                (showUpdateNomineeModal) &&
                <UpdateNomineeModal show={showUpdateNomineeModal}
                    handleClose={_handleUpdateNominee} />
            }
        </SafeAreaView>
    )
}