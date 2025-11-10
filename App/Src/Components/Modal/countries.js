/* 
    File: countries.js
    Description: countries selection modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Modal, Image, KeyboardAvoidingView, TouchableOpacity, FlatList, TextInput, Platform } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CountriesModal(props) {

    // reference variables
    const searchRef = useRef();

    // useState variables
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [countryCode, setCountryCode] = useState(props.countryCode);
    const [searchQuery, setSearchQuery] = useState('');
    const [modalVisible, setModalVisible] = useState(props.show);
    const [countriesList, setCountriesList] = useState(props.data);

    // initial set data 
    useEffect(() => {
        setModalVisible(props.show);
        setCountriesList(props.data);
    }, [props.show]);

    // initial select country code
    useEffect(() => {
        setCountryCode(props.countryCode);
    }, [props.countryCode]);

    //close modal
    const _onClose = () => {
        props.onClose();
    }

    // handle select item
    const _handleSelect = (item) => {
        props.onSelect(item);
        props.onClose();
    }

    // Function - handling countries search
    const _handleSearch = (val) => {
        setSearchQuery(val);
        if (val) {
            let filtered_list = props.data.filter((item) => item.country_name.toLowerCase().includes(val.toLowerCase()));
            setCountriesList(filtered_list);
        } else {
            setCountriesList(props.data);
        }
    }

    return (
        <Modal animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            style={[Styles.backgroundColorBlur]}
            onRequestClose={() => _onClose()}>

            <KeyboardAvoidingView style={[Styles.flexOne]}
                behavior={Platform.OS == 'ios' ? 'padding' : null}>

                {/* name of the  dropdown and list*/}
                <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.alignItemsCenter, Styles.backgroundColorBlur]}>
                    <View style={[Styles.fullWidth, Styles.height434, Styles.paddingHorizontal16, Styles.borderTopRightRadius16, Styles.borderTopLeftRadius16, Styles.backgroundColorWhite]}>

                        {/* heading */}
                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.paddingBottom16, Styles.marginVertical16, Styles.borderBottomWidth1, Styles.borderBottomColorGreenWhite]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                                Select your country
                            </Text>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                onPress={() => _onClose()}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width24}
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

                        <FlatList data={countriesList}
                            vertical={true}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item, i) => `key-${i}`}
                            bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={true}
                            renderItem={({ item, index }) => {

                                let is_selected = countryCode == item.country_code;
                                return (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingVertical10, Styles.borderBottomWidth1, Styles.borderBottomColorGreenWhite]}
                                        onPress={() => _handleSelect(item)}>
                                        <View style={[Styles.row, Styles.alignItemsCenter]}>

                                            {/* country flag */}
                                            <Image source={{ uri: item.flag_image }}
                                                resizeMode={'contain'}
                                                style={[Styles.Width32, Styles.height22, Styles.borderRadius4, , Styles.marginRight8]} />

                                            {/* country name */}
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight21, is_selected ? Styles.colorBlue : Styles.colorBlack]}
                                                numberOfLines={1}>
                                                {item.country_name}({item.country_dial_code})
                                            </Text>
                                        </View>

                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorBlack]}>
                                            {item.country_code}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            }} />
                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView>
        </Modal>
    )
}