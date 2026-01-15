/* File : profile.js
 * Description : profile file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-linear-gradient,react-native-safe-area-context
 * Version : v1.1
*/

import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from 'react-redux';

//manual imports
import { Store } from "../../../Store";
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from "../../Components/Banner";
import { UpdatePhoneModal } from "../Other";
import { IFSHIndicator } from "../../Components/Activity-Indicator";

export default function Profile(props) {

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    //navigation 
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    //useState variables
    const [updatePhoneModalVisible, setUpdatePhoneModalVisible] = useState(false);
    const [profileData, setProfileData] = useState(Store.getState().Reducer.USER_DATA)
    const [pageLoading, setPageLoadingStatus] = useState(true);

    // Callback  - initial_callback on screen_focused
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            _getProfile();
        })
        return subscribe;
    }, [isFocused]);

    //handling modal visible
    const _handleUpdatePhone = (status) => {
        setUpdatePhoneModalVisible(status);
        _getProfile();
    };

    //handling account settings
    const _handleAccount = () => {
        navigation.navigate('accountSettings');
    }

    // API  - GET: Profile data
    async function _getProfile() {
        let get = true;
        let api = 'profile/get';
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log('profile api --->', JSON.stringify(response));
            if (response.status_code == 200) {
                let data = response.data;

                // update variables
                setProfileData(data);

            } else {
                // response fail with 400, 401, etc
                console.log('failed !!!', response.message);
            };

            setPageLoadingStatus(false);
        } catch (error) {
            // console.log('error_in_'+api, {error});
            setPageLoadingStatus(false);
        }
    };

    //INLINE-COMPONENT for the sub heading
    const SubHeading = (props) => {
        return (
            <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                    {props.title}
                </Text>
            </View>
        )
    }

    //INLINE-COMPONENT for profile details
    const ProfileDetails = (props) => {
        return (
            <View style={[Styles.alignItemsFlexStart]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                    {props.title}
                </Text>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                    {props.value}
                </Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Profile"} />

            {
                (pageLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        {/* <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} /> */}
                        <IFSHIndicator />
                    </View>
                    :
                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        contentContainerStyle={Styles.flexGrowOne}
                        style={[Styles.flexOne]}
                        showsVerticalScrollIndicator={false}>


                        <View style={[Styles.marginTop4]}>
                            {/* personal details */}
                            <LinearGradient colors={['#E2E3FF', '#EADEFF']}
                                style={[Styles.borderRadius16, Styles.marginHorizontal16]}>
                                <View style={[Styles.paddingVertical16, Styles.paddingHorizontal16]}>

                                    <View style={[Styles.row, Styles.alignSelfFlexStart]}>
                                        <Image source={require('../../../Assets/images/profile.png')}
                                            resizeMode="contain" />

                                        <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                                            <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                {profileData.name ? profileData.name : ''}
                                            </Text>

                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                                User Id: {profileData.customer_id}
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop16]}>
                                        <ProfileDetails title={'Date of birth'}
                                            value={profileData.dob != null ? profileData.dob : '-'} />
                                        <ProfileDetails title={'Gender'}
                                            value={profileData.gender != null ? profileData.gender : '-'} />
                                        <ProfileDetails title={'Marital status'}
                                            value={profileData.marital_status != null ? profileData.marital_status : '-'} />
                                    </View>

                                </View>
                            </LinearGradient>

                            {/* contact details */}
                            <View style={[Styles.paddingTop24]}>
                                <SubHeading title={'Contact details'} />
                            </View>

                            {/* contact details */}
                            <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16, Styles.marginHorizontal16]}>
                                <View style={[Styles.row, Styles.spaceBetween]}>
                                    <View style={[Styles.row]}>
                                        <Icon name='mobile'
                                            size={CONSTANTS.Width18}
                                            color={COLORS.PRIMARY_COLOR}
                                            style={[Styles.paddingTop4]} />
                                        <View style={[Styles.paddingLeft8]}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                Phone number
                                            </Text>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                                {profileData.phone ? profileData.phone.country_code + ' ' + profileData.phone.number : '-'}
                                            </Text>
                                        </View>
                                    </View>

                                    {
                                        (SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'INVESTED') &&
                                        <View>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.marginTop4]}
                                                onPress={() => _handleUpdatePhone(true)}>

                                                <View style={[Styles.paddingTop6]}>
                                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                                                        Edit
                                                    </Text>
                                                    <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                                </View>
                                            </TouchableOpacity>
                                        </View>
                                    }

                                </View>


                                <View style={[Styles.row, Styles.paddingTop16]}>
                                    <Icon name='sms'
                                        size={CONSTANTS.Width24}
                                        color={COLORS.PRIMARY_COLOR}
                                    />
                                    <View style={[Styles.column, Styles.paddingLeft8, Styles.paddingRight20]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            Email address
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                            {profileData.email != null ? profileData.email : '-'}
                                        </Text>
                                    </View>
                                </View>
                            </View>


                            {/* other details */}
                            <View style={[Styles.paddingTop24]}>
                                <SubHeading title={'Other details'} />
                            </View>


                            {/* Pancard and bank details */}
                            <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16, Styles.marginHorizontal16]}>
                                <View style={[Styles.row]}>
                                    <Icon name='pancard'
                                        size={CONSTANTS.Width24}
                                        color={COLORS.PRIMARY_COLOR} />
                                    <View style={[Styles.column, Styles.paddingLeft8]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            PAN card details
                                        </Text>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                            {profileData.pan != null ? `******${String(profileData.pan).slice(-4)}` : '-'}
                                        </Text>
                                    </View>
                                </View>
                                <View style={[Styles.row, Styles.paddingTop16]}>
                                    <Icon name='bank'
                                        size={CONSTANTS.Width24}
                                        color={COLORS.PRIMARY_COLOR} />
                                    <View style={[Styles.column, Styles.paddingLeft8, Styles.paddingRight20]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                            Bank name
                                        </Text>
                                        {/* //TODO: Bank plotting pending */}
                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorBlack]}>
                                            {(profileData.bank != null && profileData.bank?.bank_name) ? profileData.bank?.bank_name : '-'}
                                        </Text>
                                    </View>
                                </View>
                            </View>


                            {/* account settings */}
                            {/* line */}
                            <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop24, Styles.marginBottom16]} />

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.row, Styles.spaceBetween]}
                                onPress={() => _handleAccount()}>
                                <SubHeading title={'Account Settings'} />
                                <Icon name={'child-arrow'}
                                    size={CONSTANTS.Width24}
                                    style={[Styles.colorBlack, Styles.transForm270, Styles.marginRight16, Styles.marginBottom14]} />
                            </TouchableOpacity>
                            {/* line */}
                            <View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginBottom16]} />
                        </View>
                    </ScrollView>
            }

            {/* update phone modal */}
            {
                (updatePhoneModalVisible == true) &&
                <UpdatePhoneModal
                    show={updatePhoneModalVisible}
                    onClose={() => _handleUpdatePhone(false)} />
            }
        </SafeAreaView>
    )
}