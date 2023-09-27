
/* 
    File: sort-fund.js
    Description: sort fund filter modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";
import { isAnimated } from "react-native-reanimated/lib/typescript/reanimated2/hook/utils";

STATUS = [
    {
        id: 0,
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

TYPE = [
    {
        id: 0,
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

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedPayment, setSelectedPayment] = useState([]);
    const [selectedType, setSelectedType] = useState([]);
    const [apiLoading, setApiLoading] = useState(false);
    const [selectedId, setSelectedId] = useState(props.selectedId);


    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    const _onSelectPayment = (id, is_active) => {
        if (is_active == true) {
            //unselection of ids
            let item_id = selectedPayment.indexOf(id);
            let new_arr = [...selectedPayment];
            new_arr.splice(item_id, 1);
            new_arr.length == 0 ? setSelectedPayment([null]) : setSelectedPayment(new_arr);
        } else {
            //selection of ids
            selectedPayment.push(id);
            setSelectedPayment([...selectedPayment]);
        }
    }

    const _onSelectType = (id, is_active) => {
        if (is_active == true) {
            //unselection of ids
            let item_id = selectedType.indexOf(id);
            let new_arr = [...selectedType];
            new_arr.splice(item_id, 1);
            new_arr.length == 0 ? setSelectedType([null]) : setSelectedType(new_arr);
        } else {
            //selection of ids
            selectedType.push(id);
            setSelectedType([...selectedType]);
        }
    }

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    const _handleCancel = () => {
        props.onClose();
    }

    function _handleApplyButton() {
        props.onChangeFilter(selectedId);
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

                        {/* filter list */}
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                Payment status
                            </Text>
                        </View>

                        {/* Payment */}
                        <FlatList data={STATUS}
                            horizontal={true}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip
                                            chip={item}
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
                        <FlatList data={TYPE}
                            horizontal={true}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip
                                            chip={item}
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