/* 
    File: edit-goal.js
    Description: Edit goal modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/

import React, { useEffect, useState, useRef } from "react";
import { View, Text, Modal, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from "react-native";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AmountTextInput, CustomerSlider, RadioGroup } from "../FormElement";
import { PrimaryButton, SecondaryButton } from "../Button";
import { AmountChip } from "../Chip";
import { SafeAreaView } from "react-native-safe-area-context";

// lumpsum amt data
const LUMPSUM_AMT = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];

export default function EditGoalModal(props) {

    // useRef variables 
    const lumpsumAmtRef = useRef();

    // useState variables
    const [visible, setVisible] = useState(props.show);
    const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
    const [focusId, setFocusId] = useState('');
    const [sipAmt, setSipAmt] = useState(props.sipAmt);
    const [sipAmtError, setSipAmountError] = useState('');
    const [tenure, setTenure] = useState(props.tenure);
    const [selectLumpsum, setSelectLumpsum] = useState(props.lumpsumAmt != 0 ? 1 : 2);
    const [lumpsumAmt, setLumpsumAmt] = useState(props.lumpsumAmt);
    const [lumpsumAmtError, setLumpsumAmtError] = useState('');
    const [minTenure, setMinTenure] = useState(props.minTenure ? props.minTenure : 1);
    const [maxTenure, setMaxTenure] = useState(props.maxTenure ? props.maxTenure : 25);

    // keyboard event listener
    useEffect(() => {
        const keyboardWillShowListener = Keyboard.addListener("keyboardDidShow", (e) => {
            setKeyboardOffsetHeight(e.endCoordinates.height);
        });

        const keyboardWillHideListener = Keyboard.addListener("keyboardDidHide", () => {
            setKeyboardOffsetHeight(0);
        });

        return () => {
            keyboardWillHideListener.remove();
            keyboardWillShowListener.remove();
        };
    }, []);

    // show modal
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // clear error msg
    useEffect(() => {
        setSipAmountError('');
    }, [sipAmt]);

    // clear lumpsum error msg
    useEffect(() => {
        setLumpsumAmtError('');
    }, [lumpsumAmt]);

    //close modal
    const _onClose = () => {
        props.onClose();
    };

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handling slider
    function _handleSlider(step) {
        setTenure(step);
    }

    //handling changing event in slider
    function _handleChangeValue(value) {
        setTenure(value);
    }

    // handling radio button
    function _handleSelectItem(data) {
        setSipAmountError('');
        setLumpsumAmtError('');
        if (data == 1) {
            setSelectLumpsum(data);
        } else {
            setSelectLumpsum(data);
            setLumpsumAmt(0);
        }
    }
    
    // handle amount selection
    function _handleAmount(amount) {
        setLumpsumAmt(amount);
    }

    // handling go back
    const _goBack = () => {
        props.onClose(false);
    }

    //validating the field
    const validateField = () => {
        if (Number(sipAmt) == 0 && selectLumpsum == 2) {
            setSipAmountError('SIP amount required');
            return false;
        } if (selectLumpsum == 1) {
            if (Number(lumpsumAmt) === 0) {
                setLumpsumAmtError('Lumpsum amount required');
                return false;
            }
        }
        return true;
    };

    // handling update button
    const _handleUpdate = () => {
        const is_valid = validateField();
        if (is_valid) {
            props.onUpdate(sipAmt, lumpsumAmt, tenure);
        }
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}
            onRequestClose={() => _goBack()}>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
                enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
                style={[Styles.flexOne, Styles.backgroundColorBlur]}
                keyboardShouldPersistTaps={'always'}>

                {/* close modal */}
                <TouchableWithoutFeedback>
                    <View style={[Styles.flexGrowOne, Styles.backgroundColorBlur]} />
                </TouchableWithoutFeedback>


                <SafeAreaView style={[Styles.maxHeightFull70, Styles.justifyFlexEnd, Styles.backgroundColorBlur]}>
                    <View style={[Styles.backgroundColorWhite, Styles.paddingVertical16, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}>

                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingBottom24]}>
                            <Text style={[Styles.fontSize18, Styles.poppinsSemiBold, Styles.lineHeight32, Styles.colorBlack]}>
                                Edit details
                            </Text>

                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.heightWidth32, Styles.borderRadius38, Styles.backgroundColorTealishBlue, Styles.center]}
                                onPress={() => _onClose(false)}>
                                <Icon name={'close'}
                                    size={CONSTANTS.Width20}
                                    color={COLORS.BLACK} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}
                            scrollEnabled={true}
                            bounces={false}
                            overScrollMode={'never'}>

                            {/* sip amount input */}
                            <View style={[ Styles.paddingHorizontal16]}>
                                <AmountTextInput id={'sipAmt'}
                                    type={1}
                                    label={'Monthly SIP amount*'}
                                    placeHolder={'3,00,000'}
                                    value={sipAmt}
                                    focusId={focusId}
                                    error={sipAmtError}
                                    keyboardType={'number-pad'}
                                    maxLength={8}
                                    returnKeyType={'done'}
                                    onFocus={() => _onFocusAnimation('sipAmt')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onChangeText={(value) => {
                                        setSipAmt(value);
                                    }}
                                />
                            </View>

                            {/* tenure value */}
                            <View style={[Styles.paddingHorizontal16]}>
                                <View style={[Styles.row, Styles.spaceBetween]}>
                                    <Text style={[Styles.fontSize12, Styles.poppinsMedium, Styles.lineHeight14, Styles.colorBlack]}>
                                        {'Tenure*'}
                                    </Text>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                        {(tenure == 1) ? tenure + ' Yr' : tenure + ' Yrs'}
                                    </Text>
                                </View>

                                <CustomerSlider min={minTenure}
                                    max={maxTenure}
                                    values={[tenure]}
                                    sliderLength={CONSTANTS.Width328}
                                    extraFrontLine={true}
                                    step={1}
                                    showMinMaxLabel={true}
                                    minSuffices={' Yr'}
                                    maxSuffices={' Yrs'}
                                    onValuesChange={(value) => _handleSlider(value)}
                                    onValueVaries={(value) => _handleChangeValue(value)} />
                            </View>

                            {/* lumpsum radio button */}
                            <View>
                                <RadioGroup
                                    label={'Do you wish to invest a lumpsum amount now?'}
                                    addMargin={true}
                                    data={LUMPSUM_AMT}
                                    selectedItem={selectLumpsum}
                                    onSelectItem={_handleSelectItem} />
                            </View>

                            {/* lumpsumAmt input */}
                            {
                                (selectLumpsum == 1) &&
                                <View style={[Styles.borderRadius16, Styles.marginHorizontal16, Styles.marginBottom22, Styles.backgroundColorSmokeWhite, Styles.marginTop24]}>
                                    <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                        <AmountTextInput id={'lumpsum_amount'}
                                            type={1}
                                            label={'Lumpsum amount'}
                                            placeHolder={'0'}
                                            value={lumpsumAmt}
                                            focusId={focusId}
                                            error={lumpsumAmtError}
                                            inputRef={lumpsumAmtRef}
                                            keyboardType={'number-pad'}
                                            maxLength={8}
                                            returnKeyType={'done'}
                                            onFocus={() => _onFocusAnimation('lumpsum_amount')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onChangeText={(value) => {
                                                setLumpsumAmt(value);
                                            }} />
                                    </View>
                                    {/* amount chip */}
                                    <AmountChip
                                        onSelectAmount={_handleAmount} />
                                </View>
                            }
                        </ScrollView>

                        {/* button */}
                        <View style={[Styles.rowCenter, Styles.paddingTop24, Styles.paddingHorizontal16]}>
                            <View style={[Styles.flexOne, Styles.paddingRight8]}>
                                <SecondaryButton
                                    label={'Cancel'}
                                    onPress={_goBack} />
                            </View>

                            <View style={[Styles.flexOne]}>
                                <PrimaryButton
                                    label={"Update"}
                                    onPress={_handleUpdate} />
                            </View>
                        </View>

                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView>
        </Modal >
    )
}