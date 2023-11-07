

/* File : notification.js
 * Description : notification card for the app
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, SectionList, Image } from 'react-native';

// manual import 
import { Styles, CONSTANTS } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { EmptyScreen } from '../EmptyScreen';



export default function NotificationCard(props) {

    // useState variables`
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
        // console.log('data from card', JSON.stringify(props.data));
    }, [props.data]);


    function _handleNotification(selected_notification) {
        props.onPress(selected_notification);
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <SectionList
                sections={data}
                keyExtractor={(item, index) => index}
                style={[Styles.flexOne]}
                contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom56]}
                renderItem={({ item, index, section }) => (
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleNotification(item)}>
                        <View style={[Styles.row, Styles.backgroundColorSmokeWhite, Styles.padding16, Styles.borderColorLightGrey, (index != (section.data.length - 1)) && Styles.borderBottomWidth1,
                        (index === 0) ? [Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]
                            : (index === (section.data.length - 1)) ? [Styles.borderBottomLeftRadius16, Styles.borderBottomRightRadius16]
                                : null
                        ]}>


                            <Image source={{ uri: item.image }}
                                resizeMode='contain'
                                style={[Styles.heightWidth42]} />
                            <View style={[Styles.marginLeft8]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.paddingBottom4]}>
                                    {item.title}
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight15, Styles.colorLightBlack, Styles.width242]}>
                                    {item.message}
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
                renderSectionHeader={({ section: { title } }, index) => (
                    <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.colorBlack, Styles.paddingVertical16]}>
                        {/* {console.log(' renderSectionHeader::=>', title)} */}
                        {title}
                    </Text>
                )}
                ListEmptyComponent={() => {
                    return (
                        <View style={[Styles.alignItemsCenter, Styles.paddingTop156]}>
                            <EmptyScreen
                                image={require("../../../Assets/images/empty_screen.png")}
                                title={"No result found !"}
                                message={"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s"} />
                        </View>
                    )
                }}
            />

        </SafeAreaView>
    )
}