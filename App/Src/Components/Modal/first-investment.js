/* 
    File: first-investment.js
    Description: first investment modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, Image, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackActions } from '@react-navigation/native';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FirstInvestmentModal(props) {

    //useNavigation variable
    const navigation = useNavigation();

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [data, setData] = useState(props.basketData);
    const [selectedBasketId, setSelectedBasketId] = useState(null);
    const [selectedData, setSelectedData] = useState({});

    useEffect(() => {
        setData(props.basketData);
        setSelectedBasketId(props.basketData.basket[0].basket_id);
        setSelectedData(props.basketData.basket[0]);
    }, [props.basketData]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handle basket navigation
    function _handleBasketNavigation(data) {
        setSelectedBasketId(data.basket_id);
        setSelectedData(data);
    }

    //Function - to handle the invest now
    const _handleInvestNow = () => {
        navigation.dispatch(StackActions.popToTop());
        navigation.navigate('detail', { data: selectedData });
        setVisible(false);
    }

    //Function - to handle the explore fund
    const _handleExploreFund = () => {
        navigation.dispatch(StackActions.popToTop());
        navigation.navigate('explorefund');
        setVisible(false);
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

            <SafeAreaView style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8, Styles.width290]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                Let’s start your first investment
                            </Text>
                        </View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack(true)}
                            style={[Styles.borderRadius16, Styles.row, Styles.marginRikght24]}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.colorBlack, Styles.borderRadius20, Styles.padding6]} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}
                        scrollEnabled={true}
                        bounces={false}
                        overScrollMode={'never'}>

                        <View style={[Styles.paddingTop16, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                Basket configuration is based on different investment preferences. Please select your preferences and proceed.
                            </Text>
                        </View>


                        <View>
                            <FlatList data={data.basket}
                                keyExtractor={(item, i) => `key-${i}`}
                                contentContainerStyle={[Styles.flexOne]}
                                renderItem={({ item, index }) => {
                                    return (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.borderRadius16, Styles.marginTop12, Styles.paddingVertical16, Styles.marginHorizontal16, { backgroundColor: item.color }]}
                                            onPress={() => { _handleBasketNavigation(item) }} >
                                            <View style={[Styles.row, Styles.paddingHorizontal24, Styles.alignItemsCenter]}>

                                                <Icon name={(selectedBasketId == item.basket_id) ? 'active-radio' : 'radio'}
                                                    color={COLORS.WHITE}
                                                    size={CONSTANTS.Width24}
                                                    style={[Styles.paddingRight16]} />

                                                <View style={[Styles.heightWidth38, Styles.borderRadius38, Styles.backgroundColorBlur]}>
                                                    <Image source={{ uri: item.icon }}
                                                        resizeMode='contain'
                                                        style={[Styles.flexOne, Styles.center]} />
                                                </View>
                                                <View style={[Styles.paddingLeft24]}>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite, Styles.marginTop4]}>
                                                        {item.name}
                                                    </Text>
                                                    <View style={[Styles.row, Styles.Width126marginTop4, Styles.spaceBetween, Styles.alignItemsCenter]}>
                                                        <View>
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                                                1Y returns: {''}
                                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight20, Styles.colorDarkGreen]}>
                                                                    {item.returns.returns_percentage_text}
                                                                </Text>
                                                            </Text>
                                                        </View>
                                                    </View>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                    )
                                }} />

                        </View>

                        <View style={[Styles.paddingTop32, Styles.paddingHorizontal16]}>
                            <View style={[Styles.paddingBottom16]}>
                                <PrimaryButton label={'Invest now'}
                                    isDisabled={(selectedBasketId != null) ? false : true}
                                    onPress={() => _handleInvestNow()} />
                            </View>
                            <View style={[Styles.paddingBottom38]}>
                                <SecondaryButton label={'Skip and explore funds'}
                                    isDisabled={false}
                                    onPress={() => _handleExploreFund()} />
                            </View>
                        </View>


                    </ScrollView>
                </View>
            </SafeAreaView>
        </Modal>
    )
}