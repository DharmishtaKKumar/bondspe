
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

STATUS = [
    {
        id: 0,
        name: 'Success'
    },
    {
        id: 1,
        name: 'Failed'
    },
    {
        id: 2,
        name: 'Pending'
    },
    {
        id: 3,
        name: 'Partially success'
    },
];

TYPE = [
    {
        id: 0,
        name: 'Lumpsum'
    },
    {
        id: 1,
        name: 'SIP'
    },

    {
        id: 2,
        name: 'Withdraw'
    },

];

export default function OrderFilterModal(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedPayment, setSelectedPayment] = useState(props.selectedPayment);
    const [selectedType, setSelectedType] = useState(props.selectedType);


    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    const _onSelectPayment = (id) => {
        setSelectedPayment(id);
    }

    const _onSelectType = (id) => {
        setSelectedType(id);
    }

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    const _handleCancel = () => {
        props.onClose();
    }

    function _handleApplyButton() {

    };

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
                        bounces= {false}>

                        {/* filter list */}
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                Sort payment status by
                            </Text>
                        </View>

                        {/* Payment */}
                        <View style={[Styles.width360]}>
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
                                                selections={[selectedPayment]}
                                                onSelect={_onSelectPayment}
                                            />
                                        </View>
                                    )
                                }} />
                        </View>
                        {/* type list */}
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                Order type
                            </Text>
                        </View>

                        {/* type */}
                        <View style={[Styles.width360]}>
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
                                                selections={[selectedType]}
                                                onSelect={_onSelectType}
                                            />
                                        </View>
                                    )
                                }} />
                        </View>

                    </ScrollView>

                    {/* buttons */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop46, Styles.paddingBottom16, Styles.justifyFlexEnd, Styles.flexGrowOne]}>
                        <View style={[Styles.flexOne, Styles.marginRight8]}>
                            <SecondaryButton label={'Cancel'}
                                onPress={() => _handleCancel()} />
                        </View>
                        
                        <View style={[Styles.flexOne]}>
                            <PrimaryButton label={'Apply'}
                                onPress={() => _handleApplyButton()} />
                        </View>
                    </View>
                </View>
            </View>

        </Modal>
    )
}