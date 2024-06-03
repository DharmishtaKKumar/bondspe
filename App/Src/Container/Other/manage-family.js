/* File : manage-family.js
 * Description : manage family screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { Fragment, memo, useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, Platform, Image, ScrollView } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { FamilyCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";

const TAB_DATA = [
    {
        id: 0,
        label: 'Family members'
    }
];

const FAM_MEMBER_DATA = [
    {
        id: 1,
        name: 'Ann Jayden',
        joinedOn: '6 Oct 2023',
        current: '25,000',
        invested: '15,000',
        return: '32,000',
        returnSub: '16.03%',
        xirr: '11%'
    },
    {
        id: 2,
        name: 'Jayden',
        joinedOn: '8 Oct 2023',
        current: '35,000',
        invested: '25,000',
        return: '42,000',
        returnSub: '26.03%',
        xirr: '21%'
    },

]


export default function ManageFamily() {


    const navigation = useNavigation();

    // const [selectedTab, setSelectedTab] = useState(0);

    // const _handleSelectTab = (id) => {
    // }

    //handling add family member
    const _handleAddFamMember = () => {
        navigation.navigate('add-member');
    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* custom header */}
            <CustomHeader type={1}
                label={"Manage family"} />


            <View style={[ Styles.height72]}>
                <CustomTab data={TAB_DATA}
                    spaceAround={true}
                    // selectedTab={selectedTab}
                    // onPress={_handleSelectTab} 
                    />
            </View>


            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                style={[Styles.flexOne]}
                showsVerticalScrollIndicator={false}>
                <View style={[Styles.flexGrowOne, Styles.paddingTop16]}>

                    <FlatList data={FAM_MEMBER_DATA}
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
                                        message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                                </View>
                            )
                        }} />
                </View>

            </ScrollView>

            <View style={[Styles.marginTop16, Styles.paddingHorizontal16, Styles.marginBottom16]}>
                <PrimaryButton label={"Add family member"}
                    onPress={() => _handleAddFamMember()} />
            </View>

        </SafeAreaView>
    )
}