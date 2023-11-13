
/* 
    File: order-filter.js
    Description: order filter modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useState, useEffect, memo } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";


export default memo(OrderFilterModal);
function OrderFilterModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedGoal, setSelectedGoal] = useState(null);
    const [selectedPayment, setSelectedPayment] = useState([null]);
    const [paymentStatus, setPaymentStatus] = useState([]);
    const [orderType, setOrderTypes] = useState([]);

    const [selectedType, setSelectedType] = useState([null]);
    const [apiLoading, setApiLoading] = useState(false);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [data, setData] = useState(props.data);


    // initial handle show filter modal
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);


    useEffect(() => {
        let final_data = [];
        let order_status = props.orderType;
        order_status.forEach((element) =>{
            if (element != null) {
                final_data.push(element);
            }
        });

        if (final_data.length ==0) {
            setOrderTypes([null]);
        } else {
            setOrderTypes([...final_data])
        }
    }, [props.orderType]);


    useEffect(() => {
        let final_data = [];
        let payment_status = props.paymentStatus;
        payment_status.forEach((element) =>{
            if (element != null) {
                final_data.push(element);
            }
        });

        if (final_data.length == 0) {
            setPaymentStatus([null]);
        } else {
            setPaymentStatus([final_data])
        }

    }, [props.paymentStatus]);

    // handle selection payment status filter
    const _onSelectPayment = (id, is_active) => {
        let payment_status = paymentStatus;
        
        if (id == null) {
            setSelectedPayment([null]);
            return false;
        } else {
                console.log('payment_status.includes(id) :: ',payment_status.includes(id), id)
                let final_data = []
                if (payment_status.includes(id) == true) {
                    payment_status.forEach((element) =>{
                        if (element != id) {
                            final_data.push(element);
                        }
                    });
                    // remove item
                    payment_status.filter((item) => item != id);
                    console.log('Remove item :: ',payment_status)
                } else {
                    payment_status.push(id);
                }
                payment_status.filter((item) => item != null);
                
                        
                payment_status.forEach((element) =>{
                    if (element != null) {
                        final_data.push(element);
                    }
                });

                if (payment_status.length == data.payment_status.length-1) {
                    setSelectedPayment([null]);
                    return false;
                } 

                setSelectedPayment([...final_data]); 
            }
            console.log('payment_status : ',payment_status)
        
    }

    // handle selection goals list status filter
    const _onSelectGoal = (id, is_active) => {
        //selection of All 
        if (id == null) {
            setSelectedGoal(null);
            return false;
        }
        if (is_active == true) {
            //remove of ids
            let item_id = selectedGoal != null && selectedGoal.indexOf(id);
            let new_arr = (selectedGoal != null && selectedGoal.length > 0) ? [...selectedGoal] : [];
            new_arr.splice(item_id, 1);

            new_arr.length == 0 ? setSelectedGoal(null) : setSelectedGoal(new_arr);
        } else {
            //selection of ids
            let new_arr = (selectedGoal != null && selectedGoal.length > 0) ? [...selectedGoal] : [];
            let select_all = new_arr.includes(null);
            if (select_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);
            new_arr.length == data.goals.length - 1 ? setSelectedGoal(null) : setSelectedGoal(new_arr);
        }
    }


    // handle selection of order type filter
    const _onSelectType = (id, is_active) => {
        let order_status = orderType;
        
        if (id == null) {
            setOrderTypes([null]);
            return false;
        } else {
            
            if (order_status.length == data.order_type.length-2) {
                setOrderTypes([null]);
                return false;
            }  else {
                let final_data = []
                if (order_status.includes(id) == true) {
                    // remove item
                    order_status.forEach((element) =>{
                        if (element != id) {
                            final_data.push(element);
                        }
                    });
                } else {
                    order_status.filter((item) => item == null);
                    order_status.push(id);
                }
                
                order_status.forEach((element) =>{
                    if (element != null) {
                        final_data.push(element);
                    }
                });
                setOrderTypes([...final_data]); 
            }
        }
    }

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handle cancel
    const _handleCancel = () => {
        props.onClose();
    }

    // handle apply
    function _handleApplyButton() {
        // props.onChangeFilter(selectedId);
        props.onChangeFilter({
            // goals: (selectedGoal != null && selectedGoal.length > 0) ? selectedGoal : null,
            payment_status: paymentStatus,
            order_type: orderType,
        });
        props.onClose();

        console.log('onChangeFilter',paymentStatus, orderType);
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            {/* close modal */}
            <TouchableWithoutFeedback>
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
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}
                        bounces={false}>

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

                                    {/* Payment */}
                                    {/* <FlatList data={data.goals}
                                        horizontal={true}
                                        keyExtractor={(item, i) => `key-${i}`}
                                        showsHorizontalScrollIndicator={false}
                                        contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.marginBottom8]}>
                                                    <FilterChip
                                                        chip={item}
                                                        // type={1}
                                                        selections={selectedGoal}
                                                        onSelect={_onSelectGoal}
                                                    />
                                                </View>
                                            )
                                        }} /> */}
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
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip  chip={item}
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

                    {/* buttons */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop46, Styles.paddingBottom16, Styles.justifyFlexEnd, Styles.flexGrowOne]}>
                        <View style={[Styles.flexOne, Styles.marginRight8]}>
                            <SecondaryButton
                                label={'Cancel'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _handleCancel()} />
                        </View>

                        <View style={[Styles.flexOne]}>
                            <PrimaryButton
                                label={'Apply'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _handleApplyButton()} />
                        </View>
                    </View>
                </View>
            </View>
            
            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}