
/* File : edit-sip.js
 * Description : edit sip file
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, SafeAreaView, StatusBar, BackHandler, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AmountTextInput } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";
import { CustomHeader } from "../../../Navigator/Tab";
import { SIPDatesModal } from "../../Components/Modal";

const SIP_DATES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];

export default function EditSip(props) {

    //navigation 
    const navigation = useNavigation();

    // useRef variable
    const sipRef = useRef();

    const [editData, setEditData] = useState(props.route.params.data);
    const [sip, setSip] = useState(0);
    const [focusId, setFocusId] = useState('');
    const [sipError, setSipError] = useState('');
    const [sipCalendarVisible, setSipCalendarVisible] = useState(false);
    const [sipDatesAllowed, setSipDatesAllowed] = useState([2, 5, 8]);
    const [sipDate, setSipDate] = useState(5);
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        setEditData(props.route.params.data);
    }, [props.route.params.data]);
    console.log('editData', editData)

    // preventing hardware back button when api is in progress
    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true)
        return () => backHandler.remove()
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
    };

    // handle sip calender
    function _handleSipCalender() {
        setSipCalendarVisible(true);
        console.log('sip calender working');
    }

    // handling sip date picker
    function _handleDatePicker(date) {
        setSipDate(date.toString());
        setSipCalendarVisible(false);
    }

    return (
        <SafeAreaView style={[Styles.flexOne]}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.BLUR} />

            <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>

                <View style={[Styles.backgroundColorWhite, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.marginBottom16]}>

                        {/* heading of the page */}
                        <CustomHeader
                            type={1}
                            label={'Edit SIP'} />

                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.paddingTop16, Styles.paddingRight16]}
                            onPress={() => _goBack()}>
                            <Icon name={'close'}
                                size={CONSTANTS.Width20}
                                style={[Styles.backgroundColorTealishBlue, Styles.alignSelfCenter, Styles.borderRadius20, Styles.padding2, Styles.colorBlack]} />
                        </TouchableOpacity>
                    </View>

                    <View style={[Styles.marginLeft16, Styles.marginRight16, Styles.marginBottom24, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                        <View style={[Styles.paddingHorizontal16, Styles.row, Styles.paddingVertical12]}>
                            <Image source={editData.image}
                                style={[Styles.heightWidth44]} />

                            <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                                <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsSemiBold, Styles.colorBlack,]}>
                                    {editData.title}
                                </Text>
                            </View>
                        </View>
                    </View>
                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlack]}>
                            Monthly SIP amount
                        </Text>
                        <AmountTextInput id={'sip'}
                            placeHolder={'0'}
                            value={sip}
                            error={sipError}
                            editable={true}
                            focusId={focusId}
                            inputRef={sipRef}
                            maxLength={7}
                            selectionColor={COLORS.GREY}
                            keyboardType={'number-pad'}
                            returnKeyType={'done'}
                            onFocus={() => _onFocusAnimation('sip')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => sipRef.current.blur()}
                            onChangeText={(value) => {
                                setSip(value);
                            }} />
                    </View>

                    <View style={[Styles.backgroundColorPeriwinkle, Styles.marginHorizontal62, Styles.borderRadius24]}>

                        <TouchableOpacity
                            activeOpacity={CONSTANTS.activeOpacity}
                            onPress={_handleSipCalender}
                            style={[Styles.row, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.fontSize12, Styles.paddingVertical8, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorBlack]}>
                                SIP date 20th of every month
                            </Text>
                            <Icon name={'smallback-arrow'}
                                size={CONSTANTS.Width24}
                                style={[Styles.colorBlack, Styles.paddingLeft8, Styles.paddingTop4]} />
                        </TouchableOpacity>

                    </View>

                    <View style={[Styles.marginTop32, Styles.marginBottom16, Styles.paddingHorizontal16]}>
                        <PrimaryButton label={"Save"}
                            loading={apiLoading}
                            isDisabled={false} />
                    </View>
                </View>
            </View>

            {/* sip calender modal */}
            <SIPDatesModal show={sipCalendarVisible}
                data={SIP_DATES}
                datesAllowed={sipDatesAllowed}
                defaultDate={sipDate}
                onClose={() => setSipCalendarVisible(false)}
                onSelectDate={_handleDatePicker} />
        </SafeAreaView>

    )
}