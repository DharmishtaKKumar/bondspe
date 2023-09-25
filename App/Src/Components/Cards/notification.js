


/* File : notification.js
 * Description : notification screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, SectionList, Image } from 'react-native';

// manual import 
import { Styles, CONSTANTS } from '../../../Theme';
import { CustomHeader } from '../../../Navigator/Tab';


export default function NotificationCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        console.log('this is data::=>', props.data.length);
    }, [props.data]);


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <SectionList
                sections={data}
                keyExtractor={(item, index) => item + index}
                contentContainerStyle={[Styles.paddingHorizontal16,]}
                renderItem={({ item }) => (
                    <View style={[Styles.borderRadius16, Styles.backgroundColorSmokeWhite]} >
                        <View style={[Styles.row, Styles.padding16]}>
                            <Image source={item.image}
                                resizeMode='contain'
                                style={[Styles.heightWidth42]} />
                            <View style={[Styles.marginLeft8]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.paddingBottom4]}>
                                    {item.title}
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight15, Styles.colorLightBlack, Styles.width242]}>
                                    {item.description}
                                </Text>
                            </View>
                        </View>
                    </View>
                )}
                renderSectionHeader={({ section: { title } }) => (
                    <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.colorBlack, Styles.paddingVertical16]}>
                        {title}
                    </Text>
                )}
            />

        </SafeAreaView>
    )
}