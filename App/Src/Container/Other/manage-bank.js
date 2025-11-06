/*
    File: manage-bank.js
    Description:  manage bank screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native, @react-navigation/native
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { ToastView } from '../../Components/Toast';
import { Store } from '../../../Store';
import { _getSignupProgress } from '../../../Helper';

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
        await _getSignupProgress();
        let signup_progress = Store.getState().Reducer.SIGNUP_PROGRESS_DATA;
        // console.log('signup_progress |', JSON.stringify(signup_progress));

        setData(signup_progress?.kyc_data?.bank_details ?? []);
        setScreenLoading(false);
    }

    // handling bank details
    const _bankDetails = (bank) => {
        navigation.navigate('manage-bank-details', { bank });
    }

    // handling new bank
    const _addAnotherBank = () => {
        navigation.navigate('add-edit-bank', {
            type: 'ADD',
        });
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
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                isV2={true}
                label={"Manage Bank"} />

            {
                (screenLoading == false) ?
                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        contentContainerStyle={Styles.flexGrowOne}
                        style={[Styles.flexOne]}
                        showsVerticalScrollIndicator={false}>

                        <View style={[Styles.marginHorizontal16]}>

                            <FlatList data={data}
                                bounces={false}
                                overScrollMode={'never'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, i) => `key-${i}`}
                                renderItem={({ item, index }) => {
                                    return (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => _bankDetails(item)}
                                            style={[Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginBottom16, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                                            <View style={[{ width: '90%' }]}>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                                    {item?.bank_name}
                                                </Text>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, { color: '#626262' }, Styles.marginTop2]}>
                                                    {item?.account_number}
                                                </Text>
                                                <View style={[Styles.rowCenter, Styles.marginTop2]}>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                        {item.account_holder_name}
                                                    </Text>
                                                    <View style={[Styles.height6, Styles.width6, Styles.borderRadius10, Styles.backgroundColorLiteLightGrey, Styles.marginHorizontal4]} />
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                        IFSC:{item.ifsc}
                                                    </Text>
                                                </View>

                                                {
                                                    (item?.is_default == true) && (
                                                        <View style={[Styles.paddingVertical4, Styles.paddingHorizontal8, Styles.borderRadius16, { backgroundColor: '#EBEFFF' }, Styles.position, Styles.right0]}>
                                                            <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight12, { color: '#262626' }]}>
                                                                Primary
                                                            </Text>
                                                        </View>
                                                    )
                                                }
                                            </View>

                                            <Icon name={'chevron-down'}
                                                size={CONSTANTS.Width16}
                                                color={COLORS.BLUE}
                                                style={Styles.transForm270} />
                                        </TouchableOpacity>
                                    )
                                }} />
                        </View>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.center, Styles.marginBottom40]}
                            onPress={() => _addAnotherBank()}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter]}>
                                +Add another bank
                            </Text>
                        </TouchableOpacity>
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