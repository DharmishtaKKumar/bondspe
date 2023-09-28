
/*
 *   File : dropdown-input.js
 *   Description : Dropdown Text input component
 *   Author URI : https://evoqins.com
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, FlatList, TextInput } from "react-native";

import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function Dropdown(props) {
    const [data, setData] = useState(props.data);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [placeholder, setPlaceholder] = useState(props.placeholder);
    const [value, setValue] = useState('');
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        setData(props.data);
        setSelectedId(props.selectedId);
        if (props.selectedId == null) {
            setPlaceholder(props.placeholder);
            setValue('');
        } else {
            let index = props.data.findIndex((item, ind) => item.id == props.selectedId);
            if (index != -1) {
                setPlaceholder(props.data[index].name);
                setValue(props.data[index].name);
            }
        }
    }, [props.selectedId, props.data]);

    //close modal
    const _onClose = () => {
        setShowModal(false);
    }

    const _handleSelect = (item) => {
        props.onSelect(item.id, true);
        setShowModal(false);
    }

    return (
        <View>

            {/* title of the dropdown input */}
            <View style={[Styles.marginBottom8]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                    {props.label}
                </Text>
            </View>

            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                disabled={props.disabled && props.disabled}
                onPress={() => setShowModal(true)}>
                <TextInput value={value}
                    placeholder={placeholder}
                    placeholderTextColor={COLORS.LAVENDER_GREY}
                    editable={false}
                    style={[Styles.fullWidth, Styles.height52, Styles.backgroundColorWhite, Styles.poppinsMedium, Styles.fontSize14, Styles.borderRadius12, Styles.borderWidth1, Styles.borderColorLiteLightGrey, Styles.colorBlack, Styles.paddingHorizontal16]}
                    pointerEvents='none' />

                <View style={[Styles.position, Styles.alignSelfFlexEnd, Styles.paddingHorizontal16, Styles.paddingVertical14]}>
                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width24}
                        color={COLORS.BLACK} />
                </View>
            </TouchableOpacity>

            {
                showModal == true &&
                <Modal statusBarTranslucent
                    animationType={"fade"}
                    transparent={true}
                    visible={showModal}
                    onRequestClose={() => _onClose()}>

                    <TouchableWithoutFeedback onPress={() => _onClose()}>
                        <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
                    </TouchableWithoutFeedback>

                    {/* name of the  dropdown and list*/}
                    <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                        <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                                    {props.title}
                                </Text>
                                <Icon name={'close'}
                                    onPress={() => _onClose()}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK}
                                    style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.padding2, Styles.borderRadius38]} />
                            </View>

                            <FlatList data={data}
                                vertical={true}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item, index }) => {
                                    return (

                                        //  selection of item
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.row, Styles.alignItemsCenter, item.id == props.selectedId ? Styles.backgroundColorWhite : Styles.backgroundColorWhite, Styles.paddingBottom14]}
                                            onPress={() => _handleSelect(item)}>
                                            {
                                                (item.id == props.selectedId) &&
                                                <Icon name={'tick'}
                                                    size={CONSTANTS.Width12}
                                                    style={[Styles.paddingTop8, Styles.colorBlue]}
                                                />
                                            }
                                            <View style={[Styles.paddingTop6]}>
                                                <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.paddingHorizontal16, item.id == props.selectedId ? [Styles.colorBlue, Styles.poppinsSemiBold] : [Styles.colorGunSmokeGrey, Styles.poppinsRegular, Styles.paddingLeft40]]}>
                                                    {item.name}
                                                </Text>
                                            </View>

                                        </TouchableOpacity>
                                    )
                                }} />

                        </View>
                    </View>
                </Modal>
            }

            {/* error */}
            <View style={[Styles.height24, Styles.marginTop4]}>
                {
                    props.error && props.error.length != 0 &&
                    <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorRed]}
                        numberOfLines={1}>
                        {(validInput) ? error : '* ' + error}
                    </Text>
                }
            </View>
        </View>
    );
}

