/* File : manage-family.js
 * Description : manage family screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { Fragment, memo, useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, Platform, Image, ScrollView } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import Toast from "react-native-toast-message";

import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { FamilyCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";

const TAB_DATA = [
    {
        id: 0,
        label: 'Family members'
    }
];


export default function ManageFamily() {

    //useNAavigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    const [apiLoading, setApiLoading] = useState(true);
    const [data, setData] = useState([]);

    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _getFamilyList();
        })
        return subscribe;
    }, [isFocused]);


    //handling add family member
    const _handleAddFamMember = () => {
        navigation.navigate('add-member');
    }

    // API - to get the family member list
    async function _getFamilyList() {
        let is_get = true;
        let api = 'family/get';
        let params = null;

        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                let family_data = response.data;
                setData(family_data);
                setApiLoading(false);
            } else {
                setData([]);
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            setApiLoading(false);
        }
    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* custom header */}
            <CustomHeader type={1}
                label={"Manage family"} />


            <View style={[Styles.height72]}>
                <CustomTab data={TAB_DATA}
                    spaceAround={true}
                // selectedTab={selectedTab}
                // onPress={_handleSelectTab} 
                />
            </View>
            {
                (apiLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicators color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                    :

                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        contentContainerStyle={Styles.flexGrowOne}
                        style={[Styles.flexOne]}
                        showsVerticalScrollIndicator={false}>

                        <View style={[Styles.flexGrowOne, Styles.paddingTop16]}>

                            <FlatList data={data}
                                bounces={false}
                                showsHorizontalScrollIndicator={false}
                                showsVerticalScrollIndicator={false}
                                style={[Styles.flexOne, Styles.paddingTop16]}
                                contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32]}
                                overScrollMode="never"
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item }) => {
                                    return (
                                        <FamilyCard data={item}
                                            type={1} />
                                    )
                                }}
                                ListEmptyComponent={() => {
                                    return (
                                        <View style={[Styles.flexOne]}>
                                            <EmptyScreen
                                                image={require("../../../Assets/images/empty-family.png")}
                                                title={"No family members added"}
                                                message={"It seems you didn’t added any family members. Start adding your first family member."} />
                                        </View>
                                    )
                                }} />
                        </View>

                    </ScrollView>
            }

            <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.marginBottom16]}>
                <PrimaryButton label={"Add family member"}
                    onPress={() => _handleAddFamMember()} />
            </View>

        </SafeAreaView>
    )
}