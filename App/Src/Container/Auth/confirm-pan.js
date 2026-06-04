/* File : confirm-pan.js
 * Description : pan confirmation screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-splash-screen,react-native-toast-message,@react-native-community/netinfo
 * version : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, AppState, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Keyboard, Platform, Linking, Image } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { PrimaryButton } from '../../Components/Button';
import { CustomInputV2 } from '../../Components/FormElement';
import { Service } from '../../../Service';
import { _getSignupProgress, _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';
import { NRIWarningModal } from '../../Components/Modal';
import { Store } from '../../../Store';
import { useSelector } from 'react-redux';

export default function ConfirmPAN(props) {

    // navigation variables
    const navigation = useNavigation();
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    // reference variables
    const panRef = useRef();
    const nameRef = useRef();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [focusId, setFocusId] = useState('');
    const [pan, setPan] = useState('');
    const [validPan, setValidPan] = useState(false);
    const [panError, setPanError] = useState('');
    const [name, setName] = useState('');
    const [validName, setValidName] = useState(false);
    const [namerError, setNameError] = useState('');
    const [nriModal, setNriModal] = useState(false);

    useEffect(()=> {
        _logAppsFlyerEvent(AF_EVENTS.PAN_SCREEN_VIEWED);
        if (SIGNUP_PROGRESS_DATA?.kyc_data?.status === 'KYC_REJECTED') {
            setPan(SIGNUP_PROGRESS_DATA?.kyc_data?.pan ?? '');
            setName(SIGNUP_PROGRESS_DATA?.kyc_data?.name ?? '');
        }
    }, [])

    useEffect(() => {
        setPanError('');
        let pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
        setValidPan(pan_regex.test(pan));
    }, [pan]);

    useEffect(() => {
        setNameError('');
        setValidName(name.length > 3);
    }, [name]);

    //handle close modal
    function _handleCloseModal() {
        navigation.popToTop()
        setNriModal(false);
    }

    //handle the primary button
    function _handleButton() {
        navigation.popToTop()
        setNriModal(false);
    }

    // fields validation
    const _validateFields = () => {
        let status = true;
        const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
        if (pan.length == 0) {
            setPanError('Provide your PAN card number to continue');
            panRef.current.focus();
            status = false;
        }
        if (pan.length != 10) {
            setPanError('Please provide a valid PAN number');
            panRef.current.focus();
            status = false;
        }
        if (!pan_regex.test(pan)) {
            setPanError('Please provide a valid PAN number');
            panRef.current.focus();
            status = false;
        }
        if (name.length == 0) {
            setNameError('Name is required');
            if (nameRef.current) {
                nameRef.current.focus();
            }
            status = false;
        }
        if (/^[a-zA-Z .]+$/.test(name) == false) {
            setNameError('Enter a valid name');
            if (nameRef.current) {
                nameRef.current.focus();
            }
            status = false;
        }
        return status;
    }

    // API - checking KYC status
    const _confirmPAN = async () => {
        let is_valid = _validateFields();
        if (is_valid) {
            let api = 'kyc/check-kyc-status';
            let get = false;
            let params = {
                pan: pan,
                name: name,
            }

            try {
                _logAppsFlyerEvent(AF_EVENTS.PAN_SUBMITTED);
                Keyboard.dismiss();
                setApiLoading(true);
                let response = await Service(get, api, params, undefined, true);
                console.log(api, 'response |', response, params);

                if (response.status_code == 200) {
                    _logAppsFlyerEvent(AF_EVENTS.PAN_VERIFICATION_SUCCESS);
                    let is_nri = Store.getState().Reducer.SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri;
                    if (response.data?.is_kyc_compliant == false && is_nri == true) {
                        setNriModal(true);
                    } else {
                        navigation.replace('authPersonalDetails');
                    }
                } else {
                    _logAppsFlyerEvent(AF_EVENTS.PAN_VERIFICATION_FAILED);
                    Toast.show({ type: 'failure', text1: response.message });
                }
                setApiLoading(false);
            } catch (error) {
                _logAppsFlyerEvent(AF_EVENTS.PAN_VERIFICATION_FAILED);
                console.log(api, 'catch error |', error)
            }
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                {/* custom header */}
                <CustomHeader type={1}
                    isV2={true}
                    label={"Account setup"} />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[Styles.paddingHorizontal16, Styles.marginTop16]}>

                    {/* pan */}
                    <CustomInputV2 id={'pan'}
                        label={`10 Digit PAN*`}
                        placeholder={'IHRPK2866H'}
                        value={pan}
                        autoCapitalize='character'
                        focusId={focusId}
                        editable={true}
                        inputRef={panRef}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        validInput={validPan}
                        returnKeyType={'next'}
                        keyboardType={'default'}
                        secureTextEntry={false}
                        autoCompleteType={'off'}
                        selectionColor={COLORS.GREY}
                        error={panError}
                        maxLength={10}
                        onFocus={() => setFocusId('pan')}
                        onEndEditing={() => setFocusId('')}
                        onSubmitEditing={() => { nameRef.current?.focus() }}
                        onChangeText={value => {
                            setPan(value?.toUpperCase());
                        }} />

                    {/* name */}
                    <CustomInputV2 id={'name'}
                        label={`Name as per PAN*`}
                        placeholder={'JOHN DOE'}
                        value={name}
                        autoCapitalize='words'
                        focusId={focusId}
                        editable={true}
                        inputRef={nameRef}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        validInput={validName}
                        returnKeyType={'done'}
                        keyboardType={'default'}
                        secureTextEntry={false}
                        autoCompleteType={'off'}
                        selectionColor={COLORS.GREY}
                        error={namerError}
                        maxLength={null}
                        onFocus={() => setFocusId('name')}
                        onEndEditing={() => setFocusId('')}
                        onSubmitEditing={() => { nameRef.current?.blur() }}
                        onChangeText={value => {
                            setName(value);
                        }} />

                        <Image source={require('../../../Assets/images/pan.png')}
                            resizeMode={'contain'}
                            style={[Styles.Width246, Styles.height240, Styles.alignSelfCenter, Styles.marginTop28]} />
                </ScrollView>

                {/* get started button */}
                <View style={[Styles.padding16]}>
                    <PrimaryButton label={"Confirm PAN"}
                        loading={apiLoading}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _confirmPAN()} />
                </View>

                {
                    (nriModal == true) &&
                    <NRIWarningModal show={nriModal}
                        onClose={() => _handleCloseModal()}
                        onPress={_handleButton} />
                }
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}