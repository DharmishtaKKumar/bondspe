
/* 
    File: fund-filter.js
    Description: fund filter modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";

// amc fund data
const AMCFUNDS = [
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
    {
        id: 7,
        name: 'Quant Mutual Fund'
    },
    {
        id: 8,
        name: 'SBI Mutual Fund'
    },
    {
        id: 9,
        name: 'DSP Mutual Fund'
    },
    {
        id: 10,
        name: 'Axis Mutual Fund'
    },
    {
        id: 11,
        name: 'Canara Rebeca Mutual Fund'
    },
];


export default function AMCFilterModal(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedAmc, setSelectedAmc] = useState([1]);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    useEffect(() => {
        setSelectedAmc(props.selectedAmc ? props.selectedAmc : []);

    }, [props.selectedAmc]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    const _handleCancel = () => {
        props.onClose();
    }

    const _onSelectAmc = (id, is_active) => {
        console.log('id, is_active ::=>', id, is_active);
        //selction of All 
        if (id == null) {
            selectedAmc([null]);
            return false;
        }
        if (is_active == true) {
            //unselection of ids
            let item_id = selectedAmc.indexOf(id);
            let new_arr = [...selectedAmc];
            new_arr.splice(item_id, 1);

            new_arr.length == 0 ? setSelectedAmc([null]) : setSelectedAmc(new_arr);
        } else {
            //selection of ids
            let new_arr = [...selectedAmc];
            let select_all = new_arr.includes(null);
            if (select_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);
            new_arr.length == AMCFUNDS.length - 1 ? setSelectedAmc([null]) : setSelectedAmc(new_arr);
        }
    }
    // const _onSelectAmc = (selected_item, status) => {
    //     let existing_ids = selectedId;
    //     if (existing_ids.includes(selected_item) == true) {
    //         existing_ids.slice(selected_item);
    //         setSelectedId([...existing_ids])
    //         // remove item have to splice it
    //     } else {
    //         existing_ids.push(selected_item)
    //         setSelectedId([...existing_ids]);
    //     }
    // }

    function _handleApplyButton() {
        props.onChangeFilter(selectedAmc)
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
                        scrollEnabled={true}
                        bounces={false}
                        overScrollMode={'never'}>

                        <View style={[Styles.paddingTop16, Styles.paddingBottom16]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                AMC Name
                            </Text>
                        </View>

                        {/* AMC fund names */}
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
                                            selections={selectedAmc}
                                            onSelect={_onSelectAmc} />
                                    </View>
                                )
                            }} />
                    </ScrollView>

                    {/* buttons */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop46, Styles.paddingBottom16, Styles.justifyFlexEnd]}>
                        <View style={[Styles.flexTwo, Styles.marginRight8]}>
                            <SecondaryButton label={'Cancel'}
                                onPress={() => _handleCancel()} />
                        </View>
                        <View style={[Styles.flexTwo]}>
                            <PrimaryButton label={'Apply'}
                                onPress={() => _handleApplyButton()} />
                        </View>
                    </View>
                </View>

            </View>
        </Modal>
    )
}