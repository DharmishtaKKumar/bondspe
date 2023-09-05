
/* 
    File: fund-filter.js
    Description: fund filter modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { TouchableOpacity } from "react-native-gesture-handler";
import { PrimaryButton, SecondaryButton } from "../Button";

AMCFUNDS = [
    {
        id: 1,
        name: 'All'
    },
    {
        id: 2,
        name: 'Nippon'
    },
    {
        id: 3,
        name: 'ICICI'
    },
    {
        id: 4,
        name: 'Quant'
    },
    {
        id: 5,
        name: 'HSBC Mutual Fund'
    },
    {
        id: 6,
        name: 'Invesco Mutual Fund'
    },
];


export default function AMCFilterModal(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [visible, setVisible] = useState(props.show);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    //handling cancel button
    function _handleCancelButton() {
        // navigation.goBack();
        alert('goback')
    };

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

            <View style={[Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>
                <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Filter
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]} />
                        </TouchableOpacity>
                    </View>
                </View>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={[Styles.paddingTop16, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                            AMC Name
                        </Text>
                    </View>

                    {/* AMC fund names */}
                    <View style={[Styles.width360]}>
                        <FlatList data={AMCFUNDS}
                            horizontal={true}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip
                                            chip={item}
                                        />
                                    </View>
                                )
                            }} />
                    </View>
                </ScrollView>
            </View>

            {/* buttons */}
            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop46, Styles.paddingBottom16, Styles.justifyFlexEnd, Styles.backgroundColorWhite]}>
                <View style={[Styles.flexTwo]}>
                    <SecondaryButton label={'Cancel'}
                        onPress={() => _handleCancelButton()} />
                </View>
                <View style={[Styles.flexTwo]}>

                    <PrimaryButton label={'Apply'}
                        onPress={() => _handleApplyButton()} />
                </View>
            </View>

        </Modal>
    )
}