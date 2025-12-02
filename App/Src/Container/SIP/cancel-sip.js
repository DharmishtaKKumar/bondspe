/* 
    File: cancel-SIP.js
    Description: cancel sip modal
    Author URI : https://evoqins.com
    Integration: @react-navigation/native, react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState, useRef, createRef } from "react";
import { View, Text, StatusBar, BackHandler, TouchableOpacity, Image, ActivityIndicator, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, StackActions } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { useIsFocused } from '@react-navigation/native';

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import primary from "../../Components/Button/primary";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { Dropdown } from "../../Components/FormElement";
import { Service } from "../../../Service";

export default function CancelSIP(props) {

    //useRef variable
    const scrollRef = useRef();

    //navigation variables
    const navigation = useNavigation();

    //useState variable
    const [reasonData, setReasonData] = useState([]);
    const [apiLoading, setApiLoading] = useState(false);
    const [reasonId, setReasonId] = useState(null);
    const [reasonError, setReasonError] = useState('');
    const [canceldata, setCancelData] = useState(props.route.params.canceldata);

    useEffect(() => {
        _sipCancelReason();
    }, [reasonData]);

    useEffect(() => {
        setReasonError('');
    }, [reasonId]);

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();
        return isFocused ? <StatusBar {...props} /> : null;
    }

    //close modal
    const _onClose = () => {
        navigation.goBack();
    }

    //handle validations
    const _validate = () => {
        if (reasonId === null) {
            setReasonError('Reason is required');
            return false;
        }
        return true;
    }

    //handle cancel sip
    const _cancelled = () => {
        let valid = _validate();
        if (valid == true) {
            setApiLoading(true);
            _cancelSip();
        }
    }

    //handle dropdown of reason  
    const _handleDropdown = (data, status) => {
        setReasonId(data);
        setReasonData(data.reason);
    }

    //API - list of reasons for cancel sip
    async function _sipCancelReason() {
        let get = true;
        let api = 'sip/cancel-reason';
        let params = null;

        try {
            let response = await Service(get, api, params);
            // console.log('response,,,', response);
            if (response.status_code == 200) {
                setReasonData(response.data);
            } else {
                console.log('error');
            }
        } catch (error) {
            // console.log('api error', error);
        }
    };

    // API - Cancel sip
    async function _cancelSip() {
        setApiLoading(true);
        let get = false;
        let api = 'sip/cancel';
        let params = {
            sip_id: canceldata.sip_id,
            cancellation_reason_id: reasonId
        }
        try {
            let response = await Service(get, api, params, undefined, true);
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: 'SIP cancellation request submitted successfully.' });
                navigation.goBack();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (err) {
            console.log('err', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne]}
            edges= {CONSTANTS.edges}>

            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
                {
                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        contentContainerStyle={[Styles.flexGrowOne, Styles.backgroundTransparent, Styles.justifyFlexEnd]}
                        ref={scrollRef}
                        showsVerticalScrollIndicator={false}>
                        <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                            <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>

                                {/* heading of the page */}
                                <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                    Cancel SIP
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_onClose}
                                    style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width20}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>
                            </View>


                            <View style={[Styles.marginHorizontal16]}>
                                <Dropdown label={'Reason for cancelling SIP*'}
                                    type={'cancelSip'}
                                    data={reasonData}
                                    selectedId={reasonId}
                                    placeholder={'Select'}
                                    error={reasonError}
                                    onSelect={(id, status, item) => _handleDropdown(id, status, item)} />
                            </View>

                            <View style={[Styles.row, Styles.paddingTop24, Styles.paddingBottom24, Styles.paddingHorizontal16]}>
                                <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                    <SecondaryButton label={'Close'}
                                        loading={apiLoading}
                                        onPress={_onClose} />
                                </View>

                                <View style={[Styles.flexOne]}>
                                    <PrimaryButton label={"Continue"}
                                        loading={apiLoading}
                                        onPress={_cancelled} />
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                }
            </View>

        </SafeAreaView>

    )
}