/*
 *   File : tab.js
 *   Author URI : https://evoqins.com
 *   Description : Custom tab header
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef, memo, Fragment } from 'react';
import { View, FlatList, Text, TouchableOpacity, ScrollView } from 'react-native';

// manual import
import { Styles, CONSTANTS } from '../../../Theme';

export default memo(CustomTab);
function CustomTab(props) {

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
        <Fragment>
            {
                (props.type === 2) ?
                    <View style={[Styles.row, Styles.marginBottom14, Styles.paddingTop12, Styles.alignItemsCenter]}>
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}>
                            {
                                tabData.map((item, index) => {
                                    return (
                                        <View key={index}
                                            style={[Styles.flexOne]}>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                disabled={selectedTab == item.id}
                                                style={[Styles.center, Styles.paddingHorizontal16]}
                                                hitSlop={{ top: CONSTANTS.Width16, bottom: CONSTANTS.Width16 }}
                                                onPress={() => _onPressTab(item.id)}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight22, (item.id != selectedTab) ? Styles.colorDarkishGrey : Styles.colorBlue]}>
                                                    {item.label}
                                                </Text>
                                            </TouchableOpacity>

                                            {
                                                (item.id == selectedTab) &&
                                                <View style={[Styles.backgroundColorBlue, Styles.fullWidth, Styles.height2, Styles.borderRadius15]} />
                                            }
                                        </View>
                                    )
                                })
                            }
                        </ScrollView>
                    </View>
                    :
                    <View style={[Styles.fullWidth, Styles.height56, Styles.row, Styles.justifyFlexStart, Styles.marginBottom14, Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16, Styles.paddingHorizontal16, Styles.alignItemsCenter]}>
                        {
                            tabData.map((item, index) => {
                                return (
                                    <View key={index}
                                        style={[props.type != 2 && [Styles.marginRight24]]} >
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            disabled={selectedTab == item.id}
                                            style={[Styles.column, Styles.fullHeight, Styles.spaceBetween]}
                                            hitSlop={{ top: CONSTANTS.Width16, bottom: CONSTANTS.Width16 }}
                                            onPress={() => _onPressTab(item.id)}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight22, (item.id != selectedTab) ? Styles.colorDarkishGrey : Styles.colorBlue]}>
                                                {item.label}
                                            </Text>
                                            {
                                                (item.id == selectedTab) &&
                                                <View style={[Styles.backgroundColorBlue, Styles.fullWidth, Styles.height2, Styles.borderRadius15]} />
                                            }
                                        </TouchableOpacity>
                                    </View>
                                )
                            })
                        }
                    </View>
            }
        </Fragment>
    );
}



