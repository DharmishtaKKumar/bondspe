/*
 * File : basket-info.js
 * Description: basket-info modal
 * Auth url:https://evoqins.com
 * Integration: react-native-toast-message
 * Version:V1.1
 */

import React, { useState } from 'react';
import { View, Text, Modal, TouchableWithoutFeedback, FlatList, TouchableOpacity } from 'react-native';
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { FundAllocationCard } from '../Cards';
import { toastConfig } from '../../../Navigator/route';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BasketInfoModal(props) {

    // useState variable
    const [show, setShow] = useState(props.show);
    const [data, setData] = useState(props.data);

    // initial set data
    useState(() => {
        setData(props.data);
    }, [props.data]);

    // handle onclose modal
    function _onClose() {
        props.onClose();
    }

    // INLINE COMPONENT 
    function Detail(props) {
        return (
            <View>
                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingTop16]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorBlack]}>
                        {props.title}
                    </Text>
                    {(props.index == 0) &&
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                            onPress={_onClose}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </TouchableOpacity>

                    }
                </View>

                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkishGrey, Styles.marginTop16]}>
                    {props.description}
                </Text>
            </View>
        )
    }

    return (
        <Modal
            animationType={"fade"}
            transparent={true}
            visible={show}>

            <TouchableWithoutFeedback onPress={_onClose}>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            <SafeAreaView style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.paddingTop16]}>

                    {/* modal title and close button  */}

                    <FlatList data={data}
                        bounces={false}
                        showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}
                        keyboardShouldPersistTaps={'always'}
                        horizontal={false}
                        overScrollMode={'never'}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                <View>
                                    <Detail index={index}
                                        title={item.title}
                                        description={item.description} />
                                    {
                                        (item.allocation != null) &&
                                        < View style={[Styles.paddingTop16]}>
                                            <FundAllocationCard data={item.allocation}
                                                type={3}
                                                enableHorizontalMargin={false} />
                                        </View>
                                    }
                                </View>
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