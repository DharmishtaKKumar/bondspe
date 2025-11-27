/* 
    File: relation.js
    Description: Relation modal used in Nominee screen 
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Relation(props) {

    // useState variables
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [value, setValue] = useState('');
    const [modalVisible, setModalVisible] = useState(props.show);

    // initial select id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    //close modal
    const _onClose = () => {
        props.onClose();
    }

    // handle select item
    const _handleSelect = (item) => {
        props.onSelect(item.id, true, item.name);
        props.onClose();
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => _onClose()}>

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur, Styles.maxHeightFull70]}>
                <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                            {props.title}
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={_onClose}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <FlatList data={props.data}
                        vertical={true}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom14]}
                                    onPress={() => _handleSelect(item)}>
                                    {
                                        (item.id == selectedId) &&
                                        <Icon name={'tick'}
                                            size={CONSTANTS.Width12}
                                            style={[Styles.paddingTop8, Styles.colorBlue]} />
                                    }
                                    <View style={[Styles.paddingTop6]}>
                                        <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.paddingHorizontal16, item.id == selectedId ? [Styles.colorBlue, Styles.poppinsSemiBold] : [Styles.colorLiteLightGrey, Styles.poppinsRegular, Styles.paddingLeft32]]}>
                                            {item?.display_name ? item?.display_name : item?.name}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            )
                        }} />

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