/* 
 * File : faq.js
 * Description : faq file
 *  Author URI : https://evoqins.com
 * Integrations : @react-navigation/native
 * Version : v1.1
*/

import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

//manual imports 
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { SectionTitle } from "../../Components/FormElement";
import { Statusbar } from "../../Components/Banner";
import { ChipList } from "../../Components/Chip";
import { CustomAccordion } from "../../Components/Accordion";

const SAMPLE_CHIP_DATA = [
    { id: null, name: 'All' },
    { id: 1, name: 'Account info' },
    { id: 2, name: 'Settings' },
    { id: 3, name: 'About app' },
];

export default function FAQ(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variable
    const [selectedChip, setSelectedChip] = useState(null);

    // Handle - select chip item
    const _handleChipSelection = (item) => {
        setSelectedChip(item.id);
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            edges= {['top', 'bottom']}>

            {/* status bar */}
            <Statusbar />

            {/* navigation bar */}
            <CustomHeader type={1}
                label={"FAQ"} />

            <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.paddingTop12]}>
                <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                    Categories
                </Text>
            </View>

            {/* chip-list card */}
            <View style={[Styles.marginBottom4]}> 
                <ChipList label={''}
                    data={SAMPLE_CHIP_DATA}
                    selected={selectedChip}
                    containerStyle={[Styles.fullWidth]}
                    onSelectItem={_handleChipSelection} />
            </View>

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}>
                    
                {/* accordion */}
                <View style={[Styles.marginTop16]}>
                    <CustomAccordion enableMarginHorizontal={true} />
                </View>
            </ScrollView>

        </SafeAreaView >
    )
}