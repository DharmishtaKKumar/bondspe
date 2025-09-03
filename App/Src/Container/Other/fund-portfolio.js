/* 
    File: fund-portfolio.js
    Description: fund portfolio card file
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, TouchableWithoutFeedback, KeyboardAvoidingView, Modal, FlatList, Platform } from "react-native";
import Toast from "react-native-toast-message";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";

export default function FundPortfolio(props) {

    //useState variables
    const [visible, setVisible] = useState(props.show);
    const [data, setData] = useState(props.data);
    const [title, setTitle] = useState(props.title);

    // initial set data
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={true}
                style={[Styles.flexGrowOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                {/* close modal */}
                <TouchableWithoutFeedback>
                    <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd]} />
                </TouchableWithoutFeedback>

                <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd]}>
                    <View style={[Styles.paddingTop16, Styles.backgroundColorWhite, Styles.justifyFlexEnd, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.safeAreaBottom]}>

                        <View style={[Styles.marginTop40, Styles.marginBottom16]}>
                            <View style={[Styles.row, Styles.paddingBottom8, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                                <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                    {title}
                                </Text>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                    onPress={() => _goBack()}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width20}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>
                            </View>

                            <FlatList data={data}
                                keyExtractor={(item, i) => `key-${i}`}
                                overScrollMode="never"
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                renderItem={({ item, index }) => {
                                    return (
                                        <View style={[Styles.row, Styles.spaceBetween, Styles.flexOne, Styles.paddingVertical8, Styles.paddingHorizontal16,]}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack, Styles.flexSeven]}>
                                                {item.name}
                                            </Text>
                                            <Text style={[Styles.flexTwo, Styles.textAlignCenter, Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                                                {item.allocation}
                                            </Text>
                                        </View>
                                    )
                                }}
                            />

                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal >
    )
}