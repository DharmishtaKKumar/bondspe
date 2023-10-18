

/* 
    File: relation.js
    Description: relation modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";
import { useSelector } from "react-redux";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";


// account proof data
const RELATION_DATA = [
    {
        id: 1,
        name: 'Daughter'
    },
    {
        id: 2,
        name: 'Father'
    },
    {
        id: 3,
        name: 'Mother'
    },
    {
        id: 4,
        name: 'Son'
    },
    {
        id: 5,
        name: 'Spouse'
    },
];

export default function Relation(props) {

    // useState variables
    const kycRelationshipList= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.kyc_relationship ? state.Reducer.USER_KYC_DATA.kyc_relationship : [] );
    const nomineeMinorRelationList= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.nominee_minor_relation ? state.Reducer.USER_KYC_DATA.nominee_minor_relation : [] );

    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [value, setValue] = useState('');
    const [modalVisible, setModalVisible] = useState(props.show);

    // initial select id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    //close modal
    const _onClose = () => {
        props.onClose();
    }

    // handle select item
    const _handleSelect = (item) => {
        props.onSelect(item.id, true, item.name);
        props.onClose();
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
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                            Bank account proof
                        </Text>
                        <Icon name={'close'}
                            onPress={() => _onClose()}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLACK}
                            style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.padding2, Styles.borderRadius38]} />
                    </View>

                    <FlatList data={(props.type === 2) ? nomineeMinorRelationList : kycRelationshipList}
                        vertical={true}
                        showsVerticalScrollIndicator={false}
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
            </View>
        </Modal>
    )
}