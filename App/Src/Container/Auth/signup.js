

/* File : signup.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, KeyboardAvoidingView, Keyboard } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import DocumentPicker from 'react-native-document-picker';
import Config from "react-native-config";
import { useNavigation } from "@react-navigation/native";

// manual import
import { AuthBanner } from '../../Components/Banner';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { Service } from '../../../Service';


export default function Signup() {

    // useRef varibles
    const nameRef = useRef();
    const phoneRef = useRef();

    const navigation = useNavigation();


    const ALL_TYPES = [DocumentPicker.types.pdf, DocumentPicker.types.images];

    // useState variables
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [phone, setPhone] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [apiLoading, setApiLoading] = useState(false);




    // hide splashScreen 
    useEffect(() => {
        SplashScreen.hide();
        console.log("config type ::=>", Config.ENV);
        Store.dispatch({ type: 'PROFILE', data: [{ name: "user1" }] });
    }, []);

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        console.log('focus id data ::=>',data);
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle otp
    const _handleGetOtp = () => {
        let valid = _validate();
        if (valid == true) {
            Keyboard.dismiss();
            setTimeout(() => {
                navigation.navigate('verifyotp');
                setApiLoading(false);
            }, 1000)

        }
    }
    // validate 
    function _validate() {
        if (!name) {
            nameRef.current.focus();
            setNameError('Name can not be empty.');
            return false;
        }
        else if (!phone) {
            phoneRef.current.focus();
            setPhoneError('Phone number can not be empty.');
            return false;
        } else if (phone.length != 10) {
            phoneRef.current.focus();
            setPhoneError('Phone number can only be ten digits.');
            return false;
        }
        return true;
    }

    // handle document selection 

    async function _handleDocumentSelection() {

        try {
            const response = await DocumentPicker.pick({
                type: ALL_TYPES
            })
            console.log('resopnse ::=>', response);
        } catch (error) {
            console.log('response error ::=>', error);
        }

    }

    // handle redux data
    function _handleReduxData() {
        let user_data = Store.getState().EQPLUS.USER_DATA;
        console.log('this is user data ::=>', user_data);
    }


    // handle api call
    async function _handleApi() {
        let get = true;
        let api = 'https://jsonplaceholder.typicode.com/todos/1';
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log('this is user responce ::=>', response);

        } catch (error) {
            console.log('api call error ::=>', error);
        }

    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={Styles.flexGrowOne}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* auth banner */}
                    <AuthBanner
                        imageurl={require("../../../Assets/images/authbanner1.png")}
                        title={"Welcome"}
                        subtitle={`Start your wealth creation journey by ${"\n"}creating your account.`} />


                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                        <CustomTextInput id={'name'}
                            label={'Enter your name*'}
                            placeholder={'John Honai'}
                            value={name}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={nameRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => phoneRef.current.focus()}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={nameError}
                            onChangeText={text => {
                                setName(text);
                            }} />

                        {/* mobile number input */}
                        <PhoneInput
                            id={'phone'}
                            label={'Mobile number*'}
                            placeholder={'9876543210'}
                            value={phone}
                            focusId={focusId}
                            editable={true}
                            inputRef={phoneRef}
                            returnKeyType={'done'}
                            keyboardType={'number-pad'}
                            onFocus={() => _onFocusAnimation('phone')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => {
                                _handleGetOtp()
                            }}
                            multiline={false}
                            maxLength={10}
                            numberOfLines={1}
                            onChangeText={text => {
                                setPhone(text);
                            }}
                            error={phoneError}
                            selectionColor={COLORS.GREY}
                        />
                    </View>


                    {/* get otp button */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop59]}>
                        <PrimaryButton lable={"Get OTP"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleGetOtp()} />
                    </View>

                    <View style={[Styles.row, Styles.justifyCenter, Styles.marginTop16]}>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlack, Styles.textAlignCenter]}>
                            Already have an account ?
                        </Text>
                        <TouchableOpacity >
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight26, Styles.colorBlue, Styles.marginLeft4]}>
                                Login
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}