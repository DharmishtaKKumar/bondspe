/*
 *   File : tab.js
 *   Author URI : https://evoqins.com
 *   Description : Custom tab header
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useState, useEffect, useRef, memo, Fragment } from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';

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
            {/* <FlatList data={tabData}
                showsHorizontalScrollIndicator={false}
                ref={ref}
                horizontal={true}
                numColumns={0}
                bounces={false}
                keyExtractor={(item, i) => `key-${i}`}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={props.spaceAround == true && [Styles.flexOne, Styles.spaceAround]} //tab which is aligned in center
                style={[Styles.paddingHorizontal16, Styles.paddingTop16, Styles.zIndexTwo]}
                renderItem={({ item, index }) => {
                    return (
                        <View key={index}
                            style={props.type != 2 && [Styles.marginRight24]}>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                disabled={selectedTab == item.id}
                                hitSlop={{ top: CONSTANTS.Width16, bottom: CONSTANTS.Width16 }}
                                onPress={() => _onPressTab(item.id)}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight22, Styles.marginBottom14, (item.id != selectedTab) ? Styles.colorDarkishGrey : Styles.colorBlue]}>
                                    {item.label}
                                </Text>
                            </TouchableOpacity>
                            {
                                (item.id == selectedTab) &&
                                <View style={[Styles.backgroundColorBlue, Styles.fullWidth, Styles.height2, Styles.borderRadius15]} />
                            }
                        </View>
                    )
                }} /> */}
            { 
                (props.type === 3) ?
                <View style={[Styles.fullWidth,  Styles.row, Styles.marginBottom14, Styles.paddingTop12, Styles.alignItemsCenter]}>

                    {
                        tabData.map((item, index) => {
                            return (
                                <View key={index}
                                    style={[Styles.flexOne]} >
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        disabled={selectedTab == item.id}
                                        style= {Styles.center}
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
            {/* line */}
            {/* <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, props.spaceAround == true ? { top: -17 } : { bottom: 36.2 }]}></View> */}
        </Fragment >
    );
}



