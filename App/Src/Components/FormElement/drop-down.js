
/*
 *   File : dropdown-input.js
 *   Description : Dropdown Text input component
 *   Author URI : https://evoqins.com
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, FlatList, TextInput } from "react-native";

import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Country, IncomeSource, Occupation, State } from "../Modal";

export default function Dropdown(props) {

    const [occupationId, setOccupationId] = useState(null);
    const [incomeSource, setIncomeSource] = useState(null);
    const [country, setCountry] = useState(null);
    const [state, setState] = useState(null);
    const [placeholder, setPlaceholder] = useState(props.placeholder);
    const [value, setValue] = useState('');
    const [showModal, setShowModal] = useState(false);


    const _handleModal = (status) => {
        setShowModal(status)
        console.log('pressed')
    }

    const _closeModal = (status, id) => {
        setShowModal(status);
    }

    const _handleDropdowns = (status, id, name) => {
        setValue(name);
        console.log('handle drop', status, id)
    }

    let { id, validInput, inputButton, error, focusId } = { ...props };
    console.log('this is input button ::=>', inputButton);
    console.log('this is input validInput ::=>', validInput);

    return (
        <View>

            {/* title of the dropdown input */}
            <View style={[Styles.marginBottom8]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                    {props.label}
                </Text>
            </View>


            <View style={[
                ((validInput && focusId == id) || (validInput)) ? Styles.borderColorDarkGreen : (focusId == id) ? Styles.borderColorBlue : Styles.borderColorLiteLightGrey]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    disabled={props.disabled && props.disabled}
                    onPress={() => _handleModal(true)}>
                    <TextInput value={value}
                        placeholder={placeholder}
                        editable={false}
                        selectionColor={COLORS.LAVENDER_GREY}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        cursorColor={COLORS.PRIMARY_COLOR}
                        style={[Styles.fullWidth, Styles.height52, Styles.backgroundColorWhite, Styles.poppinsMedium, Styles.fontSize14, Styles.borderRadius12, Styles.borderWidth1, Styles.borderColorLiteLightGrey, Styles.colorBlack, Styles.paddingHorizontal16]}
                        pointerEvents='none' />

                    <View style={[Styles.position, Styles.alignSelfFlexEnd, Styles.paddingHorizontal16, Styles.paddingVertical14]}>
                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            color={COLORS.BLACK} />
                    </View>

                    {
                        showModal == true &&
                        (
                            (props.type == 'occupation') ?
                                <Occupation show={showModal}
                                    onClose={() => _closeModal(false)}
                                    selectedId={occupationId}
                                    onSelect={(id, status, name) => _handleDropdowns(id, status, name, 1)} />
                                :
                                (props.type == 'incomeSource') ?
                                    <IncomeSource show={showModal}
                                        onClose={() => _closeModal(false)}
                                        selectedId={incomeSource}
                                        onSelect={(id, status, name) => _handleDropdowns(id, status, name, 2)} />
                                    :
                                    (props.type == 'country') ?
                                        <Country show={showModal}
                                            onClose={() => _closeModal(false)}
                                            selectedId={country}
                                            onSelect={(id, status, name) => _handleDropdowns(id, status, name, 3)} />
                                        :
                                        (props.type == 'state') ?
                                            <State show={showModal}
                                                onClose={() => _closeModal(false)}
                                                selectedId={state}
                                                onSelect={(id, status, name) => _handleDropdowns(id, status, name, 4)} />
                                            :
                                            null
                        )

                    }
                </TouchableOpacity>
            </View>


            {/* error */}
            <View style={[Styles.height24, Styles.marginTop4]}>
                {
                    props.error && props.error.length != 0 &&
                    <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorRed]}
                        numberOfLines={1}>
                        {(validInput) ? error : '* ' + error}
                    </Text>
                }
            </View>
        </View>
    );
}

