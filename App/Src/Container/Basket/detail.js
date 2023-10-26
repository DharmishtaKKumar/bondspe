

/* File : detail.js
 * Description : basket-detail screen file
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, ScrollView, Image } from "react-native";



// manual import
import { Styles, CONSTANTS } from "../../../Theme";
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { SectionTitle } from "../../Components/FormElement";
import { FundAllocationCard } from "../../Components/Cards";
import { MFTable } from "../../Components/Table";
import { BasketInfoModal } from "../../Components/Modal";

// demo data
const DEMO_DATA = [
    {
        id: 1,
        label: 'Large cap',
        allocation: '45%',
        colour: '#1C359F'
    },
    {
        id: 2,
        label: 'Mid cap',
        allocation: '25%',
        colour: '#8B9EEB'
    },
    {
        id: 3,
        label: 'Small cap',
        allocation: '15%',
        colour: '#C5CEF5'
    },
    {
        id: 4,
        label: 'Other',
        allocation: '15%',
        colour: '#D6DDFB'
    }
];

// fund allocation data
const FUND_ALLOCATION_DATA = [
    {
        id: 1,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
    {
        id: 2,
        fundName: 'Union Flex Cap Fund Direct Growth',
        allocation: '25%',
        amount: '25000'
    },
    {
        id: 3,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '15%',
        amount: '15000'
    },
    {
        id: 4,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
    {
        id: 5,
        fundName: 'Franklin India Flex cap Fund Direct Growth',
        allocation: '40%',
        amount: '40000'
    },
]

export default function Detail(props) {

    // useState variable
    const [apiLoading, setApiLoading] = useState(false);
    const [data, setData] = useState(props.route.params.data);
    const [showBasketModal, setShowBasketModal] = useState(false);

    useEffect(() => {
        console.log('rote data ::=>', props.route.params.data);
    }, [props.route.params.data]);
    // handle invest now
    function _handleInvestNow() {
        console.log('this is handle now button');
    }

    // handle fund detail
    function _handleFundDetail(data) {
        // navigation.navigate('fundDetail', { data: data, status: true });

    }

    // handle info card
    function _handleInfoCard() {
        setShowBasketModal(true);
    }

    // handle basket info modal
    function _handleBasketModal(){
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
    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={`Invest in ${data.short_name}`} />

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
                            <Image source={require('../../../Assets/images/birla.png')}
                                resizeMode="contain"
                                style={[Styles.heightWidth48, Styles.borderRadius8]} />
                            <View style={[Styles.paddingLeft12]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight18, Styles.colorBlack]}>
                                    {data.short_name}
                                </Text>
                                <Text style={[Styles.width236, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkishGrey]}>
                                    Lorem Ipsum has been the industry's standard ipsum.
                                </Text>
                            </View>
                        </View>

                        <View style={[Styles.row, Styles.marginTop12]}>
                            <Details label={'Min investment'}
                                symbol={'₹'}
                                value={2000} />
                            <View style={[Styles.marginLeft73]}>
                                <Details label={'Avg returns'}
                                    value={'9-12'}
                                    year={`3`} />
                            </View>
                        </View>
                        <View style={[Styles.row, Styles.marginTop20]}>
                            <Details label={'Min SIP'}
                                symbol={'₹'}
                                value={500} />
                            <View style={[Styles.marginLeft73]}>
                                <Image source={require('../../../Assets/images/high-risk.png')}
                                    style={[Styles.height36, Styles.width55]}
                                    resizeMode='cover' />
                            </View>


                        </View>


                    </View>

                    {/* invest in smart beta card */}
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={_handleInfoCard}
                        style={[Styles.borderRadius16, Styles.marginHorizontal16, Styles.padding16, Styles.backgroundColorBluePurple]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.marginBottom4, Styles.colorWhite]}>
                            Why Invest in Smart Beta?
                        </Text>
                        <Text style={[Styles.width268, Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorWhite]}>
                            Smart beta funds can provide a more stable investment experience.
                        </Text>
                        <TouchableOpacity style={[Styles.width97, Styles.center, Styles.backgroundColorWhite, Styles.paddingVertical8, Styles.borderRadius16, Styles.marginTop39]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                View more
                            </Text>
                        </TouchableOpacity>
                    </TouchableOpacity>

                    {/* Progress Bar */}
                    <View style={[Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginHorizontal16, Styles.marginTop24]}>
                        <FundAllocationCard data={DEMO_DATA}
                            type={2}
                            enableHorizontalMargin={true} />
                    </View>

                    {/* title */}
                    <SectionTitle style={[Styles.marginTop24]}
                        title={'Mutual funds & allocations'} />

                    {/* fund allocation card */}
                    <View style={[Styles.marginHorizontal16]}>
                        <MFTable data={FUND_ALLOCATION_DATA}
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
                        onClose={_handleBasketModal} />
                    }


                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}