
/* 
    File: cancel-SIP.js
    Description: cancel sip modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { Service } from "../../../Service";

const DATA = [
    {
        id: 1,
        label: 'djcndjc'
    },
]
export default function CancelSIPModal(props) {

    //useState variables
    const [data, setData] = useState(props.data);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [modalVisible, setModalVisible] = useState(props.show);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    useEffect(() => {
        setSelectedId(props.selectedId);
        console.log('selected ---', selectedId);
    }, [props.selectedId]);

    //not cancelled the sip
    const _onClose = () => {
        props.onClose(1);
    }


    const _handleSelect = (item) => {
        console.log('item ==', item);
        props.onSelect(item.id, true, item.reason);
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

            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur, Styles.maxHeightFull70]}>
                <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                            Cancel reason
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={_onClose}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <FlatList data={data}
                        vertical={true}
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
                                            style={[Styles.paddingTop8, Styles.colorBlue]}
                                        />
                                    }
                                    <View style={[Styles.paddingTop6]}>
                                        <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.paddingHorizontal16, item.id == selectedId ? [Styles.colorBlue, Styles.poppinsSemiBold] : [Styles.colorLiteLightGrey, Styles.poppinsRegular, Styles.paddingLeft32]]}>
                                            {item.reason}
                                        </Text>
                                    </View>

                                </TouchableOpacity>
                            )
                        }} />
                </View>
            </View>
        </Modal>
    )
}
