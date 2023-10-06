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

    // usestate variables
    const [tabData, setTabData] = useState(props.data);
    const [selectedTab, setSelectedTab] = useState(props.data[0].id);


    useEffect(() => {
        setTabData(props.data);
    }, [props.data]);


    // selected tab callback
    useEffect(() => {
        setSelectedTab(props.selectedTab != undefined ? props.selectedTab : props.data[0].id);
    }, [props.selectedTab])

    // useEffect(() => {
    //     if (props.selectedTab == null) {
    //         setSelectedTab(null);
    //     } else {
    //         setSelectedTab(props.selectedTab != undefined ? props.selectedTab : props.data[0].id);
    //     }
    // }, [props.selectedTab]);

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
                keyExtractor={(item, i) => `key-${i}`}
                overScrollMode={'never'}
                contentContainerStyle={props.type == 2 && [Styles.flexOne, Styles.spaceAround]}
                style={[Styles.paddingHorizontal16, Styles.paddingTop16, Styles.zIndexTwo]}
                renderItem={({ item, index }) => {
                    return (
                        <View key={index}
                            style={[Styles.marginRight32]}
                        // style={props.type == 1 ? [Styles.rowCenter] : [Styles.marginRight32]}
                        // style={props.type == 2 ? [Styles.center] : [Styles.marginRight24]}
                        >

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                disabled={selectedTab == item.id}
                                style={(props.type == 1) && [Styles.marginBottom12]}
                                hitSlop={{ top: CONSTANTS.Width16, bottom: CONSTANTS.Width16 }}
                                onPress={() => _onPressTab(item.id)}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight21, (item.id != selectedTab) ? Styles.colorDarkishGrey : Styles.colorBlue]}>
                                    {item.label}
                                </Text>
                            </TouchableOpacity>

                            {
                                (item.id == selectedTab) &&
                                <View style={[Styles.backgroundColorBlue, Styles.height32, Styles.fullWidth, Styles.borderRadius15, props.type == 1 ? [Styles.marginBottom16] : props.type==3 ? [Styles.margin]: [Styles.marginVertical16,]]} />
                                // <View style={[ Styles.backgroundColorFireBrick, Styles.paddingTop8, Styles.marginVertical16]}/>
                            }

                        </View>
                    )
                }}
            /> */}

            {/* <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, props.type == 3 ? {top:16}: { top: -5 },]} /> */}
            <FlatList data={tabData}
                showsHorizontalScrollIndicator={false}
                ref={ref}
                horizontal={true}
                numColumns={0}
                keyExtractor={(item, i) => `key-${i}`}
                overScrollMode={'never'}
                contentContainerStyle={props.spaceAround == true && [Styles.flexOne, Styles.spaceAround]}
                style={[Styles.paddingHorizontal16, Styles.paddingTop16, Styles.zIndexTwo]}
                renderItem={({ item, index }) => {
                    return (
                        <View key={index}
                            style={props.type == 2 ? [Styles.center] : [Styles.marginRight24]}

                        >
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                disabled={selectedTab == item.id}
                                hitSlop={{ top: CONSTANTS.Width16, bottom: CONSTANTS.Width16 }}
                                onPress={() => _onPressTab(item.id)}>
                                <Text style={[props.type == 1 ? [Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight16, Styles.marginBottom12] : [Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight22, Styles.marginBottom14], (item.id != selectedTab) ? Styles.colorDarkishGrey : Styles.colorBlue]}>
                                    {item.label}
                                </Text>
                            </TouchableOpacity>
                            {
                                (item.id == selectedTab) &&
                                <View style={[Styles.backgroundColorBlue, Styles.fullWidth, (props.type == 1) ? [Styles.height12, Styles.borderRadius4] : [Styles.height2, Styles.borderRadius15]]} />
                            }
                        </View>
                    )
                }} />
            <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, { top: -1.2 }]}></View>
        </Fragment>
    );
}



