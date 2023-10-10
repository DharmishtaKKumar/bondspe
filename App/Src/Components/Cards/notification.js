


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



export default function NotificationCard(props) {

    // useState variables`
    const [data, setData] = useState([]);``

    useEffect(() => {
        setData(props.data)
        // console.log('this is data::=>', JSON.stringify(props.data));
    }, [props.data]);


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            <SectionList
                sections={data}
                keyExtractor={(item, index) => index}
                contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom56]}
                renderItem={({ item, index, section }) => (
                    <View style={[Styles.row, Styles.backgroundColorSmokeWhite, Styles.padding16, Styles.borderColorLightGrey, (index != (section.data.length - 1)) && Styles.borderBottomWidth1,
                                (index === 0) ? [Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16] 
                                :   (index === (section.data.length - 1)) ? [Styles.borderBottomLeftRadius16, Styles.borderBottomRightRadius16]
                                :   null
                            ]}>
                        <Image source={item.image}
                            resizeMode='contain'
                            style={[Styles.heightWidth42]} />
                        <View style={[Styles.marginLeft8]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.colorBlack, Styles.paddingBottom4]}>
                                {item.title}
                                {/* {console.log('item ::=>',)} */}
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight15, Styles.colorLightBlack, Styles.width242]}>
                                {item.description}
                            </Text>
                        </View>

                    </View>
                )}
                renderSectionHeader={({ section: { title } },index) => (
                    <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.colorBlack, Styles.paddingVertical16]}>
                        {/* {console.log(' renderSectionHeader::=>', title)} */}
                        {title}
                    </Text>
                )}
            />

        </SafeAreaView>
    )
}