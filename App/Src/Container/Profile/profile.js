
/* File : profile.js
 * Description : profile file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, SafeAreaView, KeyboardAvoidingView, TouchableOpacity, FlatList, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";

import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../../Navigator/Tab";
import { Statusbar } from "../../Components/Banner";
import { SectionTitle } from "../../Components/FormElement";
import { UpdatePhoneModal } from "../../Components/Cards";

export default function Profile() {

    const [updatePhoneModalVisible, setUpdatephoneModalVisible] = useState(false);

    const _handleUpdatePhoneModalVisible = (status) => {
        setUpdatephoneModalVisible(status);
    };


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* custom header */}
                    <CustomHeader type={1}
                        label={"Profile"} />

                    <View style={[Styles.paddingTop20]}>
                        <LinearGradient colors={['#E2E3FF', '#EADEFF']}
                            style={[Styles.borderRadius16, Styles.marginHorizontal16]}>
                            <View style={[Styles.paddingVertical16, Styles.paddingHorizontal16]}>
                                <View style={[Styles.row, Styles.alignItemsCenter]}>
                                    <Icon name={'user-profile'}
                                        size={CONSTANTS.Width32}
                                        color={COLORS.BLUE}
                                        style={[Styles.backgroundColorDarkBlue, Styles.paddingHorizontal12, Styles.borderRadius12, Styles.paddingVertical8]} />
                                    <View style={[Styles.column, Styles.paddingLeft8]}>
                                        <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                            Jayden Luca
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                            User Id: IFSH0101
                                        </Text>
                                    </View>
                                </View>

                                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop16]}>
                                    <View style={[Styles.column]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                            Date of birth
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            24 Dec 2000
                                        </Text>
                                    </View>

                                    <View style={[Styles.column]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                            Gender
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            Male
                                        </Text>
                                    </View>

                                    <View style={[Styles.column]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                            Marital status
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            Married
                                        </Text>
                                    </View>

                                </View>
                            </View>
                        </LinearGradient>

                        <View style={[Styles.paddingTop24]}>
                            <SectionTitle title={'Contact details'} />
                        </View>
                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16, Styles.marginHorizontal16]}>
                            <View style={[Styles.row, Styles.spaceBetween]}>
                                <View style={[Styles.row]}>
                                    <Icon
                                        name='mobile'
                                        style={[Styles.paddingTop4,]}
                                        size={CONSTANTS.Width18}
                                        color={COLORS.PRIMARY_COLOR}
                                    />
                                    <View style={[Styles.column, Styles.paddingLeft8]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            Phone number
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                            +91 9992 888 777
                                        </Text>
                                    </View>
                                </View>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.marginTop4]}
                                    onPress={() => _handleUpdatePhoneModalVisible(true)}>

                                    <View style={[Styles.column, Styles.paddingTop6]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                                            Edit
                                        </Text>
                                        <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                    </View>
                                </TouchableOpacity>
                            </View>


                            <View style={[Styles.row, Styles.paddingTop16]}>
                                <Icon
                                    name='sms'
                                    style={[Styles.paddingTop4]}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.PRIMARY_COLOR}
                                />
                                <View style={[Styles.column, Styles.paddingLeft8]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        Email address
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                        jaydenluca@gmail.com
                                    </Text>
                                </View>
                            </View>
                        </View>


                        <View style={[Styles.paddingTop24]}>
                            <SectionTitle title={'Other details'} />
                        </View>

                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16, Styles.marginHorizontal16]}>
                            <View style={[Styles.row]}>
                                <Icon
                                    name='pancard'
                                    style={[Styles.paddingTop4]}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.PRIMARY_COLOR}
                                />
                                <View style={[Styles.column, Styles.paddingLeft8]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        PAN card details
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                        ****076L
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.row, Styles.paddingTop16]}>
                                <Icon
                                    name='bank'
                                    style={[Styles.paddingTop4]}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.PRIMARY_COLOR}
                                />
                                <View style={[Styles.column, Styles.paddingLeft8]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        Bank name
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                        Federal bank
                                    </Text>
                                </View>
                            </View>
                        </View>


                        {/* line */}
                        <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop24, Styles.marginBottom16]} />

                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <SectionTitle title={'Account Settings'} />
                            <Icon name={'child-arrow'}
                                size={CONSTANTS.Width24}
                                style={[Styles.colorBlack, Styles.transForm270, Styles.marginRight16, Styles.marginBottom16]} />
                        </View>
                        {/* line */}
                        <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginBottom16]} />


                    </View>
                </ScrollView>

                {
                    updatePhoneModalVisible == true &&
                    <UpdatePhoneModal
                        show={updatePhoneModalVisible}
                        onClose={() => _handleUpdatePhoneModalVisible(false)} />
                }

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}