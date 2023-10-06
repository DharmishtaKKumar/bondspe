
/* File : support.js
 * Description : support file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { useState } from "react";
import { View, Text, SafeAreaView, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { TicketCard } from "../../Components/Cards";
import { Statusbar } from "../../Components/Banner";


SUPPORTTAB = [
    {
        id: 0,
        label: 'Create a ticket'
    },
    {
        id: 1,
        label: 'My tickets'
    },
];

const Tickets = [
    {
        id: 0,
        title: 'KYC',
        document: 'Documents , E- sign, PAN'
    },
    {
        id: 1,
        title: 'Indexfund account',
        document: 'Documents , E- sign, PAN'
    },
    {
        id: 2,
        title: 'Payments',
        document: 'Documents , E- sign, PAN'
    },
    {
        id: 3,
        title: 'Others',
        document: 'Documents , E- sign, PAN'
    }
];

const CARDTICKET = [
    {
        id: 1,
        title: 'Lorem ipsum dolor sit amet consectetur. Scelerisque odio vu',
        id: '2023456567',
        status: 'Open'
    },
    {
        id: 2,
        title: 'Issue with image uploading when i upload image by kyc setup.',
        id: '2023456567',
        status: 'Closed'
    }
];


export default function Support(props) {

    //navigation 
    const navigation = useNavigation();

    const [selectedTab, setSelectedTab] = useState(0);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTab(id);
    }

    const _handleTicket = (id) => {
        navigation.navigate('createTicket', {
            data: {
                title: Tickets[id].title,
            }
        })
        console.log('pressed')
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}>

            {/* status bar */}
            <Statusbar />

            {/* navigation bar */}
            <View style={[]}>
                <CustomHeader type={1}
                    label={"Support"} />
            </View>



            <View style={[]}>
                <View style={[Styles.flexGrowOne]}>
                    <CustomTab data={SUPPORTTAB}
                        selectedTab={selectedTab}
                        spaceAround={true}
                        onPress={_handleSelectTab} />
                </View>
                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}>

                    <View style={[Styles.paddingTop16]}>
                        {
                            selectedTab == 0 ?
                                <View>
                                    {
                                        Tickets.map((item, index) => {
                                            return (
                                                <View key={index}>
                                                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                                        <View style={[Styles.row, Styles.spaceBetween]}>
                                                            <View style={[Styles.column]}>
                                                                <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.title}
                                                                </Text>
                                                                <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorLightBlack]}>
                                                                    {item.document}
                                                                </Text>
                                                            </View>
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                onPress={() => _handleTicket(item.id)}>
                                                                <Icon name={'child-arrow'}
                                                                    color={COLORS.BLACK}
                                                                    size={CONSTANTS.Width24}
                                                                    style={[Styles.transForm270]} />
                                                            </TouchableOpacity>
                                                        </View>
                                                        < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />
                                                    </View>
                                                </View>
                                            )
                                        })
                                    }
                                </View>
                                :
                                <View>
                                    <FlatList data={CARDTICKET}
                                        bounces={false}
                                        showsHorizontalScrollIndicator={false}
                                        showsVerticalScrollIndicator={false}
                                        overScrollMode="never"
                                        keyExtractor={(item, i) => `key-${i}`}
                                        renderItem={({ item }) => {
                                            return (
                                                <View style={[Styles.flexOne]}>
                                                    <TicketCard data={item} />
                                                </View>
                                            )
                                        }} />
                                </View>

                        }
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    )
}