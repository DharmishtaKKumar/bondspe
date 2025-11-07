/*
    File: manage-bank-details.js
    Description:  bank details screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native, @react-navigation/native
    Version:V1.1
*/

import React, { useState, useEffect, Fragment } from 'react';
import { Text, View, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { ToastView } from '../../Components/Toast';
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { PrimaryButton } from '../../Components/Button';
import { ActionModal, MandateInfoModal } from '../../Components/Modal';

// TO Do memo
export default function ManageBankDetails(props) {

    // useNavigation variable
    const navigation = useNavigation();

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [data, setData] = useState(props.route.params.bank);
    const [isDefaultBank, setIsDefaultBank] = useState(props.route.params.bank?.is_default);
    const [apiLoading, setApiLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [showDeleteBankModal, setShowDeleteBankModal] = useState(false);
    const [mandateInfo, setMandateInfo] = useState(null);
    const [showMandateInfoModal, setShowMandateInfoModal] = useState(false);

    useEffect(() => {
        setData(props.route.params.bank);
        setIsDefaultBank(props.route.params.bank?.is_default);
        setScreenLoading(false);
    }, []);

    // handling edit
    const _handleEdit = () => {
        navigation.navigate('add-edit-bank', {
            type: 'EDIT',
            data: data
        });
    }

    // handling add new mandate
    const _addNewMandate = () => {
        navigation.navigate('create-mandate');
    }

    // handling mandate info modal
    const _mandateInfo = (status, item) => {
        setMandateInfo(item);
        setShowMandateInfoModal(status);
    }

    // API - handling delete
    const _handleDelete = async () => {
        let api = 'profile/bank/delete';
        let is_get = false;
        let params = {
            id: data?.id
        };

        try {
            setDeleteLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                setShowDeleteBankModal(false);
                navigation.goBack();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setDeleteLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error)
        }
    }

    // API - handling default account button
    const _handleDefault = async () => {
        let api = 'profile/bank/default';
        let is_get = false;
        let params = {
            id: data?.id
        };

        try {
            setApiLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', response, params);

            if (response.status_code == 200) {
                setIsDefaultBank(true);
                Toast.show({ type: 'success', text1: 'detault bank updated succesfully' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error)
        }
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

            <View style={[Styles.flexOne]}>
                {
                    (screenLoading) ? (
                        <ActivityIndicators color={COLORS.PRIMARY_COLOR}
                            size={'small'} />
                    ) : (
                        <View style={[Styles.flexOne, Styles.marginHorizontal16]}>
                            <ScrollView style={[Styles.flexOne]}
                                keyboardShouldPersistTaps={'always'}
                                bounces={false}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>

                                <View style={[Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                    <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                        {/* <Image source={} /> */}
                                        <View style={[Styles.heightWidth32]} />

                                        <View style={[Styles.rowCenter]}>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.marginRight8]}
                                                onPress={() => _handleEdit()}>
                                                <Icon name={'edit'}
                                                    size={CONSTANTS.Width20}
                                                    color={'#151515'} />
                                            </TouchableOpacity>

                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                disabled={deleteLoading}
                                                onPress={() => setShowDeleteBankModal(true)}>
                                                <Icon name={'delete'}
                                                    size={CONSTANTS.Width20}
                                                    color={'#151515'} />
                                            </TouchableOpacity>
                                        </View>
                                    </View>

                                    <View>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.marginBottom4]}>
                                            {data?.bank_name}
                                        </Text>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                            {data?.account_type}
                                        </Text>
                                    </View>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop16]}>
                                        <View>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey, Styles.marginBottom8]}>
                                                Holder name
                                            </Text>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                                {data?.account_holder_name}
                                            </Text>
                                        </View>
                                        <View>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey, Styles.marginBottom8]}>
                                                IFSC Code
                                            </Text>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                                {data?.ifsc}
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={[Styles.row, Styles.alignItemsFlexEnd, Styles.marginTop16]}>
                                        <View>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey, Styles.marginBottom8]}>
                                                Account number
                                            </Text>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                                {data?.account_number}
                                            </Text>
                                        </View>

                                        {
                                            (isDefaultBank == true) && (
                                                <View style={[Styles.paddingVertical4, Styles.paddingHorizontal8, Styles.borderRadius16, { backgroundColor: '#EBEFFF' }, Styles.marginLeft8]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight12, { color: '#262626' }]}>
                                                        Primary
                                                    </Text>
                                                </View>
                                            )
                                        }
                                    </View>
                                </View>

                                {
                                    (!isDefaultBank) && (
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.rowCenter, Styles.marginTop16]}
                                            disabled={apiLoading}
                                            onPress={() => _handleDefault()}>
                                            {
                                                (apiLoading) ? <ActivityIndicator size={CONSTANTS.Width18} color={COLORS.BLUE} style={[Styles.marginRight8]} /> : (
                                                    <Icon name={isDefaultBank == true ? 'active-radio' : 'radio'}
                                                        size={CONSTANTS.Width18}
                                                        color={isDefaultBank == true ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                                        style={[Styles.marginRight8]} />
                                                )
                                            }

                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}>
                                                Set as Primary
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                }

                                {
                                    (isDefaultBank && data?.mandates?.length > 0) && (
                                        <Fragment>
                                            <View style={[Styles.marginVertical16]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                                    Active Mandates
                                                </Text>
                                            </View>

                                            {
                                                data?.mandates?.map((item, index) => {
                                                    return (
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            key={index}
                                                            onPress={() => _mandateInfo(true, item)}
                                                            style={[Styles.marginBottom16, Styles.borderWidth2, { borderColor: COLORS.SKY_BLUE }, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingVertical8, Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                                                            <View>
                                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorLiteLightGrey, Styles.marginBottom8]}>
                                                                    Mandate {index + 1}
                                                                </Text>
                                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack]}>
                                                                    Expires on {item?.end_date}
                                                                </Text>
                                                            </View>

                                                            <Icon name={'chevron-down'}
                                                                size={CONSTANTS.Width16}
                                                                color={COLORS.BLUE}
                                                                style={Styles.transForm270} />
                                                        </TouchableOpacity>
                                                    )
                                                })
                                            }
                                        </Fragment>
                                    )
                                }
                            </ScrollView>

                            {
                                (isDefaultBank) && (
                                    <PrimaryButton label={'Add new mandate'}
                                        loading={apiLoading}
                                        btnStyle={[Styles.borderRadius10, Styles.marginBottom12]}
                                        onPress={() => _addNewMandate()} />
                                )
                            }
                        </View>
                    )
                }
            </View>

            {/* mandate info modal */}
            {
                (showMandateInfoModal) && (
                    <MandateInfoModal show={showMandateInfoModal}
                        data={mandateInfo}
                        onClose={() => _mandateInfo(false, null)} />
                )
            }

            {/* account delete modal */}
            {
                (showDeleteBankModal) && (
                    <ActionModal show={showDeleteBankModal}
                        image={require('../../../Assets/images/failed.png')}
                        title={'Delete Account'}
                        titleStyle={[Styles.colorTomatoRed]}
                        description={`You are about to permanently delete your bank account ending in ${data?.account_number?.slice(-4)}. This action is irreversible.`}
                        secondaryBtnTxt={'Cancel'}
                        primaryBtnTxt={'Delete'}
                        onSecondarySubmit={() => setShowDeleteBankModal(false)}
                        primaryLoading={deleteLoading}
                        onPrimarySubmit={_handleDelete} />
                )
            }

            {/* Toast view */}
            <ToastView />
        </SafeAreaView>
    )

}