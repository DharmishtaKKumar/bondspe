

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
                        
                    <View>
                        <Text>
                            This is Home Page
                        </Text>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}