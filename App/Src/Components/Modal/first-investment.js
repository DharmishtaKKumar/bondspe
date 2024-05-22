
/* 
    File: first-investment.js
    Description: first investment modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, Image, ScrollView, FlatList } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { toFormData } from "axios";
import { PrimaryButton, SecondaryButton } from "../Button";



export default function FirstInvestmentModal(props) {

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [data, setData] = useState(props.basketData);

    useEffect(() => {
        setData(props.basketData);
    }, [props.basketData]);

    // handling go back
    const _goBack = () => {
        props.onClose();
    }

    // handle basket navigation
    function _handleBasketNavigation(data) {
        console.log('dcbdnkcmsd,c', data);
        // navigation.navigate('detail', { data: data });
    }


    const _handleInvestNow = () => {

    }

    const _handleExploreFund = () => {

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

            <View style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopRightRadius24, Styles.borderTopLeftRadius24]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                        <View style={[Styles.paddingTop16, Styles.paddingBottom8]}>
                            <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                Let’s start your first investment
                            </Text>
                        </View>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack(true)}
                            style={[Styles.borderRadius16, Styles.row, Styles.paddingLeft2]}>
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
                                    console.log('item,,,', item);
                                    return (
                                        <View style={[Styles.borderRadius16, Styles.marginTop12, Styles.paddingVertical16, Styles.marginHorizontal16, { backgroundColor: item.color }]}>
                                            <View style={[Styles.row, Styles.paddingHorizontal24, Styles.alignItemsCenter]}>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.paddingRight16]}
                                                    onPress={() => { _handleBasketNavigation(item) }} >

                                                    <Icon name={'radio'}
                                                        color={COLORS.WHITE}
                                                        size={CONSTANTS.Width24} />
                                                </TouchableOpacity>
                                                <View style={[Styles.heightWidth38, Styles.borderRadius38, Styles.backgroundColorBlur]}>
                                                    <Image source={{ uri: item.icon }}
                                                        resizeMode='contain'
                                                        style={[Styles.flexOne, Styles.center]} />
                                                </View>
                                                <View style={[Styles.paddingLeft24]}>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite, Styles.marginTop4]}>
                                                        {item.short_name}
                                                    </Text>
                                                    <View style={[Styles.row, Styles.Width126marginTop4, Styles.spaceBetween, Styles.alignItemsCenter]}>
                                                        <View>
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>
                                                                Avg returns: {''}
                                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight20, Styles.colorDarkGreen]}>
                                                                    {item.returns.returns_percentage_text}
                                                                </Text>
                                                            </Text>
                                                        </View>
                                                    </View>
                                                </View>
                                            </View>
                                        </View>
                                    )
                                }} />

                        </View>

                        <View style={[Styles.paddingTop32, Styles.paddingHorizontal16]}>
                            <View style={[Styles.paddingBottom16]}>
                                <PrimaryButton label={'Invest now'}
                                    isDisabled={false}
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
            </View>
        </Modal>
    )
}