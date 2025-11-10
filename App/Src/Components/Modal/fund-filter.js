/* 
    File: fund-filter.js
    Description: fund filter modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS,COLORS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AMCFilterModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [amcFilterData, setAmcFilterData] = useState(props.fundFilterData.amc);   // filter list for AMC 
    const [categoryFilterData, setCategoryFilterData] = useState(props.fundFilterData.category);    // filter list for Scheme_category 
    const [amcSelectedId, setAmcSelectedId] = useState(props.amcFilterSelection);   // selected AMC id
    const [categorySelectedId, setCategorySelectedId] = useState(props.categoryFilterSelection);    // selected AMC id

    // show modal
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    useEffect(() => {
        let selected_filter_list= props.amcFilterSelection;
        
        if (selected_filter_list != null) {     
            if (selected_filter_list.length > 0) {
                setAmcSelectedId(props.amcFilterSelection);
            } else {
                setAmcSelectedId([null]);
            }
        } else {
            setAmcSelectedId([null]);
        }
    },[props.amcFilterSelection]);

    useEffect(() => {
        let selected_filter_list= props.categoryFilterSelection;
        if (selected_filter_list != null) {     
            if (selected_filter_list.length > 0) {
                setCategorySelectedId(props.categoryFilterSelection);
            } else {
                setCategorySelectedId([null]);
            }
        } else {
            setCategorySelectedId([null]);
        }
    },[props.categoryFilterSelection]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    const _handleCancel = () => {
        props.onClose();
    }

    // handle selection of amc
    const _onSelectAmc = (id, is_active) => {
        //selection of All 
        if (id == null) {
            setAmcSelectedId([null]);
            return false;
        }
        if (is_active == true) {
            //remove of ids
            let item_id = amcSelectedId != null && amcSelectedId.indexOf(id);
            let new_arr = (amcSelectedId != null && amcSelectedId.length > 0) ? [...amcSelectedId] : [];
            new_arr.splice(item_id, 1);

            new_arr.length == 0 ? setAmcSelectedId([null]) : setAmcSelectedId(new_arr);
        } else {
            //selection of ids
            let new_arr = (amcSelectedId != null && amcSelectedId.length > 0) ? [...amcSelectedId] : [];
            let select_all = new_arr.includes(null);
            if (select_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);
            new_arr.length == amcFilterData.length - 1 ? setAmcSelectedId([null]) : setAmcSelectedId(new_arr);
        }
    };

    // handle selection of
    const _onSelectCategory = (id, is_active) => {
        //selection of All 
        if (id == null) {
            setCategorySelectedId([null]);
            return false;
        }
        if (is_active == true) {
            //remove of ids
            let item_id = categorySelectedId != null && categorySelectedId.indexOf(id);
            let new_arr = (categorySelectedId != null && categorySelectedId.length > 0) ? [...categorySelectedId] : [];
            new_arr.splice(item_id, 1);

            new_arr.length == 0 ? setCategorySelectedId([null]) : setCategorySelectedId(new_arr);
        } else {
            //selection of ids
            let new_arr = (categorySelectedId != null && categorySelectedId.length > 0) ? [...categorySelectedId] : [];
            let select_all = new_arr.includes(null);
            if (select_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);
            new_arr.length == categoryFilterData.length - 1 ? setCategorySelectedId([null]) : setCategorySelectedId(new_arr);
        }
    }

    // handle apply 
    function _handleApplyButton() {
        props.onChangeFilter(amcSelectedId, categorySelectedId)
        // props.onClose();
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
                <View style={[Styles.paddingTop32, Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.paddingHorizontal16]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Filter
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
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
                        <FlatList data={amcFilterData}
                            horizontal={true}
                            bounces={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip chip={item}
                                            type={1}
                                            selections={amcSelectedId}
                                            onSelect={_onSelectAmc} />
                                    </View>
                                )
                            }} />

                        <View style={[Styles.paddingVertical16, Styles.paddingBottom16, Styles.marginTop4]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                                Category Name
                            </Text>
                        </View>

                        {/* AMC fund names */}
                        <FlatList data={categoryFilterData}
                            horizontal={true}
                            bounces={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip chip={item}
                                            type={2}
                                            selections={categorySelectedId}
                                            onSelect={_onSelectCategory} />
                                    </View>
                                )
                            }} />
                    </ScrollView>

                    {/* buttons */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop22, Styles.paddingBottom16, Styles.justifyFlexEnd]}>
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
            </SafeAreaView>
            
            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}