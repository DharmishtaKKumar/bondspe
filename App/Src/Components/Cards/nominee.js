/*
    File: nominee-card.js
    Description:  nominee card screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, memo } from 'react';
import { View, } from 'react-native';

//manual imports
import { Styles, COLORS } from '../../../Theme';
import { CustomTextInput, DatePicker, Dropdown } from '../FormElement';
import { _getAge } from '../../../Helper';
import { RelationModal } from "../Modal";


export default memo(NomineeCard);
function NomineeCard(props) {


    //useRef variables
    const nameRef = useRef();
    const guardianNameRef = useRef();
    const guardianPanRef = useRef();
    const relationRef = useRef();
    const allocationRef = useRef();

    //useState variables
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState(props.data.name ? props.data.name : '');
    const [nomineeId, setNomineeId] = useState(props.data.nominee_id ? props.data.nominee_id : null);
    const [dateOfBirth, setDateOfBirth] = useState(props.data.dob ? props.data.dob : '');
    const [relation, setRelation] = useState(props.data.relation_id ? props.data.relation_id : '');
    const [allocation, setAllocation] = useState(props.data.allocation != null ? String(props.data.allocation) : null);
    const [guardianName, setGuardianName] = useState(props.data.guardian_name ? props.data.guardian_name : null);
    const [guardianRelation, setGuardianRelation] = useState(props.data.guardian_relationship_id ? props.data.guardian_relationship_id : null);
    const [guardianPanNumber, setGuardianPanNumber] = useState(props.data.guardian_pan ? props.data.guardian_pan : null);

    const [nameError, setNameError] = useState('');
    const [relationError, setRelationError] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelationError, setGuardianRelationError] = useState('');
    const [guardianPanNumberError, setGuardianPanNumberError] = useState('');
    const [nomineeErrors, setNomineeErrors] = useState({});
    const [showGuardianSection, setGuardianSectionStatus] = useState(false);

    // dropdown component handlers
    const [showRelationModal, setRelationModalStatus] = useState(false);
    const [showGuardianRelationModal, setGuardianRelationModalStatus] = useState(false);
    const [defaultDate, setDefaultDate] = useState('');



    // initial callback 
    useEffect(() => {
        if (props.data != undefined) {
            setAllocation(String(props.data.allocation));

            if (props.data.dob) {
                let date = props.data.dob
                let selected_date = date.split("-").reverse().join("-");
                let age = _getAge(selected_date);

                if (age < 18) {
                    setGuardianSectionStatus(true);
                }
            } else {
                setDateOfBirth('');
            };

            setName(props.data.name);
            setNomineeId(props.data.nominee_id ? props.data.nominee_id : null);
            setRelation(props.data.relation_id ? props.data.relation_id : null);
            setGuardianName(props.data.guardian_name ? props.data.guardian_name : null);
            setGuardianRelation(props.data.guardian_relationship_id ? props.data.guardian_relationship_id : null);
            setGuardianPanNumber(props.data.guardian_pan ? props.data.guardian_pan : null);
            setAllocation(props.data.allocation != null ? String(props.data.allocation) : null);
        }
    }, [props.data]);

    // clear nominee name error
    useEffect(() => {
        setNameError('');
        // if (name != null && name.length >= 2) {
        if (name != null) {
            _updateNominee();
        }
    }, [name]);

    // clear relation error
    useEffect(() => {
        setRelationError('');
        if (relation != null) {
            _updateNominee();
        }
    }, [relation]);

    // clear allocation error
    useEffect(() => {
        setAllocationError('');
        if (allocation != null) {
            _updateNominee();
        }
    }, [allocation]);

    // clear date of birth error 
    useEffect(() => {
        setDateOfBirthError('');
        if (dateOfBirth != null) {
            _updateNominee();
        }
    }, [dateOfBirth]);

    // clear guardian name error
    useEffect(() => {
        setGuardianNameError('');
        if (guardianName != null) {
            _updateNominee();
        }
    }, [guardianName]);

    // clear guardian relation error
    useEffect(() => {
        setGuardianRelationError('');
        if (guardianRelation != null) {
            _updateNominee();
        }
    }, [guardianRelation]);

    // clear guardian relation error
    useEffect(() => {
        setGuardianPanNumberError('');
        if (guardianPanNumber != null) {
            _updateNominee();
        }
    }, [guardianPanNumber]);


    // update nominee to send data back to the parent file
    const _updateNominee = () => {
        let data = {
            nomineeId: nomineeId,
            name: name,
            relation_id: relation,
            dob: dateOfBirth,
            allocation: allocation,
            guardian_name: guardianName,
            guardian_relationship_id: guardianRelation,
            guardian_pan: guardianPanNumber
        };

        props.dataCallback(data, props.index);
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    }

    useEffect(() => {
        let error_message_index = props.error.findIndex((item) => item.index == props.index);
        if (error_message_index != -1) {
            setNomineeErrors(props.error[error_message_index]);
        } else {
            setNomineeErrors({});
        }
    }, [props.error]);


    useEffect(() => {
        if (Object.keys(nomineeErrors).length == 0) {
            setNameError('');
        } else if (nomineeErrors != undefined) {
            let current_nominee = (props.index == nomineeErrors.index);

            if (current_nominee && nomineeErrors.name) {
                setNameError(nomineeErrors.name);
                nameRef.current.focus();
            }
            if (current_nominee && nomineeErrors.relation) {
                setRelationError(nomineeErrors.relation);
                setTimeout(() => {
                    if (relationRef.current) {
                        relationRef.current.focus();
                    }
                }, 700);
            }

            if (current_nominee && nomineeErrors.allocation) {
                setAllocationError(nomineeErrors.allocation);
                setTimeout(() => {
                    if (allocationRef.current) {
                        allocationRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.dateOfBirth) {
                setDateOfBirthError(nomineeErrors.dateOfBirth);
            }
            if (current_nominee && nomineeErrors.guardianName) {
                setGuardianNameError(nomineeErrors.guardianName);
                setTimeout(() => {
                    if (guardianNameRef.current) {
                        guardianNameRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianRelation) {
                setGuardianRelationError(nomineeErrors.guardianRelation);
            }
            if (current_nominee && nomineeErrors.guardianPan) {
                setGuardianPanNumberError(nomineeErrors.guardianPan);
                setTimeout(() => {
                    if (guardianPanRef.current) {
                        guardianPanRef.current.focus();
                    }
                }, 700);
            }
        }
    }, [nomineeErrors]);


    // handle dob
    function _handleDOBDate(date) {
        let age = _getAge(date.date);
        setDateOfBirth(date.string);

        if (age < 18) {   // handle guardian section for minor conditionally
            setGuardianSectionStatus(true);
        } else {
            setGuardianName(null);
            setGuardianSectionStatus(false);
        };
    };

    const _handleNomineeRelationModal = (relation_modal_status) => {
        setRelationModalStatus(relation_modal_status);
    }
    const _handleGuardianRelationModal = (relation_modal_status) => {
        setGuardianRelationModalStatus(relation_modal_status);
    }

    // handling Relation dropdown data
    function _handleDropdown(id, status, type) {
        // if (type === 1) {   // nominee relation
        //     setRelation(id);
        //     setRelationError('');
        //     setRelationModalStatus(status);
        // };

        // if (type === 2) {   // guardian relation
        //     setGuardianRelation(id)
        //     setGuardianRelationError('');
        // };

    }

    const _handleNomineeRelation = (selected_id, status, type) => {
        setRelation(selected_id);
        setRelationError('');
        setRelationModalStatus(status);
    }

    const _handleGuardianRelation = (selected_id, status, type) => {
        setGuardianRelation(selected_id)
        setGuardianRelationError('');
        setGuardianRelationModalStatus(status);
    }

    const _closeModal = (type) => {
        if (type == 1) {
            setRelationModalStatus(false);
        } else {
            setGuardianRelationModalStatus(false);
        }
    }

    return (
        <View>
            <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                <CustomTextInput id={'name'}
                    label={'Nominee name*'}
                    placeholder={'Jane Doe'}
                    value={name}
                    autoCapitalize='words'
                    focusId={focusId}
                    editable={true}
                    inputRef={nameRef}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    onFocus={() => _onFocusAnimation('name')}
                    onEndEditing={() => _onBlurAnimation()}
                    onSubmitEditing={() => nameRef.current.blur()}
                    returnKeyType={'next'}
                    secureTextEntry={false}
                    autoCompleteType={'off'}
                    selectionColor={COLORS.GREY}
                    error={nameError}
                    maxLength={null}
                    onChangeText={value => {
                        setName(value);
                    }} />


                <Dropdown label={'Relation*'}
                    data={props.nomineeRelation}
                    type={'relation'}
                    selectedId={relation}
                    placeholder={'Select'}
                    error={relationError}
                    updateModalStatus={_handleNomineeRelationModal}
                    onSelect={(id, status) => _handleDropdown(id, status, 1)} />

                {
                    props.style == 'flexone' ?
                        <View style={[Styles.row, Styles.spaceBetween]}>
                            <View style={[Styles.flexOne, Styles.paddingRight16]}>
                                <CustomTextInput id={'allocation'}
                                    label={'Allocation%*'}
                                    placeholder={'24'}
                                    value={allocation}
                                    autoCapitalize=''
                                    focusId={focusId}
                                    editable={true}
                                    maxLength={3}
                                    inputRef={allocationRef}
                                    keyboardType={"number-pad"}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('allocation')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => allocationRef.current.focus()}
                                    returnKeyType={'next'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    selectionColor={COLORS.GREY}
                                    error={allocationError}
                                    onChangeText={value => {
                                        setAllocation(value);
                                    }} />
                            </View>
                            <View style={[Styles.flexOne]}>
                                <DatePicker label={'Date of birth*'}
                                    value={dateOfBirth}
                                    error={dateOfBirthError}
                                    defaultDate={defaultDate}
                                    switchInitialDate={true}
                                    onConfirm={_handleDOBDate} />
                            </View>
                        </View>

                        :
                        <View>
                            <CustomTextInput id={'allocation'}
                                label={'Allocation%*'}
                                placeholder={'24'}
                                value={allocation}
                                autoCapitalize=''
                                focusId={focusId}
                                editable={true}
                                maxLength={3}
                                inputRef={allocationRef}
                                keyboardType={"number-pad"}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('allocation')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => allocationRef.current.focus()}
                                returnKeyType={'next'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={allocationError}
                                onChangeText={value => {
                                    setAllocation(value);
                                }} />
                            <DatePicker label={'Date of birth*'}
                                value={dateOfBirth}
                                error={dateOfBirthError}
                                defaultDate={defaultDate}
                                switchInitialDate={true}
                                onConfirm={_handleDOBDate} />
                        </View>
                }


                {
                    (showGuardianSection) &&
                    <>
                        <CustomTextInput id={'guardian_name'}
                            label={'Guardian name*'}
                            placeholder={'John Doe '}
                            value={guardianName}
                            autoCapitalize='words'
                            focusId={focusId}
                            editable={true}
                            inputRef={guardianNameRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('guardian_name')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => guardianNameRef.current.blur()}
                            returnKeyType={'done'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={guardianNameError}
                            maxLength={null}
                            onChangeText={value => {
                                setGuardianName(value);
                            }} />

                        <Dropdown label={'Relation*'}
                            data={props.minorNomineeRelation}
                            type={'guardianRelation'}
                            selectedId={guardianRelation}
                            placeholder={'Select'}
                            error={guardianRelationError}
                            updateModalStatus={_handleGuardianRelationModal}
                            onSelect={(id, status) => _handleDropdown(id, status, 2)} />

                        {/* pan input */}

                        <CustomTextInput id={'guardian_pan'}
                            label={'Guardian PAN number*'}
                            placeholder={'AZPBH8976S'}
                            value={guardianPanNumber}
                            autoCapitalize='characters'
                            focusId={focusId}
                            editable={true}
                            inputRef={guardianPanRef}
                            placeholderTextColor={COLORS.LIGHT_GREY}
                            onFocus={() => _onFocusAnimation('guardian_pan')}
                            onEndEditing={() => _onBlurAnimation()}
                            onSubmitEditing={() => guardianPanRef.current.blur()}
                            returnKeyType={'done'}
                            keyboardType={'default'}
                            secureTextEntry={false}
                            autoCompleteType={'off'}
                            selectionColor={COLORS.GREY}
                            error={guardianPanNumberError}
                            maxLength={10}
                            onChangeText={value => {
                                setGuardianPanNumber(value);
                            }} />
                    </>
                }
            </View>

            {/* nominee relation */}
            {
                (showRelationModal == true) &&
                <RelationModal show={showRelationModal}
                    title={'Nominee relation'}
                    data={props.nomineeRelation}
                    selectedId={relation}
                    onClose={() => _closeModal(1)}
                    onSelect={_handleNomineeRelation} />
            }

            {/* guardian relation */}
            {
                (showGuardianRelationModal == true) &&
                <RelationModal show={showGuardianRelationModal}
                    title={'Relation to guardian'}
                    data={props.minorNomineeRelation}
                    selectedId={guardianRelation}
                    onClose={() => _closeModal(2)}
                    onSelect={_handleGuardianRelation} />
            }
        </View >
    )
}