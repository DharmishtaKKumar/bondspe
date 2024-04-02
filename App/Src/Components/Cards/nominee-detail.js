/*
    File: nominee-detail.js
    Description:  nominee detail card screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { Text, View, KeyboardAvoidingView, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { _getAge } from '../../../Helper';

export default function NomineeDetailCard(props) {

    const [data, setData] = useState(props.data);

    
    return (
        <View style={[Styles.marginHorizontal16, Styles.marginTop16, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
            <View style={[Styles.row]}>
                <View style={[Styles.flexOne]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Nominee name
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                        {/* {item.name} */}
                    </Text>
                </View>
                <View style={[Styles.flexOne]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Relation
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                        {/* {item.relation} */}
                    </Text>
                </View>
            </View>
            <View style={[Styles.row, Styles.paddingTop16]}>
                <View style={[Styles.flexOne]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Allocation
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                        {/* {item.allocation} */}
                    </Text>
                </View>
                <View style={[Styles.column, Styles.flexOne]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Date of birth
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                        {/* {item.dateOfBirth} */}
                    </Text>
                </View>
            </View>
        </View>
    )
}