
/* 
    File: state.js
    Description: state modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";


// state data
const STATE = [
    {
        id: 1,
        name: 'Andhra Pradesh'
    },
    {
        id: 2,
        name: 'Arunachal Pradesh'
    },
    {
        id: 3,
        name: 'Assam'
    },
    {
        id: 4,
        name: 'Bihar'
    },
    {
        id: 5,
        name: 'Chhattisgarh'
    },
    {
        id: 6,
        name: 'Goa'
    },
    {
        id: 7,
        name: 'Gujarat'
    },
    {
        id: 8,
        name: 'Haryana'
    },
    {
        id: 9,
        name: 'Himachal Pradesh'
    },
];

export default function State(props) {


    // useState variables
    const [data, setData] = useState(props.data);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [modalVisible, setModalVisible] = useState(props.show);

    // initial data 
    useEffect(()=>{
        setData(props.data);
        console.log('this is state data  ::=>',props.data);
    },[props.data]);

    // initial selected id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);


    //close modal
    const _onClose = () => {
        props.onClose();
    }

    // handel selection 
    const _handleSelect = (item) => {
        props.onSelect(item, true, item.name);
        props.onClose();
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => _onClose()} >

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur,{maxHeight:'80%'}]}>
                <View style={[Styles.backgroundColorWhite, Styles.paddingHorizontal24,Styles.paddingTop24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                            {(props.type == 2) ? 'City' : 'State'}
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