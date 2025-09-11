/* File : select-bank-auth.js
 * Description : selecting bank in auth flow
 * Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useEffect, useState, useRef, createRef } from "react";
import { View, Text, StatusBar, BackHandler, TouchableOpacity, Image, ActivityIndicator, ScrollView, Platform, KeyboardAvoidingView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, StackActions } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { useIsFocused } from '@react-navigation/native';

// manual imports
import { Service } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { PrimaryButton } from "../../Components/Button";
import { InfoModal } from "../../Components/Modal";

const BANKS_LIST = [
    {
        id: 1,
        bank_image: require('../../../Assets/images/axis-bank.png'),
        name: 'Axis Bank',
        acc_no: '****9204',
        user_name: 'Aman Qureshi',
        ifsc: 'AXBK00001234',
    },
];

export default function SelectBankAuth(props) {

    //navigation 
    const navigation = useNavigation();

    // useState variables
    const [pageLoading, setPageLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [selectedbank, setSelectedbank] = useState(1);
    const [showpennyDropSuccessModal, setShowpennyDropSuccessModal] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setPageLoading(false);
        }, 1000);
    }, []);

    //handling goback
    const _goBack = () => {
        navigation.goBack();
    }

    // handling verifying the bank
    const _handleVerify = () => {
        setApiLoading(true);
        setTimeout(() => {
            setApiLoading(false);
            setShowpennyDropSuccessModal(true);
        }, 1000);
    }

    const _addAnotherBank = () => {
        navigation.navigate('addBankAuth');
    }

    const _createMandate = () => {
        setShowpennyDropSuccessModal(false);
        navigation.navigate('startInvestment', {
            from: 'BANK',
            mandate_status: true
        });
    }

    // Inline component - handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    return (
        <SafeAreaView style={[Styles.flexOne]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <FocusAwareStatusBar barStyle={'dark-content'}
                backgroundColor={COLORS.BLUR} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.flexOne]}>

                <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
                    <View style={[{ minHeight: CONSTANTS.Width360, maxHeight: '75%' }, Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        {
                            (pageLoading) ?
                                <View style={[Styles.flexGrowOne, Styles.center]}>
                                    <ActivityIndicator color={COLORS.BLUE}
                                        size={CONSTANTS.Width24} />
                                </View>
                                : (apiLoading) ?
                                    <View style={[Styles.flexGrowOne, Styles.center]}>
                                        <Image source={require('../../../Assets/images/spinning-loader.gif')}
                                            resizeMode={'contain'}
                                            style={[Styles.heightWidth40, Styles.marginBottom12]} />

                                        <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.colorBlack, Styles.poppinsMedium, Styles.textAlignCenter]}>
                                            Your penny drop verification is {'\n'}in progressing...
                                        </Text>
                                    </View>
                                    :
                                    <View style={[Styles.flexGrowOne, Styles.spaceBetween]}>
                                        <ScrollView bounces={false}
                                            overScrollMode={'never'}
                                            keyboardShouldPersistTaps={'always'}
                                            showsVerticalScrollIndicator={false}>

                                            {/* heading of the page */}
                                            <View style={[Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginBottom8]}>
                                                <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                                    Bank details
                                                </Text>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _goBack()}
                                                    style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]}>
                                                    <Icon name={'close'}
                                                        size={CONSTANTS.Width20}
                                                        color={COLORS.BLACK} />
                                                </TouchableOpacity>
                                            </View>

                                            <View style={[Styles.paddingHorizontal16]}>
                                                {
                                                    BANKS_LIST.map((item, index) => {

                                                        let is_selected = item.id == selectedbank;
                                                        return (
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                key={index}
                                                                onPress={() => setSelectedbank(item.id)}
                                                                style={[Styles.padding16, Styles.marginBottom16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                                                                <View style={[Styles.row, Styles.alignItemsFlexStart]}>
                                                                    <Image source={item.bank_image}
                                                                        resizeMode={'contain'}
                                                                        style={[Styles.heightWidth32]} />

                                                                    <View style={[Styles.marginLeft12]}>
                                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}>
                                                                            {item.name}
                                                                        </Text>
                                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, { color: '#626262' }, Styles.marginTop2]}>
                                                                            {item.acc_no}
                                                                        </Text>
                                                                        <View style={[Styles.rowCenter, Styles.marginTop2]}>
                                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                                                {item.user_name}
                                                                            </Text>
                                                                            <View style={[Styles.height6, Styles.width6, Styles.borderRadius10, Styles.backgroundColorLiteLightGrey, Styles.marginHorizontal4]} />
                                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorLiteLightGrey]}>
                                                                                IFSC:{item.ifsc}
                                                                            </Text>
                                                                        </View>
                                                                    </View>
                                                                </View>

                                                                {
                                                                    (is_selected) && (
                                                                        <Image source={require('../../../Assets/images/green-tick.png')}
                                                                            resizeMode={'contain'}
                                                                            style={[Styles.heightWidth16]} />
                                                                    )
                                                                }
                                                            </TouchableOpacity>
                                                        )
                                                    })
                                                }
                                            </View>
                                        </ScrollView>

                                        <View style={[Styles.padding16]}>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                style={[Styles.center, Styles.marginBottom40]}
                                                onPress={() => _addAnotherBank()}>
                                                <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter]}>
                                                    +Add another bank
                                                </Text>
                                            </TouchableOpacity>

                                            <PrimaryButton label={"Verify"}
                                                loading={false}
                                                btnStyle={[Styles.borderRadius10]}
                                                onPress={() => _handleVerify()} />
                                        </View>
                                    </View>
                        }
                    </View>
                </View>

                {
                    (showpennyDropSuccessModal) && (
                        <InfoModal show={showpennyDropSuccessModal}
                            image={require('../../../Assets/images/success.png')}
                            title={'Penny drop verification successful'}
                            description={'Now you can create the SIP mandate for smooth investments.'}
                            primaryBtnTxt={'Create Mandate'}
                            onPrimarySubmit={_createMandate} />
                    )
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}