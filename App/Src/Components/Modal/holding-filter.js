/* 
    File: fund-manager.js
    Description: fund manager modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

const TYPES = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Fund'
    },
    {
        id: 2,
        name: 'Goal'
    },
    {
        id: 3,
        name: 'Growth Basket'
    },
];

export default function HoldingsFilterModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [filterSelect, setFilterSelect] = useState(null);
    const [types, setTypes] = useState(props.types);
    
    useEffect(() => {
        setTypes(props.types ? props.types : []);
    }, [props.types]);

    useEffect(() => {
        setFilterSelect(props.selectedId);
    }, [props.selectedId]);

    //handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handling selections
    const _onSelect = (id, is_active) => {
        setFilterSelect([id]);
        // if (id == null) {
        //     setFilterSelect(null);
        //     return false;
        // }
        // if (is_active == true) {
        //     //remove of ids
        //     let item_id = filterSelect.indexOf(id);
        //     let new_arr = filterSelect != null ? filterSelect : [];
        //     new_arr.splice(item_id, 1);

        //     new_arr.length == 0 ? setFilterSelect([]) : setFilterSelect(new_arr);
        // } else {
        //     //selection of ids
        //     let new_arr = filterSelect != null ? filterSelect : [];
        //     let select_all = new_arr.includes(null);
        //     if (select_all) {
        //         new_arr.splice(0, 1);
        //     }
        //     new_arr.push(id);
        //     new_arr.length == TYPES.length - 1 ? setFilterSelect([]) : setFilterSelect(new_arr);
        // }
    }

    //handle cancel 
    const _handleCancel = () => {
        props.onClose();
    }

    //applying filter
    const _handleApply = () => {
        props.onChangeFilter(filterSelect);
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

            <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.paddingBottom24, Styles.paddingTop16, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Filter
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding4]}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.paddingTop12, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                            Sort investment level by
                        </Text>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop4]}>
                        <FlatList data={TYPES}
                            horizontal={true}
                            bounces={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip
                                            // type={1}
                                            chip={item}
                                            selections={filterSelect}
                                            onSelect={_onSelect}
                                        />
                                    </View>
                                )
                            }} />
                    </View>

                    {/* buttons */}
                    <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop52, Styles.justifyFlexEnd]}>
                        <View style={[Styles.flexTwo, Styles.marginRight8]}>
                            <SecondaryButton label={'Cancel'}
                                onPress={() => _handleCancel()} />
                        </View>
                        <View style={[Styles.flexTwo]}>
                            <PrimaryButton label={'Apply'}
                                onPress={() => _handleApply()} />
                        </View>
                    </View>

                </View>
            </SafeAreaView>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>

    )
}