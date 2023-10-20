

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
import { SecondaryButton, PrimaryButton } from "../Button";

AUM = [
    {
        id: 1,
        name: 'High to low'
    },

];

RETURNS = [
    {
        id: 1,
        name: 'High to low'
    },

];

export default function FundSortModal(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedAum, setSelectedAum] = useState(props.selectedAum);
    const [data, setData] = useState(props.data);
    const [selectedReturns, setSelectedReturns] = useState(props.returnsSelection);
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        // setData(props.data);
        setVisible(props.show);

    }, [props.show]);

    useEffect(() => {
        console.log('data', data);
    }, [props.data]);

    const _onSelect = (id) => {
        setSelectedAum(id);
    }

    const _onSelectReturns = (id) => {
        setSelectedReturns(id);
    }

    // handling go back
    const _goBack = () => {
        props.onClose();
    }


    function _handleApplyButton() {
        props.onClose();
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
                            Sort by
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>

                        {/* AUM filter list */}
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                AUM
                            </Text>
                        </View>

                        {/* AUM */}
                        <FlatList data={AUM}
                            horizontal={true}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip
                                            chip={item}
                                            type={1}
                                            selections={[selectedAum]}
                                            onSelect={_onSelect} />
                                    </View>
                                )
                            }} />

                        {/* returns filter list */}
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                Returns
                            </Text>
                        </View>

                        {/*  Returns */}
                        <View style={[Styles.paddingBottom32]}>
                            <FlatList data={RETURNS}
                                horizontal={true}
                                keyExtractor={(item, i) => `key-${i}`}
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.marginBottom8]}>
                                            <FilterChip
                                                chip={item}
                                                type={1}
                                                selections={[selectedReturns]}
                                                onSelect={_onSelectReturns} />
                                        </View>
                                    )
                                }} />
                        </View>
                    </ScrollView>

                    {/* cancel and apply button */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16, Styles.justifyFlexEnd, Styles.backgroundColorWhite]}>
                        <View style={[Styles.flexOne, Styles.marginRight8]}>
                            <SecondaryButton
                                label={'Cancel'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _goBack()} />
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