/* 
    File: Sip filter
    Description: sip filter modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { FilterChip } from "../Chip";
import { PrimaryButton, SecondaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

const TYPES = [
    {
        id: 1,
        name: 'Cancel SIP',
        icon: 'delete'
    },
    {
        id: 2,
        name: 'Edit SIP',
        icon: 'edit'
    },
];


export default function ManageSipModal(props) {

    //useState variables

    const [loading, setLoading] = useState(props.loading)

    useEffect(()=> {
        setLoading(props.loading);
    }, [props.loading])

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={props.show}
            onRequestClose={() => props.onClose()}>

            {/* close modal */}
            <TouchableWithoutFeedback>
                <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.paddingBottom24, Styles.paddingTop16, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>

                    <View style={[Styles.row, Styles.justifyFlexEnd]}>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth24, Styles.center, Styles.marginRight16, Styles.borderRadius32, Styles.backgroundColorTealishBlue]}
                            onPress={() => props.onClose()}>
                            <Icon name= {'close'}
                                size= {CONSTANTS.Width16}
                                color= {COLORS.BLACK}/>
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            Manage SIP
                        </Text>
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                        <FlatList data={TYPES}
                            bounces={false}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            showsVerticalScrollIndicator= {false}
                            renderItem={({ item, index }) => {
                                return (
                                    <TouchableOpacity activeOpacity={0.8}
                                        onPress={()=> props.onClose(item.id)}
                                        style={[Styles.marginBottom16, Styles.row, Styles.alignItemsCenter]}>
                                            {
                                                (loading) && (item.id == 1) ?
                                                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR}/>
                                                :
                                                    <Icon name= {item.icon}
                                                    size= {CONSTANTS.Width16}
                                                    color= {COLORS.BLACK}/>
                                            }
                                            <View style= {[Styles.marginLeft8]}>
                                                <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.poppinsMedium, Styles.colorBlack]}>
                                                    {item.name}
                                                </Text>
                                            </View>

                                    </TouchableOpacity>
                                )
                            }} />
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