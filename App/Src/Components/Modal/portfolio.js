/* 
    File: portfolio-modal.js
    Description: portfolio modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, TouchableOpacity } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PortfolioModal(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [selectedId, setSelectedId] = useState(props.selectedId)
    const [data, setData] = useState('');

    useEffect(() => {
        setData(props.data);
    }, [props.data])

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handle select item
    const _handleSelect = (item) => {
        props.onSelect(item);
        // props.onClose();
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

            <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, { maxHeight: '80%' }]}>

                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                            Portfolio
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}
                            style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.padding2, Styles.borderRadius38]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <FlatList data={data}
                        vertical={true}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16]}
                                    onPress={() => _handleSelect(item)}>
                                    {
                                        (item.id == selectedId) &&
                                        <Icon name="tick"
                                            size={CONSTANTS.Width14}
                                            style={[Styles.paddingTop4, Styles.colorBlue]} />

                                    }

                                    <View style={[Styles.paddingLeft16]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsSemiBold, item.id == selectedId ? Styles.colorBlue : Styles.colorLiteLightGrey]}>
                                            {item.name}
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