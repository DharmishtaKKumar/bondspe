/* File : create-mandate.js
 * Description : create mandate modal
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native, react-native-toast-message,@react-navigation/native
 * Version : v1.1
*/

import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform, Keyboard, StatusBar, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useIsFocused } from '@react-navigation/native';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AmountTextInput, SectionTitle } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { Service } from "../../../Service";
import { ToastView } from "../../Components/Toast";
import { InfoModal } from "../../Components/Modal";
import { _logAppsFlyerEvent, AF_EVENTS } from "../../../Helper";

const MANDATES_DATA = [
    {
        id: 1,
        icon: require('../../../Assets/images/upi.png'),
        name: 'UPI Autopayy',
        caption: 'Fast,instant approval via UPI apps'
    },
    {
        id: 2,
        icon: require('../../../Assets/images/arrow-swap.png'),
        name: 'Bank eNACH',
        caption: 'Approve using your bank login'
    },
];

export default function CreateMandate(props) {

    // navigation variables
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // reference variables
    const amountRef = useRef();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [amount, setAmount] = useState('100000');
    const [amountError, setAmountError] = useState('');
    const [showmandateSuccessModal, setShowmandateSuccessModal] = useState(false);
    const [selectedMandateId, setSelectedMandateId] = useState(1);

    useEffect(() => {
        if (isFocused) {
            if (props.route.params?.create_mandate == true) {
                setShowmandateSuccessModal(true);
            }
        }
    }, [isFocused]);

    useEffect(() => {
        setAmountError('');
    }, [amount]);

    const _close = () => {
        navigation.goBack();
    }

    // validating otp
    const _validateFields = () => {
        if (amount.length == 0) {
            setAmountError('Please provide your amount information');
            amountRef.current?.focus();
            return false;
        }
        if (amount == 0) {
            setAmountError('Please provide your amount information');
            amountRef.current?.focus();
            return false;
        }
        return true;
    }

    // handling back to home
    const _backToHome = () => {
        setShowmandateSuccessModal(false);
        navigation.popToTop();
    }

    // API - creating mandate
    const _createMandate = async () => {
        let is_valid = _validateFields();

        if (is_valid) {
            let get = false;
            let api = 'mandate/check';
            let params = {
                create: true,
                Platform: 'mobile',
                mandate_type: selectedMandateId == 1 ? 'UPI' : 'E_MANDATE'
            };

            try {
                Keyboard.dismiss();
                setApiLoading(true);
                let response = await Service(get, api, params, undefined, true);
                console.log(api, 'response |', response, params);
                
                if (response.status_code == 200) {
                    if (response.data.mandate_url != null) {
                        navigation.navigate("webview", {
                            type: 2,
                            url: response.data.mandate_url,
                            title: 'Create Bank Mandate for SIP',
                            navigateId: "create-mandate",
                            isAuthflow: false
                        });
                    }
                    setApiLoading(false);
                } else {
                    setApiLoading(false);
                    Toast.show({ type: 'failure', text1: response.message });
                }
            } catch (err) {
                console.log(api, 'catch error |', err);
            }
        }
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();
        return isFocused ? <StatusBar {...props} /> : null;
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            {/* <Statusbar type={1} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.LAVENDER_MIST} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne]}>

                <ScrollView style={[Styles.flexOne]}
                    keyboardShouldPersistTaps={'always'}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    overScrollMode={'never'}>

                    <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                        <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                            <View style={[Styles.row, Styles.spaceBetween, Styles.padding16, Styles.marginBottom16]}>
                                <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                    Create Mandate
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _close()}
                                    style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width20}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>
                            </View>

                            <View style={[Styles.paddingBottom32]}> 
                                    {
                                        MANDATES_DATA.map((item, index) => {
                                            return (
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginHorizontal16, Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, { borderColor: '#BFD8FE' }, index == 0 && [Styles.marginBottom16]]}
                                                    onPress={() => {
                                                        _logAppsFlyerEvent(AF_EVENTS.MANDATE_TYPE_SELECTED, { mandate_type: item.id == 1 ? 'UPI' : 'E_MANDATE' });
                                                        setSelectedMandateId(item.id);
                                                    }}>
                                                    <View style={[Styles.rowCenter]}>
                                                        <View style={[Styles.heightWidth32, Styles.center, Styles.borderRadius8, { backgroundColor: '#EFF5FF' }]}>
                                                            <Image source={item.icon}
                                                                resizeMode={'contain'}
                                                                style={[Styles.heightWidth24]} />
                                                        </View>

                                                        <View style={[Styles.marginLeft8]}>
                                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginBottom4]}>
                                                                {item.name}
                                                            </Text>
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                {item.caption}
                                                            </Text>
                                                        </View>
                                                    </View>

                                                    <Icon name={(item.id == selectedMandateId) ? 'active-radio' : 'radio'}
                                                        color={(item.id == selectedMandateId) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                                        size={CONSTANTS.Width18} />
                                                </TouchableOpacity>
                                            )
                                        })
                                    }
                            </View>
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.backgroundColorMilkWhite]}>
                    <PrimaryButton label={'Continue'}
                        loading={apiLoading}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={_createMandate} />
                </View>
            </KeyboardAvoidingView>

            {/* mandate creation success modal */}
            {
                (showmandateSuccessModal) && (
                    <InfoModal show={showmandateSuccessModal}
                        image={require('../../../Assets/images/success.png')}
                        title={'Mandate Created Successfully'}
                        description={'You can now enable auto-debit for your transactions seamlessly.'}
                        primaryBtnTxt={'Back to Home'}
                        onPrimarySubmit={_backToHome} />
                )
            }

            {/* Toast view */}
            <ToastView />
        </SafeAreaView>
    )
}