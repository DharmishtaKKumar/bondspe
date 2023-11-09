
/* 
    File: fund-filter.js
    Description: fund filter modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";

export default function AMCFilterModal(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedAmc, setSelectedAmc] = useState([null]);
    const [data, setData] = useState(props.data);
    const [amcFilterSelection, setAmcFilterSelection] = useState(props.amcFilterSelection);

    useEffect(()=> {
        // console.log('amcFilterSelection :: ',amcFilterSelection)
    }, [amcFilterSelection]);

    // show modal
    useEffect(() => {
        setData(props.data);
        setVisible(props.show);
    }, [props.show]);

    useEffect(() => {
        let selected_filter_list= props.amcFilterSelection;
        
        if (selected_filter_list != null) {     
            if (selected_filter_list.length > 0) {
                setAmcFilterSelection(props.amcFilterSelection);
            } else {
                setAmcFilterSelection([null]);
            }
        } else {
            setAmcFilterSelection([null]);
        }
    },[props.amcFilterSelection])


    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    const _handleCancel = () => {
        props.onClose();
    }

    // handle selection fo amc
    const _onSelectAmc = (id, is_active) => {
        // console.log('Selected Id :: ',id, is_active)
        //selection of All 
        if (id == null) {
            setAmcFilterSelection([null]);
            return false;
        }
        if (is_active == true) {
            //remove of ids
            let item_id = amcFilterSelection != null && amcFilterSelection.indexOf(id);
            let new_arr = (amcFilterSelection != null && amcFilterSelection.length > 0) ? [...amcFilterSelection] : [];
            new_arr.splice(item_id, 1);

            new_arr.length == 0 ? setAmcFilterSelection([null]) : setAmcFilterSelection(new_arr);
        } else {
            //selection of ids
            let new_arr = (amcFilterSelection != null && amcFilterSelection.length > 0) ? [...amcFilterSelection] : [];
            let select_all = new_arr.includes(null);
            if (select_all) {
                new_arr.splice(0, 1);
            }
            new_arr.push(id);
            new_arr.length == data.length - 1 ? setAmcFilterSelection([null]) : setAmcFilterSelection(new_arr);
        }
    }


    // handle apply 
    function _handleApplyButton() {
        // console.log('amcFilterSelection ** :: ** ',amcFilterSelection)
        props.onChangeFilter(amcFilterSelection)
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

            <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.paddingTop32, Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24, Styles.paddingHorizontal16]}>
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
                        <FlatList data={data}
                            horizontal={true}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[Styles.fullWidth, Styles.flexWrap]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[Styles.marginBottom8]}>
                                        <FilterChip chip={item}
                                            type={1}
                                            selections={amcFilterSelection}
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
            
            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}