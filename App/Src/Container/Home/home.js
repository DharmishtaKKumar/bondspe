

/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Button, ScrollView, SafeAreaView, KeyboardAvoidingView } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import DocumentPicker from 'react-native-document-picker';
import Config from "react-native-config";

// manual import
import { AuthBanner } from '../../Components/Banner';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { Service } from '../../../Service';


export default function Home() {

    // useRef varibles
    const nameRef = useRef();
    const phoneRef = useRef();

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
    const _onFocusAnimation = data => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle otp
    const _handleGetOtp = () => {
        console.log('get otp ');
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

                    <Text style={{ fontSize: 30, color: 'green', textAlign: 'center' }}>{Config.HELLO_WORLD}</Text>

                    <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                        <CustomTextInput id={'name'}
                            label={'Enter your name*'}
                            placeholder={'John Honai'}
                            value={name}
                            autoCapitalize='none'
                            focusId={focusId}
                            editable={true}
                            inputRef={nameRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => nameRef.current.focus()}
                            returnKeyType={'next'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.LIGHT_GREY}
                            error={nameError}
                            onChangeText={text => {
                                setName(text);
                            }} />

                        {/* mobile number input */}
                        <PhoneInput
                            id={'phone'}
                            label={'Mobile number*'}
                            placeholder={'0000000000'}
                            value={phone}
                            focusId={focusId}
                            editable={true}
                            inputRef={phoneRef}
                            returnKeyType={'done'}
                            keyboardType={'number-pad'}
                            onFocus={() => _onFocusAnimation('phone')}
                            onEndEditing={() => {
                                _onBlurAnimation();
                            }}
                            onSubmitEditing={() => {
                                phoneRef.current.blur();
                                _handleGetOtp()
                            }}
                            multiline={false}
                            maxLength={10}
                            numberOfLines={false}
                            onChangeText={text => {
                                setPhone(text);
                            }}
                            error={phoneError}
                        />

                    </View>



                    {/* get otp button */}
                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"Get OTP"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleGetOtp()} />
                    </View>

                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"Get Redux Data"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleReduxData()} />
                    </View>

                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"Upload Doucument"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleDocumentSelection()} />
                    </View>

                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"API Checking"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleApi()} />
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}