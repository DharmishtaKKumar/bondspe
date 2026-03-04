/*
 *   File : rebalance.js
 *   Description : Portfolio rebalance page
 *   Author URI : https://evoqins.com
 *   Integrations : @react-navigation/native
 *   Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { PrimaryButton, SecondaryButton } from '../../Components/Button';
import { RebalanceBreakdownCard } from '../../Components/Cards';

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
    const navigation = useNavigation();
    const [rebalanceData] = useState(props.route?.params?.breakdownData || DEFAULT_REBALANCE_DATA);
    const rebalanceIssuedOn = props.route?.params?.issuedOn || '09 Feb 2026';

    function _handleSkip() {
        navigation.goBack();
    }

    function _handleRebalance() {
        // TODO: Implement rebalance action
        navigation.goBack();
    }

    function _renderItem({ item }) {
        return (
            <RebalanceBreakdownCard
                data={{
                    title: item.title,
                    description: item.description,
                    outFund: item.outFund,
                    inFund: item.inFund
                }}
            />
        );
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <Statusbar />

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
            
            <View style= {[Styles.flexOne]}>
                <FlatList
                data={rebalanceData}
                renderItem={_renderItem}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={() => (
                    <View style={[Styles.paddingBottom16]}>
                        <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight26, {color: '#1D1B20'}, Styles.marginBottom8]}>
                            Why is rebalancing required for investment portfolio right now?
                        </Text>
                        <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight22, {color: '#586274'}]}>
                            Over time, market movements can cause your portfolio's asset allocation to drift from your target. Rebalancing helps bring your portfolio back in line with your investment strategy and risk tolerance.
                        </Text>
                        <View style={[
                            Styles.alignSelfFlexStart,
                            Styles.marginTop12,
                            Styles.paddingHorizontal4,
                            Styles.paddingVertical2,
                            Styles.borderRadius8,
                            { borderWidth: 1, borderColor: '#1C359F', backgroundColor: '#E4E9FF' }
                        ]}>
                            <Text style={[Styles.interMedium, Styles.fontSize9, Styles.lineHeight18, {color: '#23262F'}]}>
                                Rebalance Issued On: {rebalanceIssuedOn}
                            </Text>
                        </View>
                        <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorBlack, Styles.marginTop24, Styles.marginBottom12]}>
                            Rebalance breakdown
                        </Text>
                    </View>
                )}
                ListHeaderComponentStyle={Styles.marginBottom8}
                contentContainerStyle={[Styles.paddingHorizontal16, Styles.flexGrowOne, Styles.paddingBottom120]}
                ItemSeparatorComponent={() => <View style={[Styles.height8]} />}
                showsVerticalScrollIndicator={false}
            />
            </View>
            

            <View style={[Styles.row, Styles.padding16, Styles.paddingBottom24, Styles.backgroundColorWhite, Styles.positionAbsoluteBottom]}>
                <View style={[Styles.flexOne, Styles.marginRight8]}>
                    <SecondaryButton
                        btnStyle= {[Styles.borderRadius10]}
                        label="Skip"
                        onPress={_handleSkip}
                    />
                </View>
                <View style={[Styles.flexOne, Styles.marginLeft8]}>
                    <PrimaryButton
                        btnStyle= {[Styles.borderRadius10]}
                        label="Rebalance now"
                        onPress={_handleRebalance}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}
