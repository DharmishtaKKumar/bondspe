
/**
 * File : basket-info.js
 * Description: basket-info modal
 * Auth url:https://evoqins.com
 * Integration:NA
 * Version:V1.1
 */

import React, { Fragment, useState } from 'react';
import { View, Text, Modal, TouchableWithoutFeedback } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';


export default function BasketInfoModal(props) {

    // useState variable
    const [show, setShow] = useState(props.show);

    // handle onclose modal
    function _onClose() {
        props.onClose();
    }

    // INLINE COMPONENT 
    function Detail(props) {
        return (
            <Fragment>
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorBlack, Styles.marginTop16]}>
                    {props.title}
                </Text>

                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkishGrey, Styles.marginTop16]}>
                    {props.description}
                </Text>
            </Fragment>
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

            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16, Styles.paddingHorizontal16,Styles.paddingBottom16]}>

                    {/* modal title and close button  */}
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.paddingTop16]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorBlack]}>
                            Why Invest in Smart Beta?
                        </Text>
                        <View style={[Styles.heightWidth34, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}>
                            <Icon name={'close'}
                                onPress={_onClose}
                                size={CONSTANTS.Width20}
                                color={COLORS.BLACK} />
                        </View>
                    </View>

                    {/* description  */}
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorDarkishGrey, Styles.marginTop16]}>
                        These strategies can be used to manage risk.
                        For example, low-volatility smart beta funds
                        can provide a more stable investment
                        experience, which may be appealing to
                        risk-averse investors.
                    </Text>

                    <Detail title={'More benefits than the benchmark?'}
                        description={'These strategies can be used to manage risk. For example, low-volatility smart beta funds can provide a more stable investment experience, which may be appealing to risk-averse investors.'} />

                    <Detail title={'Why Index funds?'}
                        description={'These strategies can be used to manage risk.For example. chart will show more details'} />

                </View>

            </View>

        </Modal>
    )
}