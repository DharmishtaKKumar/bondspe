
/* 
 * File : faq.js
 * Description : faq file
 *  Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
*/

import React, { useState } from "react";
import { View, SafeAreaView, Text, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../../Navigator/Tab";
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

    const [selectedChip, setSelectedChip] = useState(null);

    // Handle - select chip item
    const _handleChipSelection = (item) => {
        setSelectedChip(item.id);
        console.log('selectedChip ||', item);
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* navigation bar */}
            <CustomHeader type={1}
                label={"FAQ"} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}>

                {/* title */}
                {/* <SectionTitle style={[Styles.marginTop4]}
                    bottom={8}
                    title={'Categories'} /> */}

                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.paddingTop12]}>
                    <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                        Categories
                    </Text>
                </View>

                {/* chip-list card */}
                <View>
                    <ChipList label={''}
                        data={SAMPLE_CHIP_DATA}
                        selected={selectedChip}
                        containerStyle={[Styles.fullWidth]}
                        onSelectItem={_handleChipSelection} />
                </View>

                {/* accordion */}
                <View style={[Styles.marginTop16]}>
                    <CustomAccordion enableMarginHorizontal={true} />
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}