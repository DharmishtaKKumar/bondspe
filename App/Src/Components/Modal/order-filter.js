
/* 
    File: order-filter.js
    Description: order filter modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect, memo } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView, TouchableOpacity } from "react-native";


// manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";

export default memo(OrderFilterModal);
function OrderFilterModal(props) {

    // useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedPayment, setSelectedPayment] = useState([]);
    const [orderType, setOrderTypes] = useState([]);
    const [apiLoading, setApiLoading] = useState(false);
    const [data, setData] = useState(props.data);

    // initial handle show filter modal
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // handle order type selection
    useEffect(() => {
        let final_data = [];
        let order_status = props.orderType;
        order_status.forEach((element) => {
            if (element != null) {
                final_data.push(element);
            }
        });
        if (final_data.length == 0) {
            setOrderTypes([null]);
        } else {
            setOrderTypes([...final_data])
        }
    }, [props.orderType]);

    // handle payment selection
    useEffect(() => {
        let final_data = [];
        let payment_status = props.paymentStatus;
        payment_status.forEach((element) => {
            if (element != null) {
                final_data.push(element);
            }
        });

        if (final_data.length == 0) {
            setSelectedPayment([null]);
        } else {
            setSelectedPayment([...final_data])
        }

    }, [props.paymentStatus]);

    // handle selection payment status filter
    const _onSelectPayment = (id, is_active) => {
        let payment_status = selectedPayment;
        if (id == null) {
            setSelectedPayment([null]);
            return false;
        } else {
            let final_data = []
            if (payment_status.includes(id) == true) {
                // remove item
                payment_status.forEach((element) => {
                    if (element != id) {
                        final_data.push(element);
                    }
                });
            } else if (payment_status.length == data.payment_status.length - 2) {
                setSelectedPayment([null]);
                return false;
            } else {
                payment_status.filter((item) => item == null);
                payment_status.push(id);
                payment_status.forEach((element) => {
                    if (element != null) {
                        final_data.push(element);
                    }
                });
            }
            setSelectedPayment([...final_data]);

        }
    }

    // handle selection of order type filter
    const _onSelectType = (id, is_active) => {
        let order_status = orderType;
        if (id == null) {
            setOrderTypes([null]);
            return false;
        } else {
            let final_data = []
            if (order_status.includes(id) == true) {
                // remove item
                order_status.forEach((element) => {
                    if (element != id) {
                        final_data.push(element);
                    }
                });
            } else if (order_status.length == data.order_type.length - 2) {
                setOrderTypes([null]);
                return false;
            } else {
                order_status.filter((item) => item == null);
                order_status.push(id);
                order_status.forEach((element) => {
                    if (element != null) {
                        final_data.push(element);
                    }
                });
            }
            setOrderTypes([...final_data]);
        }
    }

    // handle cancel
    const _handleClose = () => {
        props.onClose();
    }

    // handle apply
    function _handleApplyButton() {
        props.onChangeFilter(selectedPayment, orderType);
        props.onClose();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={_handleClose}>

            {/* close modal */}
            <TouchableWithoutFeedback onPress={_handleClose}>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.paddingHorizontal16]}>

                    {/* header */}
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Filter
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleClose}
                            style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}
                        bounces={false}
                        overScrollMode={'never'}>

                        {/* goal list */}
                        {   // ======> PHASE-2  <======
                            // (data.goals && data.goals.length > 0) &&
                            false &&
                            <>
                                <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                        Goals
                                    </Text>
                                </View>
                            </>
                        }

                        {/* filter list */}
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                Payment status
                            </Text>
                        </View>

                        {/* Payment */}
                        <FlatList data={data.payment_status}
                            horizontal={true}
                            bounces={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip chip={item}
                                            selections={selectedPayment}
                                            onSelect={_onSelectPayment} />
                                    </View>
                                )
                            }} />

                        {/* type list */}
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                Order type
                            </Text>
                        </View>

                        {/* type */}
                        <FlatList data={data.order_type}
                            horizontal={true}
                            bounces={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip chip={item}
                                            selections={orderType}
                                            onSelect={_onSelectType} />
                                    </View>
                                )
                            }} />
                    </ScrollView>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop46, Styles.paddingBottom16, Styles.justifyFlexEnd, Styles.flexGrowOne]}>

                        {/* cancel button  */}
                        <View style={[Styles.flexOne, Styles.marginRight8]}>
                            <SecondaryButton
                                label={'Cancel'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={_handleClose} />
                        </View>

                        {/* apply button */}
                        <View style={[Styles.flexOne]}>
                            <PrimaryButton
                                label={'Apply'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={_handleApplyButton} />
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    )
}