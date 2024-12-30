/*
    File: manage-bank.js
    Description:  manage bank screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native, @react-navigation/native
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { _getProfile } from '../../../Helper';
import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { ToastView } from '../../Components/Toast';

// TO Do memo
export default function ManageBank(props) {

    // useNavigation variable
    const navigation = useNavigation();

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [data, setData] = useState([]);

    // initial get bank data
    useEffect(() => {
        const unSubscribe = navigation.addListener('focus', () => {
            _getBankData();
        });
        return unSubscribe;
    }, [navigation]);

    // get bank data
    const _getBankData = async () => {
        setScreenLoading(true);
        let user_back_detail = await _getProfile();
        if (user_back_detail.status_code == 200) {
            setData(user_back_detail.data.bank);
            setScreenLoading(false);
        } else {
            Toast.show({ type: 'failure', text1: user_back_detail.message });
        }
    }

    // handle edit
    const _handleEdit = () => {
        navigation.navigate('edit-bank', {
            data: {
                user_name: data.account_holder_name,
                account_number: data.account_number,
                ifsc_code: data.ifsc,
                account_type: data.account_type_id,
                joint_account: data.is_joint_account
            }
        });
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Manage bank accounts"} />

            {
                (screenLoading == false) ?
                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        contentContainerStyle={Styles.flexGrowOne}
                        style={[Styles.flexOne]}
                        showsVerticalScrollIndicator={false}>

                        <View style={[Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                                Bank details
                            </Text>
                        </View>

                        <View style={[Styles.marginHorizontal16, Styles.marginTop16, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>

                            <View style={[Styles.row, Styles.spaceBetween]}>
                                {/* bank name */}
                                <View>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Bank name
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data.bank_name ? data.bank_name : '-'}
                                    </Text>
                                </View>

                                {/* edit link */}
                                <View>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.column, Styles.paddingTop8]}
                                        hitSlop={CONSTANTS.normalHitSlop}
                                        onPress={() => _handleEdit()}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                                            Edit
                                        </Text>
                                        <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                    </TouchableOpacity>
                                </View>
                            </View>


                            <View style={[Styles.row, Styles.paddingTop16]}>
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Account holder
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data.account_holder_name ? data.account_holder_name : '-'}
                                    </Text>
                                </View>
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        IFSC
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data.ifsc ? data.ifsc : '-'}
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.row, Styles.paddingTop16]}>
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Account type
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data.account_type ? data.account_type : '-'}
                                    </Text>
                                </View>
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Account number
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data.account_number ? data.account_number : '-'}
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.row, Styles.paddingTop16]}>
                                {/* <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Joint account
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data.is_joint_account == true ? 'Yes' : 'No'}
                                    </Text>
                                </View> */}
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Autopay ID
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data.autopay_id ? data.autopay_id : '-'}
                                    </Text>
                                </View>
                            </View>

                        </View>

                    </ScrollView>
                    :
                    <ActivityIndicators color={COLORS.PRIMARY_COLOR}
                        size={'small'} />
            }

            {/* Toast view */}
            <ToastView />
        </SafeAreaView>
    )
}