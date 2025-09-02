/* File : create-ticket.js
 * Description : create ticket file
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native, react-native-toast-message,@react-navigation/native
 * Version : v1.1
*/

import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform, Keyboard, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { useIsFocused } from '@react-navigation/native';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomTextInput, FileSelector } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { Service } from "../../../Service";

export default function CreateTicket(props) {

    // useRef variables
    const subjectRef = useRef();
    const summaryRef = useRef();
    const navigation = useNavigation();

    //useState variables
    const [subject, setSubject] = useState('');
    const [subjectError, setSubjectError] = useState('');
    const [summary, setSummary] = useState('');
    const [summaryError, setSummaryError] = useState('');
    const [image, setImage] = useState('');
    const [imageError, setImageError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [queryType, setQueryType] = useState(props.route.params.data);
    const [apiLoading, setApiLoading] = useState(false);
    const [newTicket, setNewTicket] = useState([]);

    useEffect(() => {
        setSubjectError('');
    }, [subject]);

    useEffect(() => {
        setSummaryError('');
    }, [summary]);

    useEffect(() => {
        setImageError('');
    }, [image]);

    const _close = () => {
        navigation.goBack();
    }
    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    //handling the statusbar
    function FocusAwareStatusBar(props) {
        const isFocused = useIsFocused();
        return isFocused ? <StatusBar {...props} /> : null;
    }

    //handling validation
    const _validate = () => {
        if (subject.length == 0) {
            setSubjectError('Please specify the subject of your request');
            subjectRef.current.focus();
            return false;
        } else if (summary.length == 0) {
            setSummaryError('Please provide a detailed summary of your request');
            summaryRef.current.focus();
            return false;
        } 
        // else if (image.length == 0) {
        //     setImageError('Please upload a clear image');
        //     return false;
        // }
        return true;
    }

    //file selection
    function _handleFileSelect(data) {
        setImage(data);
    }

    //handling primary button
    const _handlePrimaryButton = () => {
        Keyboard.dismiss();
        const is_valid = _validate();
        if (is_valid) {
            setApiLoading(true);
            _newTicket();
        }
    }

    // API- list of tickets
    async function _newTicket() {
        setApiLoading(true);
        let get = false;
        let api = 'support/new-ticket';
        let params = {
            query_type: queryType.id,
            subject: subject,
            description: summary,
            image_url: image,
        };

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setNewTicket(response.data);
                Toast.show({ type: 'success', text1: response.message });
                navigation.navigate('support');
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (error) {
            console.log('catch');
            setApiLoading(false);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne]}
            edges= {['top', 'bottom']}>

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
                            <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>
                                <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                    {queryType.title}
                                </Text>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _close()}
                                    style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2]}>
                                    <Icon name={'close'}
                                        size={CONSTANTS.Width20}
                                        color={COLORS.BLACK} />
                                </TouchableOpacity>

                            </View>

                            <View style={[Styles.paddingHorizontal16]}>
                                <CustomTextInput id={'subject'}
                                    label={'Subject*'}
                                    placeholder={'Eg: Why my KYC got rejected'}
                                    value={subject}
                                    autoCapitalize=''
                                    editable={true}
                                    focusId={focusId}
                                    inputRef={subjectRef}
                                    placeholderTextColor={COLORS.LAVENDER_GREY}
                                    onFocus={() => _onFocusAnimation('subject')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => summaryRef.current.focus()}
                                    returnKeyType={'next'}
                                    error={subjectError}
                                    onChangeText={value => {
                                        setSubject(value);
                                    }} />

                                <CustomTextInput id={'summary'}
                                    type={1}
                                    label={'Describe your issue in detail*'}
                                    placeholder={'For a better response, kindly include a screenshot or photograph.'}
                                    value={summary}
                                    autoCapitalize='sentence'
                                    focusId={focusId}
                                    inputRef={summaryRef}
                                    placeholderTextColor={COLORS.LAVENDER_GREY}
                                    onFocus={() => _onFocusAnimation('summary')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => summaryRef.current.focus()}
                                    returnKeyType={'done'}
                                    multiline={true}
                                    error={summaryError}
                                    onChangeText={value => {
                                        setSummary(value);
                                    }} />
                            </View>

                            <View style={[Styles.marginBottom32]}>
                                <FileSelector label={"Upload*(max. 5mb)"}
                                    fileName={image}
                                    error={imageError}
                                    docType={'image'}
                                    onRemoveDoc={() => setImage('')}
                                    onToastError={_handleToastError}
                                    onSelect={_handleFileSelect} />
                            </View>
                        </View>
                    </View>
                </ScrollView>

                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.backgroundColorMilkWhite]}>
                    <PrimaryButton label={'Submit'}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handlePrimaryButton} />
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}