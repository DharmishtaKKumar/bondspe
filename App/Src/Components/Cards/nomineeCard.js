/*
    File: nominee-card.js
    Description:  nominee card screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomTextInput, DatePicker, Dropdown } from '../../Components/FormElement';


export default function NomineeCard(props) {


    //useRef variables
    const nameRef = useRef();
    const guardianNameRef = useRef();
    const relationRef = useRef();
    const allocationRef = useRef();

    //useState variables
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [guardianName, setGuardianName] = useState('');
    const [relation, setRelation] = useState('');
    const [allocation, setAllocation] = useState('');
    const [guardianRelation, setGuardianRelation] = useState('');
    
    const [nameError, setNameError] = useState('');
    const [relationError, setRelationError] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelationError, setGuardianRelationError] = useState('');
    const [nomineeErrors, setNomineeErrors] = useState({});
    const [showGuardianSection, setGuardianSectionStatus] = useState(false);

    // clear nominee name error
    useEffect(() => {
        setNameError('');
        _updateNominee();
    }, [name]);

    // clear relation error
    useEffect(() => {
        setRelationError('');
        _updateNominee();
    }, [relation]);

    // clear allocation error
    useEffect(() => {
        setAllocationError('');
        _updateNominee();
    }, [allocation]);

    // clear date of birth error 
    useEffect(() => {
        setDateOfBirthError('');
        _updateNominee();
    }, [dateOfBirth]);



    // update nominee to send data back to the parent file
    const _updateNominee = () => {
        let data = {
            name: name,
            relation: relation,
            allocation: allocation,
            dateOfBirth: dateOfBirth,
        }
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
        setNomineeErrors(props.error[props.index] == undefined ? {} : props.error[props.index]);
    }, [props.error]);


    useEffect(() => {
        if (Object.keys(nomineeErrors).length == 0) {
            setNameError('');
        } else if (nomineeErrors != undefined) {
            if (nomineeErrors.name) {
                setNameError(nomineeErrors.name);
                nameRef.current.focus();
            }
            if (nomineeErrors.relation) {
                setRelationError(nomineeErrors.relation);
                setTimeout(() => {
                    if (relationRef.current) {
                        relationRef.current.focus();
                    }
                }, 700);

            }
            if (nomineeErrors.allocation) {
                setAllocationError(nomineeErrors.allocation);
                allocationRef.current.focus();
            }
            if (nomineeErrors.dateOfBirth) {
                setDateOfBirthError(nomineeErrors.dateOfBirth);
            }
        }
    }, [nomineeErrors]);


    // handle dob
    function _handleDOBDate(date) {
        setDateOfBirth(date.string);
    }   


    // handling Relation dropdown data
    function _handleDropdown(id, status, type) {
        if (type === 1) {   // nominee relation
            setRelation(id)
            setRelationError('');
        };

        if (type === 2) {   // guardian relation
            setGuardianRelation(id)
            setGuardianRelationError('');
        };
    }

    return (
        <View>
            <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                <CustomTextInput id={'name'}
                    label={'Nominee name'}
                    placeholder={'Eg:James '}
                    value={name}
                    autoCapitalize=''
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


                <Dropdown label={'Relation'}
                    type={'relation'}
                    selectedId={relation}
                    placeholder={'Select'}
                    error={relationError}
                    onSelect={(id, status) => _handleDropdown(id, status, 1)} />

                <CustomTextInput id={'allocation'}
                    label={'Allocation%'}
                    placeholder={'Eg:24%'}
                    value={allocation}
                    autoCapitalize=''
                    focusId={focusId}
                    editable={true}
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
                    maxLength={null}
                    onChangeText={value => {
                        setAllocation(value);
                    }} />

                <DatePicker label={'Date of birth*'}
                    value={dateOfBirth}
                    error={dateOfBirthError}
                    onConfirm={_handleDOBDate} />

                {
                    (showGuardianSection) &&
                        <>
                            <CustomTextInput id={'guardian_name'}
                                label={'Guardian name'}
                                placeholder={'Eg:John Doe '}
                                value={guardianName}
                                autoCapitalize=''
                                focusId={focusId}
                                editable={true}
                                inputRef={guardianNameRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('guardian_name')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => guardianNameRef.current.blur()}
                                returnKeyType={'next'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={guardianNameError}
                                maxLength={null}
                                onChangeText={value => {
                                    setGuardianName(value);
                                }} />
            
                            <Dropdown label={'Relation'}
                                type={'relation'}
                                selectedId={guardianRelation}
                                placeholder={'Select'}
                                error={guardianRelationError}
                                onSelect={(id, status) => _handleDropdown(id, status, 2)} />
                        </>
                }
            </View>
        </View >
    )
}