
/*
    File: manage-bank.js
    Description:  manage bank screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, Linking, Image, ScrollView, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { Store } from '../../../Store';
import { _getSignupProgress } from '../../../Helper';
import { ActivityIndicators } from '../../Components/Activity-Indicator';


export default function ManageBank(props) {

    const navigation = useNavigation();

    const [screenLoading, setScreenLoading] = useState(true);
    const [data, setData] = useState(Store.getState().Reducer.USER_DATA);


    useEffect(() => {
        setData();
        console.log('data', data);
    }, [])

    useEffect(() => {
        const unSubscribe = navigation.addListener('focus', () => {
            _getBankData();
        });
        return unSubscribe;
    }, [navigation]);


    const _getBankData = async () => {
        setScreenLoading(true);
        await _getSignupProgress();
        let user_data = Store.getState().Reducer.USER_DATA;
        setData(user_data);
        setScreenLoading(false);
    }

    const _handleEdit = () => {
        navigation.navigate('edit-bank', {
            data: {
                name: data?.bank != undefined ? data.bank.account_holder_name : null,
                accountNumber: data?.bank != undefined ? data.bank.account_number : null,
                ifscCode: data?.bank != undefined ? data.bank.ifsc : null,
                accountType: data?.bank != undefined ? data.bank.account_type_id : null,
                jointAccount: data?.bank != undefined ? data.bank.is_joint_account : null,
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
                screenLoading == false ?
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
                                <View>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Bank name
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data?.bank != undefined ? data.bank.bank_name : null}
                                    </Text>
                                </View>
                                <View>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.column, Styles.paddingTop8]}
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
                                        {data?.bank != undefined ? data.bank.account_holder_name : null}
                                    </Text>
                                </View>
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        IFSC
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data?.bank != undefined ? data.bank.ifsc : null}
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.row, Styles.paddingTop16]}>
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Account type
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data?.bank != undefined ? data.bank.account_type : null}
                                    </Text>
                                </View>
                                <View style={[Styles.flexOne]}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                        Account number
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                        {data?.bank != undefined ? data.bank.account_number : null}
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.flexOne, Styles.paddingTop16]}>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                    Joint account
                                </Text>
                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                    {data?.bank != undefined ? (data.bank.is_joint_account == true ? 'Yes' : 'No') : null}
                                </Text>
                            </View>


                        </View>

                    </ScrollView>

                    :
                    <ActivityIndicators color={COLORS.PRIMARY_COLOR}
                        size={'small'} />
            }
        </SafeAreaView>
    )
}