/*
 *   File : tab-v2.js
 *   Author URI : https://evoqins.com
 *   Description : Custom tab header v2
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef, memo, Fragment } from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';

// manual import
import { Styles, CONSTANTS } from '../../../Theme';

export default memo(CustomTabV2);
function CustomTabV2(props) {

    // theme and ref variables
    const ref = useRef();

    // useState variables
    const [tabData, setTabData] = useState(props.data);
    const [selectedTab, setSelectedTab] = useState(props.data[0].id);

    useEffect(() => {
        setTabData(props.data);
    }, [props.data]);

    // selected tab callback
    useEffect(() => {
        setSelectedTab(props.selectedTab != undefined ? props.selectedTab : props.data[0].id);
    }, [props.selectedTab])

    // on press tab
    function _onPressTab(id) {
        setSelectedTab(id);
        props.onPress(id);
    }

    return (
        <View style={[Styles.fullWidth, Styles.height56, Styles.row, Styles.justifyFlexStart, Styles.marginBottom14, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.alignItemsCenter]}>

            {
                tabData.map((item, index) => {
                    let is_selected = item.id == selectedTab;
                    return (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            key={index}
                            disabled={selectedTab == item.id}
                            style={[Styles.marginRight8, props.type == 2 ? [Styles.paddingVertical8, Styles.paddingHorizontal16, Styles.borderRadius8, { backgroundColor: '#E7ECFF' }] : [Styles.paddingVertical6, Styles.paddingHorizontal12, Styles.borderRadius16], is_selected ? [props.type == 2 ? [Styles.borderWidth2, Styles.borderColorBlue] : Styles.backgroundColorBlue] : [Styles.borderWidth1, { borderColor: '#CFD0D0' }]]}
                            hitSlop={{ top: CONSTANTS.Width16, bottom: CONSTANTS.Width16 }}
                            onPress={() => _onPressTab(item.id)}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, is_selected ? [Styles.colorWhite] : [{ color: '#262626' }], props.type == 2 && [{ color: '#1D1B20' }]]}>
                                {item.label}
                            </Text>
                        </TouchableOpacity>
                    )
                })
            }
        </View>
    );
}



