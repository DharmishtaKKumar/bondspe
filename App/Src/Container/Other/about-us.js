/* File : about-us.js
 * Description : about-us file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native
 * Version : v1.1
*/

import React from "react";
import { View, Text, ScrollView, Image, FlatList, Linking, TouchableOpacity } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import { SectionTitle } from "../../Components/FormElement";

// team data
// const TEAM_DATA = [
//     {
//         id: 1,
//         name: 'Ishank Jay',
//         post: 'Founder & CEO',
//         image: require('../../../Assets/images/ceo.png')
//     },
//     {
//         id: 2,
//         name: 'Ananya',
//         post: 'CMO',
//         image: require('../../../Assets/images/cmo.png')
//     },
//     {
//         id: 3,
//         name: 'Laksh Raj',
//         post: 'Head of sales',
//         image: require('../../../Assets/images/hos.png')
//     },
//     {
//         id: 4,
//         name: 'Ishank Jay',
//         post: 'Founder & CEO',
//         image: require('../../../Assets/images/ceo.png')
//     },
// ];

export default function AboutUs() {

    //useNavigation variable
    const navigation = useNavigation();

    // handle refer friend
    function _handleReferFriend() {
        navigation.navigate('refer');
    }

    //Function to handle the feedback
    async function _handleFeedback() {
        let url = 'mailto:feedbacks@indexfundsahai.com';
        await Linking.openURL(url);
        // try {
        //     let supported = await Linking.canOpenURL(url);
        //     console.log('supported |', supported);
        //     if (supported == true) {
        //         await Linking.openURL(url);
        //     }
        // } catch (error) {
        //     console.log('error |', error);
        // }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />


            {/* custom header */}
            <CustomHeader type={1}
                label={"About us"} />


            <ScrollView bounces={false}
                overScrollMode={'never'}
                style={[Styles.flexOne]}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                showsVerticalScrollIndicator={false}>


                <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                    <Image source={require('../../../Assets/images/about_us.png')}
                        resizeMode='contain'
                        style={[Styles.width328, Styles.height177]} />

                    <View style={[Styles.paddingTop32]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight24, Styles.colorBlack]}>
                            Simplifying index fund{'\n'}investments for you!
                        </Text>
                    </View>

                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack,Styles.paddingTop8]}>
                        Index Funds Sahi Hai offers globally diversified portfolios using "Alpha-on-Index" methodologies. Their cutting-edge technology helps with disciplined rebalancing, intelligent asset allocation, and low-cost investment. They provide smart solutions to save funds for education, retirement, and emergencies with up to 30%* additional savings.
                    </Text>
                </View>

                {/* our vision */}
                <View style={[Styles.marginTop16]}>
                    <SectionTitle
                        title={"Our vision "} />
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack,
                    Styles.paddingHorizontal16, Styles.marginTopMinus8]}>
                        Provide exceptional and innovative investment solutions with high ethical standards. We are committed to delivering superior investment results and extraordinary client service.
                    </Text>
                </View>

                {/* our mission */}
                <View style={[Styles.marginTop16]}>
                    <SectionTitle
                        title={"Our mission"} />
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack,
                    Styles.paddingHorizontal16, Styles.marginTopMinus8]}>
                        To take a stand for all INDIANS, treat them fairly, and give them the best chance for investment success.
                    </Text>
                </View>

                {/* our team */}
                {/* <View style={[Styles.marginTop16]}>

                    <SectionTitle title={"Expert team "} />

                    <View>
                        <FlatList data={TEAM_DATA}
                            bounces={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            horizontal={true}
                            overScrollMode={'never'}
                            keyExtractor={(item, i) => `key-${i}`}
                            contentContainerStyle={[Styles.paddingHorizontal16]}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={[(TEAM_DATA.length - 1 != index) ? Styles.paddingRight8 : null]}>
                                        <Image source={item.image}
                                            resizeMode="contain"
                                            style={[Styles.width104, Styles.height100]} />
                                        <View style={[Styles.width104]}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorOrngoonGreen, Styles.paddingTop8]}>
                                                {item.name}
                                            </Text>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLightBlack]}>
                                                {item.post}
                                            </Text>
                                        </View>
                                    </View>
                                )
                            }} />
                    </View>
                </View> */}

                {/* invite friend card */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={_handleReferFriend}
                    style={[Styles.marginHorizontal16, Styles.paddingLeft16, Styles.borderRadius16, Styles.marginTop24, { backgroundColor: '#C1DAED' }]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineheight24, Styles.colorBlack, Styles.marginTop32]}>
                            Invite friends: Grow  {'\n'}together financially!
                        </Text>
                        <View>
                            <Image source={require('../../../Assets/images/invite_friend.png')}
                                style={[Styles.width118, Styles.height116, Styles.marginTopMinus14, Styles.marginRight4]}
                                resizeMode='contain' />
                        </View>
                    </View>

                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom24]}>
                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                            Refer now
                        </Text>
                        <Icon name={'back-arrow'}
                            size={CONSTANTS.Width8}
                            color={COLORS.BLACK}
                            style={[Styles.transForm180, Styles.marginLeft8]} />
                    </View>
                </TouchableOpacity>

                {/* send feedback */}
                <View style={[Styles.center, Styles.paddingVertical24]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorLightBlack]}>
                        Send your feedbacks at
                    </Text>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={_handleFeedback}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorBlue]}>
                            feedbacks@indexfundsahai.com
                        </Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView >

    )
}