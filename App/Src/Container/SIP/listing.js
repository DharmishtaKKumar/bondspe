
/* File : listing.js
 * Description : listing file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useState } from "react";
import { View, SafeAreaView, FlatList, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { CancelledSIPCard, ExecutedSIPCard, InvestedSipCard } from "../../Components/Cards";
import { Statusbar } from "../../Components/Banner";

// tab data
const TAB_DATA = [
    {
        id: 0,
        label: 'Active'
    },
    {
        id: 1,
        label: 'Executed'
    },
    {
        id: 2,
        label: 'Cancelled'
    },
];

// active data
const ACTIVE_DATA = [
    {
        id: 0,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: '06 Oct 23',
        sipdate: '06 Nov 23',
        amount: '17,000'
    },
    {
        id: 1,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: '16 Oct 23',
        sipdate: '06 Nov 23',
        amount: '27,000'
    },
    {
        id: 2,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: '26 Oct 23',
        sipdate: '16 Nov 23',
        amount: '37,000'
    },
    {
        id: 3,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        created: ' 06 Oct 23',
        sipdate: '26 Nov 23',
        amount: '47,000'
    },
    {
        id: 4,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        created: ' 06 Oct 23',
        sipdate: '26 JAN 23',
        amount: '47,000'
    },
    {
        id: 4,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        created: ' 06 Oct 23',
        sipdate: '26 FEB 23',
        amount: '47,000'
    },
]

// executed data
const EXECUTED_DATA = [
    {
        id: 0,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        amount: '62,230',
        date: '06 Nov 23',
        status: 'Success'
    },
    {
        id: 1,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        amount: '12,230',
        date: '26 Nov 23',
        status: 'Failed'
    },
    {
        id: 2,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        amount: '22,230',
        date: '16 Nov 23',
        status: 'Success'
    },
    {
        id: 3,
        image: require('../../../Assets/images/house_goal.png'),
        title: 'Life goal: Home',
        amount: '32,230',
        date: '16 Nov 23',
        status: 'Failed'
    },
    {
        id: 4,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        amount: '42,230',
        date: '26 Nov 23',
        status: 'Success'
    },

];


// cancelled data
const CANCELLED_DATA = [
    {
        id: 0,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: ' 06 Oct 23',
        sipdate: '15th of every month',
        amount: '17,000',
        cancelledon: '09 Nov 23'
    },
    {
        id: 1,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: ' 16 Oct 23',
        sipdate: '15th of every month',
        amount: '27,000',
        cancelledon: '10 Nov 23'
    },
    {
        id: 2,
        type: 'GOAL',
        image: require('../../../Assets/images/house_goal.png'),
        title: 'HOUSE GOAL',
        created: ' 26 Oct 23',
        sipdate: '15th of every month',
        amount: '37,000',
        cancelledon: '19 Nov 23'
    },
    {
        id: 3,
        type: 'FUND',
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
        created: ' 16 Oct 23',
        sipdate: '15th of every month',
        amount: '47,000',
        cancelledon: '29 Nov 23'
    },
]
export default function Listing() {

    //navigation variables
    const navigation = useNavigation();

    // useState variable
    const [selectedTabs, setSelectedTabs] = useState(0);

    //handling the selection of tab
    const _handleSelectTab = (id) => {
        setSelectedTabs(id);
    }


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader
                type={1}
                label={"Manage SIP"} />

            {/* custom tab */}
            <View>
                <CustomTab data={TAB_DATA}
                    selectedTab={selectedTabs}
                    type={1}
                    onPress={_handleSelectTab} />
            </View>

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}>

                <View style={[Styles.paddingTop16, Styles.paddingBottom32]}>
                    {
                        (selectedTabs == 0 )?
                            <View>
                                <FlatList data={ACTIVE_DATA}
                                    bounces={false}
                                    showsHorizontalScrollIndicator={false}
                                    showsVerticalScrollIndicator={false}
                                    overScrollMode="never"
                                    keyExtractor={(item, i) => `key-${i}`}
                                    renderItem={({ item }) => {
                                        return (
                                            <InvestedSipCard data={item} />
                                        )
                                    }} />
                            </View>
                            :
                            (selectedTabs == 1) ?
                                <View>
                                    <FlatList data={EXECUTED_DATA}
                                        bounces={false}
                                        showsHorizontalScrollIndicator={false}
                                        showsVerticalScrollIndicator={false}
                                        overScrollMode="never"
                                        keyExtractor={(item, i) => `key-${i}`}
                                        renderItem={({ item }) => {
                                            return (
                                                <ExecutedSIPCard data={item} />
                                            )
                                        }} />
                                </View>
                                :
                                (selectedTabs == 2) ?
                                    <View>
                                        <FlatList data={CANCELLED_DATA}
                                            bounces={false}
                                            showsHorizontalScrollIndicator={false}
                                            showsVerticalScrollIndicator={false}
                                            overScrollMode="never"
                                            keyExtractor={(item, i) => `key-${i}`}
                                            renderItem={({ item }) => {
                                                return (
                                                    <CancelledSIPCard data={item} />
                                                )
                                            }} />
                                    </View>
                                    :
                                    null
                    }
                </View>
            </ScrollView>



        </SafeAreaView>
    )
}