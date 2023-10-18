
/*
 *   File : dropdown-input.js
 *   Description : Dropdown Text input component
 *   Author URI : https://evoqins.com
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, FlatList, TextInput } from "react-native";
import { useSelector } from "react-redux";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Country, IncomeSource, Occupation, State, AddressProof, AccountProof, Relation, TaxProof } from "../Modal";

export default function Dropdown(props) {

    const KYC_RELATIONSHIP_DATA= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.kyc_relationship ? state.Reducer.USER_KYC_DATA.kyc_relationship : [] );
    const NOMINEE_MINOR_RELATIONSHIP_DATA= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.nominee_minor_relation ? state.Reducer.USER_KYC_DATA.nominee_minor_relation : [] );
    // useState variable
    const [data, setData] = useState([]);
    const [occupationId, setOccupationId] = useState(null);
    const [incomeSource, setIncomeSource] = useState(null);
    const [country, setCountry] = useState(null);
    const [state, setState] = useState(null);
    const [addressProof, setAddressProof] = useState(null);
    const [bankAccountProof, setBankAccountProof] = useState(null);
    const [taxProof, setTaxProof] = useState(null);
    const [relation, setRelation] = useState(null);
    const [guardianRelation, setGuardianRelation] = useState(null);
    const [placeholder, setPlaceholder] = useState(props.placeholder);
    const [value, setValue] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    // initial data
    useEffect(() => {
        // console.log('props.data rel:: ',props.data)
        setData(props.data);
        setSelectedId(props.selectedId);
    }, [props.data, props.selectedId]);

    // initial find select id
    useEffect(() => {
        // console.log('data ::=>', props.data);
        // console.log('selectedId =======||::=>', selectedId, props.data);
        if (props.data != undefined) {
            let index = props.data.findIndex((item) => item.id == selectedId);
        console.log('index =======||::=>', index);
            if (index != -1) {
                let temp_item = data[index]
                if (props.type == 'country' || props.type == 'state') {
                    setValue(temp_item.name);
                    console.log('dispalay value :;=>', temp_item.name);
                } else {
                    setValue(temp_item.display_name);
                    console.log('dispalay value :;=>', temp_item.display_name);
                }

            }
        }
    }, [data, selectedId]);

    //
    useEffect(() => {
        if (props.type == 'occupation') {
            setOccupationId(props.selectedId);
        } else if (props.type == 'incomeSource') {
            setIncomeSource(props.selectedId);
        } else if (props.type == 'country') {
            setCountry(props.selectedId);
        } else if (props.type == 'state') {
            setState(props.selectedId);
        } else if (props.type == 'bankAccountProof') {
            setBankAccountProof(props.selectedId);
        } else if (props.type == 'relation') {
            setRelation(props.selectedId);
        } else if (props.type == 'guardianRelation') {
            setGuardianRelation(props.selectedId);
        } else if (props.type == 'addressProof') {
            setAddressProof(props.selectedId);
        } else if (props.type == 'taxProof') {
            setTaxProof(props.taxProof);
        }
    }, [props.selectedId]);




    // handle dropdown modal
    const _handleModal = (status) => {
        setShowModal(status)
        // console.log('pressed')
    }

    // handle close modal
    const _closeModal = (status, id) => {
        setShowModal(status);
    }

    // handle dropdown
    const _handleDropdowns = (status, id, name) => {
        setValue(name);
        props.onSelect(status, id, name);
        // console.log('handle drop', name, status, id)
    }

    let { id, validInput, inputButton, error, focusId } = { ...props };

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
                        (showModal == true) &&
                        (
                            (props.type == 'occupation') ?
                                <Occupation show={showModal}
                                    data={data}
                                    selectedId={occupationId}
                                    onClose={() => _closeModal(false)}
                                    onSelect={_handleDropdowns} />
                                :
                                (props.type == 'incomeSource') ?
                                    <IncomeSource show={showModal}
                                        data={data}
                                        selectedId={incomeSource}
                                        onClose={() => _closeModal(false)}
                                        onSelect={_handleDropdowns} />
                                    :
                                    (props.type == 'country') ?
                                        <Country show={showModal}
                                            data={data}
                                            selectedId={country}
                                            onClose={() => _closeModal(false)}
                                            onSelect={_handleDropdowns} />
                                        :
                                        (props.type == 'state') ?
                                            <State show={showModal}
                                                data={data}
                                                selectedId={state}
                                                onClose={() => _closeModal(false)}
                                                onSelect={_handleDropdowns} />
                                            :
                                            (props.type == 'addressProof') ?
                                                <AddressProof show={showModal}
                                                    data={data}
                                                    selectedId={addressProof}
                                                    onClose={() => _closeModal(false)}
                                                    onSelect={_handleDropdowns} />
                                                :
                                                (props.type == 'bankAccountProof') ?
                                                    <AccountProof show={showModal}
                                                        onClose={() => _closeModal(false)}
                                                        selectedId={bankAccountProof}
                                                        onSelect={_handleDropdowns} />
                                                    :
                                                    (props.type == 'relation') ?
                                                        <Relation show={showModal}
                                                            data={data}
                                                            onClose={() => _closeModal(false)}
                                                            selectedId={relation}
                                                            onSelect={_handleDropdowns} />
                                                        :
                                                        (props.type == 'guardianRelation') ?
                                                        <Relation show={showModal}
                                                            type={2}
                                                            data={data}
                                                            onClose={() => _closeModal(false)}
                                                            selectedId={guardianRelation}
                                                            onSelect={_handleDropdowns} />
                                                        :
                                                            (props.type == 'taxProof') ?
                                                                <TaxProof show={showModal}
                                                                    data={data}
                                                                    selectedId={taxProof}
                                                                    onClose={() => _closeModal(false)}
                                                                    onSelect={_handleDropdowns} />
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

