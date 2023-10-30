

/* File : detail.js
 * Description : basket-detail screen file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, ScrollView, Image, ImageBackground } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';


// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { SectionTitle } from "../../Components/FormElement";
import { FundAllocationCard } from "../../Components/Cards";
import { MFTable } from "../../Components/Table";
import { BasketInfoModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";
import { ToastView } from "../../Components/Toast";


export default function Detail(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variable
    const [apiLoading, setApiLoading] = useState(true);
    const [showBasketModal, setShowBasketModal] = useState(false);
    const [basketData, setBasketData] = useState('');
    const [viewMoreBasketData, setViewMoreBasketData] = useState('');

    // initial get basket data
    useEffect(() => {
        _getBasketDetail(props.route.params.data.basket_id);
    }, [props.route.params.data]);

    // handle invest now
    function _handleInvestNow() {
        navigation.navigate('investmentSummary', { data: basketData, type: 2 });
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


    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={[Styles.width107]}>
                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey]}>
                    {props.label}
                </Text>
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.interSemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack]} >
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.marginTop4, (props.label == 'Avg returns') ? [Styles.colorGreen] : [Styles.colorBlack]]}>
                        {props.value}{(props.label == 'Avg returns') && '%'}
                        {
                            (props.year) &&
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight22, Styles.colorBlack]}>
                                ({props.year}Y)
                            </Text>
                        }
                    </Text>
                </View>
            </View>
        )
    }


    // API- GET Basket detail
    async function _getBasketDetail(id) {
        let is_get = false;
        let api = 'baskets/detail';
        let params = {
            "basket_id": id
        }
        try {
            let response = await Service(is_get, api, params);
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
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            {
                (apiLoading) ?
                    <View style={[Styles.flexOne]}>
                        <ActivityIndicators />
                    </View>
                    :
                    <View style={[Styles.flexOne]}>
                        <CustomHeader type={1}
                            label={`Invest in ${basketData.short_name}`} />

                        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                            enabled={true}
                            style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
                            keyboardShouldPersistTaps={'always'}>

                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                contentContainerStyle={Styles.flexGrowOne}
                                showsVerticalScrollIndicator={false}>


                                {/* beta card */}
                                <View style={[Styles.borderRadius16, Styles.marginHorizontal16, Styles.padding16, Styles.backgroundCOlorTitanWhite, Styles.marginBottom24]}>
                                    <View style={[Styles.row]}>
                                        <Image source={{ uri: `${basketData.icon}` }}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth48, Styles.borderRadius8]} />
                                        <View style={[Styles.paddingLeft12]}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight18, Styles.colorBlack]}>
                                                {basketData.short_name}
                                            </Text>
                                            <Text style={[Styles.width236, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkishGrey]}>
                                                {basketData.description}
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={[Styles.row, Styles.marginTop12]}>
                                        <Details label={'Min investment'}
                                            symbol={'₹'}
                                            value={basketData.min_investment?.min_invest} />
                                        <View style={[Styles.marginLeft73]}>
                                            <Details label={'Avg returns'}
                                                value={basketData.returns.returns_percentage}
                                                year={basketData.returns.tenure} />
                                        </View>
                                    </View>
                                    <View style={[Styles.row, Styles.marginTop20]}>
                                        <Details label={'Min SIP'}
                                            symbol={'₹'}
                                            value={basketData.min_investment.min_invest_sip} />
                                        <View style={[Styles.marginLeft73]}>
                                            <Image source={{ uri: `${basketData.risk_icon}` }}
                                                style={[Styles.height36, Styles.width55]}
                                                resizeMode='cover' />
                                        </View>
                                    </View>
                                </View>

                                {/* invest in smart beta card */}
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => { _handleInfoCard(basketData.why_invest?.view_more) }}
                                    style={[Styles.marginHorizontal16]}>
                                    <ImageBackground source={require('../../../Assets/images/basket_card_bg.png')}
                                        resizeMode="contain"
                                        style={[Styles.width328, Styles.height180,Styles.borderRadius16]}>
                                        <View style={[Styles.padding16]}>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.marginBottom4, Styles.colorWhite]}>
                                                {basketData.why_invest.title}
                                            </Text>
                                            <Text style={[Styles.width268, Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorWhite]}>
                                                {basketData.why_invest.description}
                                            </Text>
                                            <View style={[Styles.width97, Styles.center, Styles.backgroundColorWhite, Styles.paddingVertical8, Styles.borderRadius16, Styles.marginTop59]}>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                                    View more
                                                </Text>
                                            </View>
                                        </View>
                                    </ImageBackground>
                                </TouchableOpacity>

                                {/* Progress Bar */}
                                <View style={[Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginHorizontal16, Styles.marginTop24]}>
                                    <FundAllocationCard data={basketData.asset_allocation}
                                        type={2}
                                        enableHorizontalMargin={true} />
                                </View>

                                {/* title */}
                                <SectionTitle style={[Styles.marginTop24]}
                                    title={'Mutual funds & allocations'} />

                                {/* fund allocation card */}
                                <View style={[Styles.marginHorizontal16]}>
                                    <MFTable data={basketData.scheme_allocation}
                                        type={2} />
                                </View>

                                {/* invest now button */}
                                <View style={[Styles.paddingHorizontal16, Styles.marginVertical32]}>
                                    <PrimaryButton label={"Invest Now"}
                                        loading={apiLoading}
                                        onPress={_handleInvestNow} />
                                </View>


                                {/* basket info modal */}
                                {
                                    (showBasketModal) &&
                                    <BasketInfoModal show={showBasketModal}
                                        data={viewMoreBasketData}
                                        onClose={_handleBasketModal} />
                                }

                                {/* toast view */}
                                <ToastView />

                            </ScrollView>
                        </KeyboardAvoidingView>
                    </View>
            }
        </SafeAreaView>
    )
}