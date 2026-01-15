/* File : detail.js
 * Description : basket-detail screen file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, ImageBackground, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { SectionTitle } from "../../Components/FormElement";
import { FundAllocationCard, InvestmentDetailCard } from "../../Components/Cards";
import { MFTable } from "../../Components/Table";
import { BasketInfoModal, KycStatusCheckModal, UpdateNomineeModal } from "../../Components/Modal";
import { useSelector } from 'react-redux';
import { Service } from "../../../Service";
import { ActivityIndicators, IFSHIndicator } from "../../Components/Activity-Indicator";

export default function BasketDetail(props) {

    // useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);

    // navigation variable
    const navigation = useNavigation();

    // useState variable
    const [apiLoading, setApiLoading] = useState(true);
    const [showBasketModal, setShowBasketModal] = useState(false);
    const [basketData, setBasketData] = useState('');
    const [viewMoreBasketData, setViewMoreBasketData] = useState('');
    const [basketId, setBasketId] = useState(props.route.params.data.basket_id);
    const [chartDetail, setChartDetail] = useState([]);
    const [accountModal, setAccountModal] = useState(false);
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);

    // initial get basket data
    useEffect(() => {
        _getBasketDetail(props.route.params.data.basket_id);
    }, [props.route.params.data]);

    useEffect(() => {
        let chart_data = basketData.asset_allocation;
        if (chart_data != undefined) {
            setChartDetail(chart_data);
        }
    }, [basketData]);

    // handle invest now
    function _handleInvestNow() {

        if (!PROFILE?.nominee_updated) {
            setShowUpdateNomineeModal(true);
            return false;
        }
        if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'ACCOUNT_CREATED' || SIGNUP_PROGRESS_DATA.kyc_data.status == 'INVESTED') {
            navigation.navigate('investmentSummary', { data: basketData, type: 'Basket', basket_id: basketId });
        } else {
            if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_SUBMITTED') {
                Toast.show({ type: 'failure', text1: "Your KYC under verification. Resume investment once it is completed." });
            } else {
                // Toast.show({ type: 'failure', text1: "You haven't completed KYC. Please complete your KYC." });
                setAccountModal(true);
            }
        }
    }

    const  _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }

    // handle info card
    function _handleInfoCard(data) {
        setViewMoreBasketData(data);
        setShowBasketModal(true);
    }

    // handle basket info modal
    function _handleBasketModal() {
        setShowBasketModal(false);
    }

    //handling account modal primary button
    const _handleAccountButton = (type) => {
        if (type == 1) {
            setAccountModal(false);
        } else if (type == 2) {
            setAccountModal(false);
            if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'LOGGED_IN') {
                navigation.navigate('verifypan');
            } else if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_REJECTED') {
                navigation.navigate('kycSummary', { status: SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant });
            } else {
                navigation.navigate('personalDetails', { status: SIGNUP_PROGRESS_DATA.kyc_data.is_kyc_compliant });
            }

        }
    }

    //handle account modal secondary button
    const _handleCloseAccountModal = () => {
        setAccountModal(false);
    }

    // API- GET Basket detail
    async function _getBasketDetail(id) {
        let is_get = false;
        let api = 'baskets/detail';
        let params = {
            "basket_id": id
        };

        try {
            let response = await Service(is_get, api, params);
            console.log('Response :: ',response.data.returns_text)
            if (response.status_code == 200) {
                setBasketData(response.data);
                setApiLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            Toast.show({ type: 'failure', text1: error });
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            {
                (apiLoading) ?
                    <View style={[Styles.flexOne]}>
                        <IFSHIndicator />
                    </View>
                    :
                    <View style={[Styles.flexOne]}>
                        <CustomHeader type={1}
                            label={`Invest in ${basketData.name}`} />

                        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                            enabled={true}
                            style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
                            keyboardShouldPersistTaps={'always'}>

                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                contentContainerStyle={Styles.flexGrowOne}
                                showsVerticalScrollIndicator={false}>


                                {/* investment detail card */}
                                <InvestmentDetailCard data={basketData}
                                    type={1} />
                                {/* <View style={[Styles.marginTopMinus20, Styles.marginBottom24, Styles.paddingHorizontal16]}>
                                    <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorDavyGreySolid]}>
                                       {basketData.returns_text} 
                                    </Text>
                                </View> */}

                                {/* invest in smart beta card */}
                                <View style={[Styles.marginHorizontal16]}>
                                    <ImageBackground source={require('../../../Assets/images/basket_card_bg.png')}
                                        resizeMode="contain"
                                        style={[Styles.width328, Styles.height180, Styles.borderRadius16]}>
                                        <View style={[Styles.padding16]}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.marginBottom4, Styles.colorWhite]}>
                                                {basketData.why_invest.title}
                                            </Text>
                                            <Text style={[Styles.width268, Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorWhite]}>
                                                {basketData.why_invest.description}
                                            </Text>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => { _handleInfoCard(basketData.why_invest?.view_more) }} style={[Styles.width97, Styles.center, Styles.backgroundColorWhite, Styles.paddingVertical8, Styles.borderRadius16, Styles.marginTop62]}>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                                    View more
                                                </Text>
                                            </TouchableOpacity>
                                        </View>
                                    </ImageBackground>
                                </View>

                                {/* Progress Bar */}
                                <View style={[Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginHorizontal16, Styles.marginTop24]}>
                                    <FundAllocationCard data={basketData.scheme_allocation}
                                        chart={chartDetail}
                                        type={2}
                                        enableHorizontalMargin={true} />
                                </View>

                                {/* title */}
                                <SectionTitle style={[Styles.marginTop24]}
                                    title={'Mutual funds & allocations'} />

                                {/* fund allocation card */}
                                <View style={[Styles.marginHorizontal16, Styles.marginBottom16]}>
                                    <MFTable data={basketData.scheme_allocation}
                                        type={2} />
                                </View>
                            </ScrollView>

                            {/* invest now button */}
                            <View style={[Styles.paddingHorizontal16, Styles.marginBottom16, Styles.paddingTop12]}>
                                <PrimaryButton label={"Continue"}
                                    loading={apiLoading}
                                    onPress={_handleInvestNow} />
                            </View>
                        </KeyboardAvoidingView>
                    </View>
            }


            {/* basket info modal */}
            {
                (showBasketModal) &&
                <BasketInfoModal show={showBasketModal}
                    data={viewMoreBasketData}
                    onClose={_handleBasketModal} />
            }

            {
                (accountModal == true) &&
                <KycStatusCheckModal show={accountModal}
                    kycStatus={SIGNUP_PROGRESS_DATA.kyc_data.status}
                    onPressButton={_handleAccountButton}
                    onClose={() => _handleCloseAccountModal()} />
            }

            {
                (showUpdateNomineeModal) &&
                <UpdateNomineeModal show= {showUpdateNomineeModal}
                    handleClose= {_handleUpdateNominee}/>
            }
        </SafeAreaView>
    )
}