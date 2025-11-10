/* 
    File: sort-fund.js
    Description: sort fund filter modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { SecondaryButton, PrimaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

AUM = [
    {
        id: 1,
        label: 'AUM - High to Low'
    },
    {
        id: 2,
        label: 'AUM - Low to High'
    },
    {
        id: 3,
        label: 'Returns - High to Low'
    },
    {
        id: 4,
        label: 'Returns - Low to High'
    },
];

RETURNS = [
    {
        id: 2,
        label: 'Returns',
        name: 'High to low'
    },

];

export default function FundSortModal(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);
    
    const _onSelect = (item) => {
        setSelectedId(item.id);
    }

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    //Function to handle the Apply button
    function _handleApplyButton() {
        props.onChangeFilter(selectedId);
    };

    // inline component
    function Card(props) {
        let data= props.data;
        let key_value= props.index;

        return (
            <View style={[Styles.marginBottom8]}>
                <View style={[Styles.flexOne, Styles.paddingTop16, Styles.paddingBottom8]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                        {data.title}
                    </Text>
                </View>

                <View style={[Styles.width115]}>
                    <FilterChip chip={data}
                        selections={[selectedId]}
                        onSelect={_onSelect} />
                </View>
            </View>
        )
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

            <SafeAreaView style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.paddingHorizontal16]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Sort by
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>


                        {/* AUM */}
                        <FlatList data={AUM}
                            horizontal={false}
                            bounces={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsVerticalScrollIndicator={false}
                            style={[Styles.flexGrowOne, Styles.paddingBottom32]}
                            renderItem={({ item, index }) => {
                                return (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop16,]}
                                        onPress={() => { _onSelect(item) }}>
                                        <Icon name={(selectedId == item.id) ? 'active-radio' : 'radio'}
                                            color={(selectedId == item.id) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                            size={CONSTANTS.Width18} />
                                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight19, Styles.marginLeft6, (selectedId == item.id) ? Styles.colorBlue : Styles.colorLiteLightGrey]}>
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                )
                                // <Card data={item} 
                                //     index={index}/>
                            }} />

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
            </SafeAreaView>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}