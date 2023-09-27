
/* File : create-ticket.js
 * Description : create ticket file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/


import React, { useState, useEffect, useRef } from "react";
import { View, Text, SafeAreaView, TouchableOpacity } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomTextInput } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";

export default function CreateTicket(props) {

    // useRef variables
    const subjectRef = useRef();

    //useState variables
    const [subject, setSubject] = useState('');
    const [subjectError, setSubjectError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [data, setData] = useState(props.route.params.data);
    const [apiLoading, setApiLoading] = useState(false);


    useEffect(() => {
        setSubjectError('');
        console.log('data', props.route.params.data)
    }, [])

    const _goBack = () => {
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

    const _handlePrimaryButton = () => {

    }


    return (
        <SafeAreaView style={[Styles.flexOne]}>

            {/* status bar */}
            <Statusbar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.padding16]}>
                        <Text style={[Styles.fontSize18, Styles.lineHeight32, Styles.colorBlack, Styles.poppinsSemiBold]}>
                            {data.title}
                        </Text>
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                        </TouchableOpacity>

                    </View>

                    <View style={[Styles.paddingHorizontal16]}>
                        <CustomTextInput id={'subject'}
                            label={'Subject'}
                            placeholder={'issue with KYC image'}
                            value={subject}
                            autoCapitalize=''
                            focusId={focusId}
                            // editable={true}
                            inputRef={subjectRef}
                            placeholderTextColor={COLORS.LAVENDER_GREY}
                            onFocus={() => _onFocusAnimation('subject')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => subjectRef.current.focus()}
                            returnKeyType={'next'}
                            error={subjectError}
                            onChangeText={value => {
                                setSubject(value);
                            }}
                        />

                        <CustomTextInput id={'subject'}
                            type={1}
                            label={'Describe your issue in detail'}
                            placeholder={'For a better response, kindly include a screenshot or photograph.'}
                            value={subject}
                            autoCapitalize=''
                            focusId={focusId}
                            // editable={true}
                            inputRef={subjectRef}
                            placeholderTextColor={COLORS.LITE_LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('subject')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => subjectRef.current.focus()}
                            returnKeyType={'next'}
                            multiline={true}
                            error={subjectError}
                            onChangeText={value => {
                                setSubject(value);
                            }}
                        />
                    </View>

                    <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14]}>
                        <PrimaryButton label={'Submit'}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={_handlePrimaryButton} />
                    </View>
                </View>
            </View>
        </SafeAreaView>
    )
}