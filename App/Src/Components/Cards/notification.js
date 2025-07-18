/* File : notification.js
 * Description : notification card for the app
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useState, useEffect, Fragment } from 'react';
import { View, Text, SectionList, Image } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';

// manual import 
import { Styles, CONSTANTS } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { EmptyScreen } from '../EmptyScreen';
import { ActivityIndicators } from "../../Components/Activity-Indicator";

export default function NotificationCard(props) {

    // useState variables`
    const [data, setData] = useState([]);
    const [footerLoader, setFooterLoaderStatus] = useState(props.footerLoading);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    useEffect(() => {
        setFooterLoaderStatus(props.footerLoading);
    }, [props.footerLoading]);

    function _handleNotification(selected_notification) {
        props.onPress(selected_notification);
    };

    // handle pagination 
    function _handlePagination() {
        props.onReachedEnd();
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <SectionList bounces={false}
                overScrollMode={'never'}
                showsVerticalScrollIndicator={false}
                sections={data}
                keyExtractor={(item, index) => index}
                style={[Styles.flexOne]}
                contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom56]}
                onEndReachedThreshold={0.01}
                onEndReached={() => {
                    _handlePagination();
                }}
                renderItem={({ item, index, section }) => (
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleNotification(item)}>
                        <View style={[Styles.row, Styles.backgroundColorSmokeWhite, Styles.padding16, Styles.borderColorLightGrey, (index != (section.data.length - 1)) && Styles.borderBottomWidth1,
                        (index === 0) ? [Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]
                            : (index === (section.data.length - 1)) ? [Styles.borderBottomLeftRadius16, Styles.borderBottomRightRadius16]
                                : null
                        ]}>

                            <View style={[Styles.heightWidth42, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                <Image source={{ uri: item.image }}
                                    resizeMode='contain'
                                    style={[Styles.heightWidth22]} />
                            </View>

                            <View style={[Styles.marginLeft8]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.paddingBottom4]}>
                                    {item.title}
                                </Text>
                                <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.colorLightBlack, Styles.interRegular, Styles.width242]}>
                                    {item.message}
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
                renderSectionHeader={({ section: { title } }, index) => (
                    <View style={[Styles.backgroundColorWhite]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.colorBlack, Styles.paddingVertical16]}>
                            {title}
                        </Text>
                    </View>
                )}
                ListEmptyComponent={() => {
                    return (
                        <View style={[Styles.alignItemsCenter, Styles.paddingTop156, Styles.marginTop32]}>
                            <EmptyScreen
                                image={require("../../../Assets/images/empty_screen.png")}
                                title={"No result found"}
                                message={"You have no notifications"} />
                        </View>
                    )
                }}
                ListFooterComponent={() => {
                    return (
                        <Fragment>
                            {
                                (footerLoader == true) &&
                                <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                    <ActivityIndicators />
                                </View>
                            }
                        </Fragment>
                    )
                }}
            />

        </SafeAreaView>
    )
}