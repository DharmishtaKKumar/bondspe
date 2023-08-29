

/* File : home.js
 * Description : home screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React, { useState, useEffect, useRef, useContext } from 'react';
import { View, Text, Button, ScrollView, SafeAreaView, KeyboardAvoidingView } from 'react-native';
import SplashScreen from "react-native-splash-screen";
import DocumentPicker from 'react-native-document-picker';
import Config from "react-native-config";
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { AuthBanner } from '../../Components/Banner';
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomTextInput, PhoneInput } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { AuthContext } from '../../../Navigator/route';


export default function Home() {

    // useRef variables
    const nameRef = useRef();
    const phoneRef = useRef();

    // usecontect variable
    const { signOut } = useContext(AuthContext);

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

    // handle sign out 
    function _handleSignout() {
        signOut(true);
    }

    // add goal
    async function _addGoal(){
        app_installation_status = await EncryptedStorage.getItem('@ACCESS_TOKEN');
        console.log('app_installation_status ::=>',app_installation_status);
        if (app_installation_status == null){
            signOut(false);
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

                    <PrimaryButton lable={"Sign out"}
                        loading={apiLoading}
                        onPress={() => _handleSignout()} />

                    <View style={[Styles.marginTop10]}>
                        <PrimaryButton lable={"Add Goal"}
                            loading={apiLoading}
                            onPress={() => _addGoal()} />

                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}