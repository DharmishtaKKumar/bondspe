/* 
    File: external-portfolio.js
    Description: external portfolio card file
    Author URI : https://evoqins.com
    Integration: @react-navigation/native, react-native-toast-message, @react-navigation/native
    Version: V1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Image, TouchableOpacity, SafeAreaView, StatusBar } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { useIsFocused } from '@react-navigation/native';

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { ExternalFundOtp } from "../../Components/Modal";
import { _getProfile, _getSignupProgress } from "../../../Helper";
import { Service } from "../../../Service";
import { ActivityIndicators } from "../../Components/Activity-Indicator";

export default function ExternalFundsModal(props) {

    //navigation variable
    const navigation = useNavigation();
    
    const panEditRef = useRef(true);

    //useState variable
    const [apiLoading, setApiLoading] = useState(false);
    const [screenLoading, setScreenLoading] = useState(true);
    const [externalOtpModal, setExternalOtpModal] = useState(false);
    const [number, setNumber] = useState([]);
    const [panNum, setPanNum] = useState([]);
    const [pan, setPAN] = useState('');
    const [panError, setPANError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [phone, setPhone] = useState({});
    const [clientData, setClientData] = useState({});

    // callback- initial get data
    useEffect(() => {
        setScreenLoading(true);
        _getUserProfile();
    }, [])


    //handling close button
    const _goBack = () => {
        navigation.goBack();
    }

    //handling apply button
    // const _handleVerifyButton = () => {
    //     setExternalOtpModal(true)
    //     _casInitiate();
    // }

    //handling modal
    const _closeExternalOtpModal = (status) => {
        setExternalOtpModal(status);
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();

        return isFocused ? <StatusBar {...props} /> : null;
    }

    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // API - mf-services/cas/initiate
    async function _casInitiate() {
        console.log('api called===>');
        setApiLoading(true);
        let get = false;
        let api = 'mf-services/cas/initiate';
        let token = null;
        let params = {
            pan: pan
        };

        try {
            let response = await Service(get, api, params, token);
            console.log('pan ====>', response, params);
            if (response.status_code == 200) {
                setClientData(response.data);
                setExternalOtpModal(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            setApiLoading(false);
            // console.log('api error', error);
        }
    }


    // API - Get profile 
    async function _getUserProfile() {
        let profile_data_response = await _getProfile();
        if (profile_data_response.status_code == 200) {
            let profile_data = profile_data_response.data;
            // setNumber(numberDetail.data);
            setPAN(profile_data.pan_full);
            if (profile_data.pan_full.length !=0) {
                panEditRef.current = false;
            }
            console.log('profile_data.phone :: ',profile_data)
            setPhone(profile_data.phone);
        }
        
        setScreenLoading(false);
    }

    return (
        <SafeAreaView style={[Styles.flexOne]}>

            {/* status bar */}
            {/* <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} /> */}
            <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>

                        {/* heading of the page */}
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                            Import external portfolio
                        </Text>

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.backgroundColorSmokeWhite, Styles.paddingHorizontal16, Styles.paddingVertical12]}>
                        <View style={[Styles.row]}>
                            <Image source={require("../../../Assets/images/external_portfolio.png")}
                                resizeMode="contain"
                                style={[Styles.Width58, Styles.height65]} />
                            <View style={[Styles.column, Styles.paddingLeft12, Styles.marginRight16]}>
                                <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                                    Please enter your PAN number
                                </Text>
                                <Text style={[Styles.fontSize12, Styles.poppinsRegular, Styles.lineHeight18, Styles.colorBlack, Styles.alignSelfCenter, Styles.marginRight16]}>
                                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* pan number */}
                    {
                        (screenLoading == true) ?
                            <View style={[Styles.marginTop12, Styles.paddingBottom20]}>
                                <ActivityIndicators />
                            </View>
                            :
                            <View>
                                <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>

                                    <CustomTextInput id={'pan_number'}
                                        label={'PAN number*'}
                                        placeholder={'AZPBH8976S'}
                                        value={pan}
                                        autoCapitalize='characters'
                                        focusId={'focusId'}
                                        editable={panEditRef.current} // if data already present in Profile can disable this
                                        inputRef={null}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('pan_number')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        // onSubmitEditing={() => guardianPanRef.current.blur()}
                                        returnKeyType={'done'}
                                        keyboardType={'default'}
                                        secureTextEntry={false}
                                        autoCompleteType={'off'}
                                        selectionColor={COLORS.GREY}
                                        error={panError}
                                        maxLength={10}
                                        onChangeText={value => {
                                            setPAN(value);
                                        }} />

                                    {/* phone number */}
                                    <PhoneInput id={'phone'}
                                        isCountriesDisabled={true}
                                        countryCode={phone.country_code}
                                        label={'Phone number*'}
                                        placeholder={'Enter phone number'}
                                        value={phone.number}
                                        focusId={focusId}
                                        editable={false}
                                        error={''}
                                        onFocus={() => _onFocusAnimation('phone')}
                                        onBlur={() => _onBlurAnimation()}
                                        onSubmitEditing={() => Keyboard.dismiss()}
                                        // onChangeCountryCode={_handleCountryCode}
                                        onChangeText={()=>{}} />
                                </View>

                                
                           
                            </View>
                    }

                    <View style={[Styles.row, Styles.paddingHorizontal16, Styles.backgroundColorLightOrange, Styles.paddingVertical16, Styles.marginHorizontal16, Styles.borderRadius16]}>
                        <Icon name='info-circle'
                            size={CONSTANTS.Width20}
                            style={[Styles.colorGoldenOrange, Styles.paddingRight8]} />
                        <View style={[Styles.marginRight24]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.poppinsRegular, Styles.colorGoldenOrange, Styles.alignSelfCenter]}>
                                Please make sure the phone has linked with the PAN
                            </Text>
                        </View>
                    </View>

                    {/* cancel and apply button */}
                    <View style={[Styles.row, Styles.paddingTop32, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingBottom16, Styles.justifyFlexEnd, Styles.backgroundColorWhite]}>
                        <View style={[Styles.flexOne, Styles.marginRight8]}>
                            <SecondaryButton
                                label={'Cancel'}
                                loading={false}
                                isDisabled={false}
                                onPress={() => _goBack()}/>
                        </View>
                        <View style={[Styles.flexOne]}>
                            <PrimaryButton
                                label={'Verify'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={() => _casInitiate()}
                            />
                        </View>
                    </View>
                </View>
            </View>


            {
                (externalOtpModal == true) &&
                <ExternalFundOtp show={externalOtpModal}
                    clientDatas={clientData}
                    countryCode= {phone.country_code}
                    number={phone.number}
                    onClose={() => _closeExternalOtpModal(false)} />
            }

        </SafeAreaView >
    )
}