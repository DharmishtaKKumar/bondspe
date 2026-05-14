/* 
    File: country.js
    Description: country modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useRef, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList, TextInput } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Country(props) {

    // reference variables
    const searchRef = useRef();

    // useState variables
    const [data, setData] = useState(props.data);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [modalVisible, setModalVisible] = useState(props.show);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // initial data 
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // initial set selected id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    //close modal
    const _onClose = () => {
        props.onClose();
    }

    // handle selection
    const _handleSelect = (item) => {
        props.onSelect(item, true, item.name);
        props.onClose();
    }

    // Function - handling countries search
    const _handleSearch = (val) => {
        setSearchQuery(val);
        if (val) {
            let filtered_list = props.data.filter((item) => item.name.toLowerCase().includes(val.toLowerCase()));
            setData(filtered_list);
        } else {
            setData(props.data);
        }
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
            <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.paddingHorizontal24, Styles.paddingTop24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, { height: '85%'}]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                            Country
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={_onClose}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.rowCenter, Styles.fullWidth, Styles.height40, Styles.borderRadius12, Styles.paddingHorizontal16, Styles.borderWidth1, Styles.marginBottom16, isSearchFocused ? [Styles.borderColorBlue] : [Styles.borderColorGrey]]}>
                        <Icon name={'search-normal'}
                            size={CONSTANTS.Width16}
                            color={'#797979'} />

                        <TextInput style={[Styles.flexOne, Styles.height40, Styles.marginLeft8, Styles.fontSize12, Styles.poppinsRegular, Styles.colorBlack]}
                            allowFontScaling={false}
                            value={searchQuery}
                            ref={searchRef}
                            returnKeyType={'done'}
                            keyboardType={'default'}
                            placeholder={'Search by country name'}
                            selectionColor={COLORS.LAVENDER_GREY}
                            placeholderTextColor={COLORS.LAVENDER_GREY}
                            cursorColor={COLORS.PRIMARY_COLOR}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setIsSearchFocused(false)}
                            onSubmitEditing={() => searchRef.current.blur()}
                            onChangeText={(val) => _handleSearch(val)} />
                    </View>

                    <FlatList data={data}
                        vertical={true}
                        bounces={false}
                        overScrollMode={'never'}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps={true}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                //  selection of item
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