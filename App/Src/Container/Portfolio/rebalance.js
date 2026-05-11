/*
 *   File : rebalance.js
 *   Description : Portfolio rebalance page
 *   Author URI : https://evoqins.com
 *   Integrations : @react-navigation/native
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { PrimaryButton, SecondaryButton } from '../../Components/Button';
import { RebalanceBreakdownCard } from '../../Components/Cards';
import { RebalanceConfirmationModal } from '../../Components/Modal';
import { Service } from '../../../Service';
import { IFSHIndicator } from '../../Components/Activity-Indicator';

// Sample data - to be replaced with API response
const DEFAULT_REBALANCE_DATA = [
    {
        id: '1',
        type: 'fund_changes',
        title: 'Fund Changes',
        description: 'Below details are showing your current funds and new rebalanced funds',
        outFund: {
            name: 'HDFC Flexi Cap Direct Plan Growth',
            percentage: 25,
            abbr: 'H'
        },
        inFund: {
            name: 'ICICI Prudential Mid Cap Fund Direct Growth',
            percentage: 25,
            abbr: 'I'
        }
    },
    {
        id: '2',
        type: 'allocation_changes',
        title: 'Allocation Changes',
        description: 'Below details are showing your current funds and new rebalanced funds',
        outFund: {
            name: 'HDFC Flexi Cap Direct Plan Growth',
            percentage: 25,
            abbr: 'H'
        },
        inFund: {
            name: 'HDFC Flexi Cap Direct Plan Growth',
            percentage: 35,
            abbr: 'H'
        }
    }
];

export default function Rebalance(props) {

    // navigation variables
    const navigation = useNavigation();

    const rebalanceIssuedOn = props.route?.params?.issuedOn || '09 Feb 2026';

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [showconfirmModal, setShowconfirmModal] = useState(false);
    const [rebalanceData, setRebalanceData] = useState({});

    useEffect(() => {
        _getRebalanceBreakdown();
    }, []);

    function _handleSkip() {
        navigation.goBack();
    }

    const _toggleConfirm = (status) => {
        setShowconfirmModal(status);
    }

    function _handleRebalance() {
        _toggleConfirm(true);
    }

    // API - get rebalance breakdown data
    const _getRebalanceBreakdown = async () => {
        let api = 'rebalance/breakdown';
        let is_get = false;
        let params = {
            rebalance_id: props.route.params?.id
        };

        try {
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setRebalanceData(response.data);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    function _renderItem({ item }) {
        return (
            <RebalanceBreakdownCard
                data={{
                    outFund: item.out,
                    inFund: item.in
                }}
            />
        );
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <Statusbar />

            {
                (screenLoading) ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <IFSHIndicator type={2} />
                    </View>
                ) : (
                    <View style={[Styles.flexOne]}>

                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            contentContainerStyle={[Styles.flexGrowOne]}
                            showsVerticalScrollIndicator={false}>

                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => navigation.goBack()}>
                                    <Icon name={'chevron-down'}
                                        size={CONSTANTS.Width20}
                                        color={COLORS.BLACK}
                                        style={Styles.transForm90} />
                                </TouchableOpacity>
                                <Text style={[Styles.poppinsRegular, Styles.marginLeft4, Styles.fontSize14, Styles.lineHeight22, Styles.colorOrngoonGreen]}>
                                    Portfolio rebalance
                                </Text>
                            </View>

                            <View style={[Styles.flexOne, Styles.paddingHorizontal16]}>

                                <View style={[Styles.paddingBottom16]}>
                                    <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight26, { color: '#1D1B20' }, Styles.marginBottom8]}>
                                        Why is rebalancing required for investment portfolio right now?
                                    </Text>
                                    <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight22, { color: '#586274' }]}>
                                        Over time, market movements can cause your portfolio's asset allocation to drift from your target. Rebalancing helps bring your portfolio back in line with your investment strategy and risk tolerance.
                                    </Text>
                                    <View style={[Styles.alignSelfFlexStart, Styles.marginTop12, Styles.paddingHorizontal4, Styles.paddingVertical2, Styles.borderRadius8, { borderWidth: 1, borderColor: '#1C359F', backgroundColor: '#E4E9FF' }]}>
                                        <Text style={[Styles.interMedium, Styles.fontSize9, Styles.lineHeight18, { color: '#23262F' }]}>
                                            Rebalance Issued On: {rebalanceData?.rebalance_issued_date}
                                        </Text>
                                    </View>
                                    <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorBlack, Styles.marginTop24, Styles.marginBottom12]}>
                                        Rebalance breakdown
                                    </Text>
                                </View>

                                <View style={[Styles.marginBottom16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                                    <FlatList data={rebalanceData?.fund_changes?.funds}
                                        renderItem={_renderItem}
                                        keyExtractor={(item) => item.id}
                                        ListHeaderComponent={() => (
                                            <View>
                                                <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight16, { color: '#151515' }, Styles.marginBottom4]}>
                                                    {rebalanceData?.fund_changes?.title}
                                                </Text>
                                                <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight18, { color: '#666666' }, Styles.marginBottom12]}>
                                                    {rebalanceData?.fund_changes?.description}
                                                </Text>
                                            </View>
                                        )}
                                        ListHeaderComponentStyle={Styles.marginBottom8}
                                        ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                                        showsVerticalScrollIndicator={false} />
                                </View>

                                <View style={[Styles.marginBottom16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.padding16]}>
                                    <FlatList data={rebalanceData?.allocation_changes?.funds}
                                        renderItem={_renderItem}
                                        keyExtractor={(item) => item.id}
                                        ListHeaderComponent={() => (
                                            <View>
                                                <Text style={[Styles.interMedium, Styles.fontSize12, Styles.lineHeight22, { color: '#151515' }, Styles.marginBottom4]}>
                                                    {rebalanceData?.allocation_changes?.title}
                                                </Text>
                                                <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight18, { color: '#666666' }, Styles.marginBottom12]}>
                                                    {rebalanceData?.allocation_changes?.description}
                                                </Text>
                                            </View>
                                        )}
                                        ListHeaderComponentStyle={Styles.marginBottom8}
                                        contentContainerStyle={[Styles.paddingBottom120]}
                                        ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                                        showsVerticalScrollIndicator={false}
                                    />
                                </View>
                            </View>


                            <View style={[Styles.row, Styles.padding16, Styles.paddingBottom24, Styles.backgroundColorWhite, Styles.positionAbsoluteBottom]}>
                                <View style={[Styles.flexOne, Styles.marginRight8]}>
                                    <SecondaryButton
                                        btnStyle={[Styles.borderRadius10]}
                                        label="Skip"
                                        onPress={_handleSkip}
                                    />
                                </View>
                                <View style={[Styles.flexOne, Styles.marginLeft8]}>
                                    <PrimaryButton
                                        btnStyle={[Styles.borderRadius10]}
                                        label="Rebalance now"
                                        onPress={_handleRebalance}
                                    />
                                </View>
                            </View>
                        </ScrollView>
                    </View>
                )
            }

            {/* confirmation modal */}
            {
                (showconfirmModal) && (
                    <RebalanceConfirmationModal show={showconfirmModal}
                        type={'Rebalance'}
                        onClose={() => _toggleConfirm(false)} />
                )
            }
        </SafeAreaView>
    );
}
