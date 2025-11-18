
/*
 *   File : dropdown-input.js
 *   Description : Dropdown Text input component
 *   Author URI : https://evoqins.com
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useState, useEffect, memo } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";

// manual import
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Country, IncomeSource, Occupation, State, AddressProof, AccountProof, TaxProofModal, CancelSIPModal, Bank, BankBranch, FamilyList, IdentityDocument } from "../Modal";
import { ActivityIndicators } from "../Activity-Indicator";

export default memo(Dropdown)
function Dropdown(props) {

    // useState variable
    const [data, setData] = useState(props.data ?? []);
    const [occupationId, setOccupationId] = useState(null);
    const [incomeSource, setIncomeSource] = useState(null);
    const [country, setCountry] = useState(null);
    const [state, setState] = useState(null);
    const [city, setCity] = useState(null);
    const [addressProof, setAddressProof] = useState(null);
    const [bankAccountProof, setBankAccountProof] = useState(null);
    const [taxProof, setTaxProof] = useState(null);
    const [idProof, setIdProof] = useState(null);
    const [cancelSip, setCancelSip] = useState(null);
    const [placeholder, setPlaceholder] = useState(props.placeholder);
    const [value, setValue] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedId, setSelectedId] = useState(props.selectedId ?? null);
    const [bankNameId, setBankNameId] = useState(null);
    const [branchNameId, setBankBranchId] = useState(null);
    // const [familyId, setFamilyId] = useState(null);
    // const [familyNameId, setFamilyNameId] = useState(null);
    const [identityDocument, setIdentityDocument] = useState(null);

    // initial data
    useEffect(() => {
        if (data != props.data) {
            setData(props.data);
        }
    }, [props.data]);

    useEffect(() => {
        if (selectedId != props.selectedId) {
            setSelectedId(props.selectedId);
        }
    }, [props.selectedId]);

    // initial find select id
    useEffect(() => {
        if (props.data != undefined) {
            let index = props.data.findIndex((item) => item.id == selectedId);
            if (index != -1) {
                let temp_item = data[index];
                if (props.type == 'country' || props.type == 'state' || props.type == 'search-state' || props.type == 'search-city' || props.type == 'bankName') {
                    setValue(temp_item?.name);
                } else if (props.type == 'cancelSip') {
                    setValue(temp_item.reason)
                } else {
                    setValue(temp_item?.display_name);
                }
            }
        }
        if (props.selectedName != undefined) {
            setValue(props.selectedName);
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
        } else if (props.type == 'state' || props.type == 'search-state') {
            setState(props.selectedId);
        } else if (props.type == 'city' || props.type == 'search-city') {
            setValue(props.selectedName);
            setCity(props.selectedId);
        } else if (props.type == 'bankAccountProof') {
            setBankAccountProof(props.selectedId);
        } else if (props.type == 'addressProof') {
            setAddressProof(props.selectedId);
        } else if (props.type == 'taxProof') {
            setTaxProof(props.taxProof);
        } else if (props.type == 'idProof') {
            setIdProof(props.idProof);
        } else if (props.type == 'cancelSip') {
            setCancelSip(props.selectedId);
            setValue(props.selectedName);
        } else if (props.type == 'bankName') {
            setBankNameId(props.selectedId);
            setValue(props.selectedName);
        } else if (props.type == 'branchName') {
            setBankBranchId(props.selectedId);
            setValue(props.selectedName);
        }
        // else if (props.type == 'family') {
        //     setFamilyId(props.selectedId);
        //     setValue(props.selectedName);
        // }
        else if (props.type == 'identityDocument') {
            setIdentityDocument(props.selectedId);
        }
    }, [props.selectedId]);




    // handle dropdown modal
    const _handleModal = (status) => {
        setShowModal(status);
        // new block
        if (props.updateModalStatus != undefined) {
            props.updateModalStatus(status);
        }
    }

    // handle close modal
    const _closeModal = (status, id) => {
        setShowModal(status);
    }

    // handle dropdown
    const _handleDropdowns = (status, id, name,) => {
        console.log('name L:::', name);

        setValue(name);
        props.onSelect(status, id, name);
    }

    let { id, validInput, inputButton, error, focusId } = { ...props };

    return (
        <View>

            {/* title of the dropdown input */}
            <View style={[Styles.marginBottom8, props.isV2 && [Styles.marginLeft12, Styles.alignSelfFlexStart, Styles.paddingHorizontal4, { marginBottom: -CONSTANTS.Width8, backgroundColor: COLORS.WHITE, zIndex: 999 }]]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack, props.isV2 && [Styles.fontSize12, Styles.lineHeight15]]}>
                    {props.label}
                </Text>
            </View>


            <View style={[
                ((validInput && focusId == id) || (validInput)) ? Styles.borderColorDarkGreen : (focusId == id) ? Styles.borderColorBlue : Styles.borderColorLiteLightGrey]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    disabled={props.disabled && props.disabled}
                    onPress={() => _handleModal(true)}
                    style={[Styles.row, Styles.flexOne, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.borderWidth1, Styles.borderColorLiteLightGrey, props.isV2 && [Styles.borderWidth2]]}>
                    <TextInput value={value}
                        numberOfLines={1}
                        placeholder={placeholder}
                        allowFontScaling={false}
                        selection={{ start: 0 }}
                        editable={false}
                        selectionColor={COLORS.LAVENDER_GREY}
                        placeholderTextColor={COLORS.LAVENDER_GREY}
                        cursorColor={COLORS.PRIMARY_COLOR}
                        style={[Styles.height52, Styles.flexOne, Styles.poppinsRegular, Styles.fontSize14, Styles.borderColorLiteLightGrey, Styles.colorBlack, (props.disabled && props.disbleClr == false) ? [Styles.opacity48] : null]}
                        pointerEvents='none' />

                    <View style={[Styles.alignSelfFlexEnd, Styles.paddingVertical14]}>
                        {
                            props.loading ?
                                <ActivityIndicators />
                                :
                                <Icon name={'child-arrow'}
                                    size={CONSTANTS.Width24}
                                    color={COLORS.BLACK} />
                        }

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
                                            (props.type == 'search-state') ?
                                                <State show={showModal}
                                                    data={data}
                                                    selectedId={state}
                                                    searchInput={true}
                                                    onClose={() => _closeModal(false)}
                                                    onSelect={_handleDropdowns} />
                                                :
                                                (props.type == 'city') ?
                                                    <State show={showModal}
                                                        data={data}
                                                        type={2}
                                                        selectedId={city}
                                                        onClose={() => _closeModal(false)}
                                                        onSelect={_handleDropdowns} />
                                                    :
                                                    (props.type == 'search-city') ?
                                                        <State show={showModal}
                                                            data={data}
                                                            type={2}
                                                            searchInput={true}
                                                            selectedId={city}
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
                                                                (props.type == 'cancelSip') ?
                                                                    <CancelSIPModal show={showModal}
                                                                        data={data}
                                                                        selectedId={cancelSip}
                                                                        onClose={() => _closeModal(false)}
                                                                        onSelect={_handleDropdowns} />
                                                                    :
                                                                    (props.type == 'taxProof') ?
                                                                        <TaxProofModal show={showModal}
                                                                            data={data}
                                                                            selectedId={taxProof}
                                                                            onClose={() => _closeModal(false)}
                                                                            onSelect={_handleDropdowns} />
                                                                        :
                                                                        (props.type == 'idProof') ?
                                                                            <AddressProof show={showModal}
                                                                                data={data}
                                                                                selectedId={idProof}
                                                                                onClose={() => _closeModal(false)}
                                                                                onSelect={_handleDropdowns} />
                                                                            :
                                                                            (props.type == 'family') ?
                                                                                <FamilyList show={showModal}
                                                                                    data={data}
                                                                                    selectedId={familyId}
                                                                                    onClose={() => _closeModal(false)}
                                                                                    onSelect={_handleDropdowns} />
                                                                                :
                                                                                (props.type == 'bankName') ?
                                                                                    <Bank show={showModal}
                                                                                        data={data}
                                                                                        selectedId={bankNameId}
                                                                                        // onChangeText={props.onChangeText}
                                                                                        onClose={() => _closeModal(false)}
                                                                                        onSelect={_handleDropdowns} />
                                                                                    :
                                                                                    (props.type == 'branchName') ?
                                                                                        <BankBranch show={showModal}
                                                                                            data={data}
                                                                                            selectedId={branchNameId}
                                                                                            onClose={() => _closeModal(false)}
                                                                                            onSelect={_handleDropdowns} />
                                                                                        :
                                                                                        (props.type == 'identityDocument') ?
                                                                                            <IdentityDocument show={showModal}
                                                                                                data={data}
                                                                                                selectedId={identityDocument}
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


Dropdown.defaultProps = {
    loading: false
}
