/*
    File: nominee-card.js
    Description:  nominee card screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View } from 'react-native';

//manual imports
import { Styles, COLORS } from '../../../Theme';
import { CustomTextInput, DatePicker,Dropdown } from '../../Components/FormElement';
export default function NomineeCard(props) {


    //useRef variables
    const nameRef = useRef();
    const relationRef = useRef();
    const allocationRef = useRef();

    //useState variables
    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [focusId, setFocusId] = useState('');
    const [relation, setRelation] = useState('');
    const [relationError, setRelationError] = useState('');
    const [allocation, setAllocation] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [nomineeErrors, setNomineeErrors] = useState({});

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
    useEffect(()=>{
        setDateOfBirthError('');
        _updateNominee();
    },[dateOfBirth]);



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


    // handling occupation type dropdown data
    function _handleDropdown(id) {
        setRelation(id)
        setRelationError('');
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
                {/* 
                <CustomTextInput id={'relation'}
                    label={'Relation'}
                    placeholder={'Select '}
                    value={relation}
                    autoCapitalize=''
                    focusId={focusId}
                    editable={true}
                    inputRef={relationRef}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    onFocus={() => _onFocusAnimation('relation')}
                    onEndEditing={() => _onBlurAnimation()}
                    onSubmitEditing={() => allocationRef.current.focus()}
                    returnKeyType={'next'}
                    secureTextEntry={false}
                    autoCompleteType={'off'}
                    selectionColor={COLORS.GREY}
                    error={relationError}
                    icon={'child-arrow'}
                    iconColor={COLORS.BLACK}
                    maxLength={null}
                    onChangeText={value => {
                        setRelation(value);
                    }} /> */}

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
            </View>
        </View>
    )
}