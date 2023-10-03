
/* 
    File: occupation.js
    Description: occupation modal
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, TouchableOpacity, FlatList } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";


const OCCUPATION = [
    {
        id: 1,
        name: 'Private sector'
    },
    {
        id: 2,
        name: 'Public sector'
    },
    {
        id: 3,
        name: 'Business'
    },
    {
        id: 4,
        name: 'Professional'
    },
    {
        id: 5,
        name: 'Agriculturist'
    },
    {
        id: 6,
        name: 'Retired'
    },
    {
        id: 7,
        name: 'Housewife'
    },
    {
        id: 8,
        name: 'Student'
    },
    {
        id: 9,
        name: 'Forex dealer'
    },
];

export default function Occupation(props) {

    const [data, setData] = useState(OCCUPATION);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [placeholder, setPlaceholder] = useState(props.placeholder);
    const [value, setValue] = useState('');
    const [modalVisible, setModalVisible] = useState(props.show);

    useEffect(() => {
        setData(props.data);
        setSelectedId(props.selectedId);
        console.log('selectedid', selectedId)
        // console.log( props.name + ' ids |', props.selectedId);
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
        // console.log('selectedId', props.selectedId);
        // console.log('value', value);
    }, [props.selectedId, props.data]);


    //close modal
    const _onClose = () => {
        props.onClose();
    }

    const _handleSelect = (item) => {
        props.onSelect(item.id, true, item.name);
        props.onClose();
        console.log('seleted', item.id, item.name)
    }

    return (
        <Modal statusBarTranslucent
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => _onClose()}
        >

            <TouchableWithoutFeedback onPress={() => _onClose()}>
                <View style={[Styles.backgroundColorBlur, Styles.flexOne]} />
            </TouchableWithoutFeedback>

            {/* name of the  dropdown and list*/}
            <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                            Occupation
                        </Text>
                        <Icon name={'close'}
                            onPress={() => _onClose()}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLACK}
                            style={[Styles.backgroundColorTealishBlue, Styles.marginRight16, Styles.alignSelfCenter, Styles.padding2, Styles.borderRadius38]} />
                    </View>

                    <FlatList data={OCCUPATION}
                        vertical={true}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item, i) => `key-${i}`}
                        renderItem={({ item, index }) => {
                            return (
                                //  selection of item
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.alignItemsCenter, item.id == selectedId ? Styles.backgroundColorJungleGreen : Styles.backgroundColorWhite, Styles.paddingBottom14]}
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