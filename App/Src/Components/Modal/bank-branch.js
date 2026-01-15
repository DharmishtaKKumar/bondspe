/* 
    File: bank-branch.js
    Description: bank branch modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard, TouchableOpacity, FlatList } from "react-native";
import Toast from "react-native-toast-message";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { toastConfig } from "../../../Navigator/route";
import { SearchInput } from "../FormElement";
import { EmptyScreen } from "../EmptyScreen";
import { ActivityIndicators, IFSHIndicator } from "../Activity-Indicator";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BankBranch(props) {

    // useState variables
    const [loader, setLoader] = useState(false);
    const [data, setData] = useState(props.data);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [modalVisible, setModalVisible] = useState(props.show);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredData, setFilteredData] = useState(props.data);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);

    // keyboard event listener
    useEffect(() => {
        const keyboardWillShowListener = Keyboard.addListener("keyboardDidShow", (e) => {
            setKeyboardOffsetHeight(e.endCoordinates.height);
        });

        const keyboardWillHideListener = Keyboard.addListener("keyboardDidHide", () => {
            setKeyboardOffsetHeight(0);
        });

        return () => {
            keyboardWillHideListener.remove();
            keyboardWillShowListener.remove();
        };
    }, []);

    // initial data 
    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // initial selected id
    useEffect(() => {
        setSelectedId(props.selectedId);
    }, [props.selectedId]);

    useEffect(() => {
        filteredBranchData(searchQuery);
    }, [searchQuery])

    //close modal
    const _onClose = () => {
        props.onClose();
    }

    // handle selected item
    const _handleSelect = (item) => {
        Keyboard.dismiss();
        props.onSelect(true, item.ifsc, item.name);
        props.onClose();
    }

    //filtering the bank branch data
    function filteredBranchData(input) {
        const filterBranch = data?.filter(item =>
            item.name.toLowerCase().includes(input.toLowerCase())
        );
        setFilteredData(filterBranch);
        setLoader(false);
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

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne]}
                keyboardShouldPersistTaps={'always'}>

                {/* name of the  dropdown and list*/}
                <SafeAreaView style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.padding24, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.height393]}>

                        <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom16]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack, Styles.paddingTop4]}>
                                Branch name
                            </Text>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                onPress={_onClose}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>
                        </View>


                        <View style={[Styles.position, Styles.paddingHorizontal16, Styles.paddingTop16, Styles.marginTop40]}>
                            <View style={[Styles.paddingBottom16]}>
                                <SearchInput value={searchQuery}
                                    placeholder={'Search with branch name'}
                                    type={1}
                                    onChange={(query) => {
                                        setSearchQuery(query);
                                        setLoader(true);
                                    }}
                                />
                            </View>
                        </View>

                        {
                            (loader) ?
                                <View style={[Styles.flexGrowOne]}>
                                    {/* <ActivityIndicators /> */}
                                    <IFSHIndicator />
                                </View>
                                :
                                <FlatList data={filteredData}
                                    vertical={true}
                                    bounces={false}
                                    style={[Styles.marginTop64]}
                                    overScrollMode={'never'}
                                    showsVerticalScrollIndicator={false}
                                    keyboardShouldPersistTaps={'always'}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    renderItem={({ item, index }) => {
                                        return (
                                            //  selection of item
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.row, Styles.alignItemsCenter, Styles.paddingBottom14]}
                                                onPress={() => _handleSelect(item)}>

                                                <View style={[Styles.paddingTop6]}>
                                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.paddingHorizontal16, Styles.colorLiteLightGrey, Styles.poppinsMedium, Styles.paddingLeft32]}>
                                                        {item.name}
                                                    </Text>
                                                </View>

                                            </TouchableOpacity>
                                        )
                                    }}
                                    ListEmptyComponent={() => {
                                        return (
                                            <View style={[Styles.alignItemsCenter, Styles.paddingTop16]}>
                                                <EmptyScreen
                                                    image={require("../../../Assets/images/empty_screen.png")}
                                                    title={(searchQuery.length > 0) ? 'No result found' : 'Nothing in here'}
                                                    message='There is nothing to show right now ' />
                                            </View>
                                        )
                                    }} />
                        }

                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView>
            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}