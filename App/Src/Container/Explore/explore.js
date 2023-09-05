/* File : explore.js
 * Description :  explore screen
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, {useState} from "react";
import { View, Text, SafeAreaView, TouchableOpacity } from "react-native";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { Statusbar } from '../../Components/Banner';
import { Header, SearchInput } from "../../Components/FormElement";
import { SectionTitle } from "../../Components/FormElement";

export default function Explore() {

    const [searchQuery, setSearchQuery] = useState(null);

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <Header title={'Explore funds'} />

            {/* <View style={[Styles.paddingHorizontal16]}>
                <SearchInput />
            </View> */}

            <View style={[Styles.paddingBottom16,Styles.position, Styles.marginTop40, Styles.paddingHorizontal16, Styles.position]}>
                <View style={[Styles.paddingBottom16]}>
                    <SearchInput value={searchQuery}
                        onChange={(val) => setSearchQuery(val)} />
                </View>
            </View>


            <View style={[Styles.row, Styles.paddingTop35]}>
                <View style={[Styles.borderRadius16, Styles.backgroundColorDarkGrey]}>
                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorDarshishGrey, Styles.lineHeight24]}>
                        Filter
                    </Text>
                </View>
            </View>

        </SafeAreaView>

    )
}