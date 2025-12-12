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

const ORDER_TYPES = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Purchase'
    },
    {
        id: 3,
        name: 'Redemption'
    },
    {
        id: 4,
        name: 'Switch'
    },
];

const ORDER_STATUS = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Pending'
    },
    {
        id: 2,
        name: 'Success'
    },
    {
        id: 3,
        name: 'Failed'
    },
];

export default function OrderFilterModalV2(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [familyMembersList, setFamilyMembersList] = useState(props.familyList);
    const [familyId, setFamilyId] = useState(props.familyId);
    const [orderType, setOrderType] = useState(props.orderType);
    const [orderStatus, setOrderStatus] = useState(props.orderStatus);

    useEffect(() => {
        setFamilyMembersList(props.familyList);
    }, [props.familyList]);

    useEffect(() => {
        setFamilyId(props.familyId);
    }, [props.familyId]);

    useEffect(() => {
        setOrderType(props.orderType);
    }, [props.orderType]);

    useEffect(() => {
        setOrderStatus(props.orderStatus);
    }, [props.orderStatus]);

    //handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handling selections
    const _onSelectFamily = (id, is_active) => {
        setFamilyId([id]);
    }

    // handling selections
    const _onSelectOrderType = (id, is_active) => {
        setOrderType([id]);
    }

    // handling selections
    const _onSelectOrderStatus = (id, is_active) => {
        setOrderStatus([id]);
    }

    //handle cancel 
    const _handleCancel = () => {
        props.onClose();
    }

    //applying filter
    const _handleApply = () => {
        props.onChangeFilter(familyId, orderType, orderStatus);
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
                            Portfolio for
                        </Text>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop4]}>
                        <FlatList data={familyMembersList}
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
                                            selections={familyId}
                                            onSelect={_onSelectFamily}
                                            textStyle={[Styles.fontSize12]} />
                                    </View>
                                )
                            }} />
                    </View>

                    <View style={[Styles.paddingTop12, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                            Order types
                        </Text>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop4]}>
                        <FlatList data={ORDER_TYPES}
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
                                            selections={orderType}
                                            onSelect={_onSelectOrderType}
                                            textStyle={[Styles.fontSize12]} />
                                    </View>
                                )
                            }} />
                    </View>

                    <View style={[Styles.paddingTop12, Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                            Order status
                        </Text>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop4]}>
                        <FlatList data={ORDER_STATUS}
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
                                            selections={orderStatus}
                                            onSelect={_onSelectOrderStatus}
                                            textStyle={[Styles.fontSize12]} />
                                    </View>
                                )
                            }} />
                    </View>

                    {/* buttons */}
                    <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.marginTop20, Styles.justifyFlexEnd]}>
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