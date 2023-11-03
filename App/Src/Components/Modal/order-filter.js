
/* 
    File: order-filter.js
    Description: order filter modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView, TouchableOpacity } from "react-native";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";



// status data
const STATUS = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Success'
    },
    {
        id: 2,
        name: 'Failed'
    },
    {
        id: 3,
        name: 'Pending'
    },
    {
        id: 4,
        name: 'Partially success'
    },
];


// type data
const TYPE = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Lumpsum'
    },
    {
        id: 2,
        name: 'SIP'
    },

    {
        id: 3,
        name: 'Withdraw'
    },

];

export default function OrderFilterModal(props) {


    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedGoal, setSelectedGoal] = useState(null);
    const [selectedPayment, setSelectedPayment] = useState([null]);
    const [selectedType, setSelectedType] = useState([null]);
    const [apiLoading, setApiLoading] = useState(false);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [data, setData] = useState(props.data);


    // initial handle show filter modal
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // handle selection of tab id
    useEffect(() => {
        setSelectedId(props.selectedId);
        let selected_filter_data= props.selectedId;

        if (selected_filter_data != null) {

            // set order type     
            if (selected_filter_data?.order_type?.length > 0) {
                setSelectedType(selected_filter_data?.order_type);
            } else {
                setSelectedType([null]);
            }
    
            // set payment type
            if (selected_filter_data?.payment_status?.length > 0) {
                setSelectedPayment(selected_filter_data?.payment_status);
            } else {
                setSelectedPayment([null]);
            }
        }
    }, [props.selectedId]);

    // handle selection payment status filter
    const _onSelectPayment = (id, is_active) => {
        //selection of All 
        if (id == null) {
            setSelectedPayment([null]);
            return false;
        }
        if (is_active == true) {
            //remove of ids
            let item_id = selectedPayment != null && selectedPayment.indexOf(id);
            let new_arr = (selectedPayment != null && selectedPayment.length > 0) ? [...selectedPayment] : [];
            new_arr.splice(item_id, 1);

            new_arr.length == 0 ? setSelectedPayment([null]) : setSelectedPayment(new_arr);
        } else {
            //selection of ids
            let new_arr = (selectedPayment != null && selectedPayment.length > 0) ? [...selectedPayment] : [];
            let select_all = new_arr.includes(null);
            if (select_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);
            new_arr.length == data.payment_status.length - 1 ? setSelectedPayment([null]) : setSelectedPayment(new_arr);
        }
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
       //selection of All 
        if (id == null) {
            setSelectedType([null]);
            return false;
        }
        if (is_active == true) {
            //remove of ids
            let item_id = (selectedType != null) && selectedType.indexOf(id);
            let new_arr = (selectedType != null && selectedType.length > 0) ? [...selectedType] : [];
            new_arr.splice(item_id, 1);

            new_arr.length == 0 ? setSelectedType([null]) : setSelectedType(new_arr);
        } else {
            //selection of ids
            let new_arr = (selectedType != null && selectedType.length > 0) ? [...selectedType] : [];
            let select_all = new_arr.includes(null);
            if (select_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);
            new_arr.length == data.order_type.length - 1 ? setSelectedType([null]) : setSelectedType(new_arr);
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
            payment_status: (selectedPayment != null && selectedPayment.length > 0) ? selectedPayment : null,
            order_type: (selectedType != null && selectedType.length > 0) ? selectedType : null,
        });
        props.onClose();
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
                                    <FlatList data={data.goals}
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
                                        }} />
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
                                        <FilterChip
                                            chip={item}
                                            // type={1}
                                            selections={selectedPayment}
                                            onSelect={_onSelectPayment}
                                        />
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
                                        <FilterChip
                                            chip={item}
                                            type={2}
                                            selections={selectedType}
                                            onSelect={_onSelectType}
                                        />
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

        </Modal>
    )
}