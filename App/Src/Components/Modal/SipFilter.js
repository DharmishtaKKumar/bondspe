/* 
    File: Sip filter
    Description: sip filter modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { Fragment, useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SipFilterModal(props) {

    //useState variables
    const [types, setTypes] = useState(props.types);
    const [selectedType, setSelectedType] = useState(props.selectedType);
    const [familyMembersList, setFamilyMembersList] = useState(props.familyList);
    const [familyId, setFamilyId] = useState(props.familyId);

    useEffect(() => {
        setTypes(props.types);
    }, [props.types]);

    useEffect(() => {
        setSelectedType(props.selectedType);
    }, [props.selectedType]);

    useEffect(() => {
        setFamilyMembersList(props.familyList);
    }, [props.familyList]);

    useEffect(() => {
        setFamilyId(props.familyId);
    }, [props.familyId]);

    //handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handling selections
    const _onSelectFamily = (id, is_active) => {
        setFamilyId([id]);
    }

    // handling selections
    const _onSelectPortfolioType = (id, is_active) => {
        setSelectedType([id]);
    }

    const _clearAll = () => {
        setFamilyId([null]);
        setSelectedType([null]);
    }

    //handle cancel 
    const _handleCancel = () => {
        props.onClose();
    }

    //applying filter
    const _handleApply = () => {
        props.onChangeFilter(selectedType, familyId);
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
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
                            onPress={() => _clearAll()}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlue]}>
                                Clear all
                            </Text>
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

                    {
                        (props.tab != 3) && (
                            <Fragment>
                                <View style={[Styles.marginTop20, Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                        Investment types
                                    </Text>
                                </View>

                                <View style={[Styles.paddingHorizontal16, Styles.paddingTop4]}>
                                    <FlatList data={types}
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
                                                        selections={selectedType}
                                                        onSelect={_onSelectPortfolioType}
                                                        textStyle={[Styles.fontSize12]}
                                                    />
                                                </View>
                                            )
                                        }} />
                                </View>
                            </Fragment>
                        )
                    }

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