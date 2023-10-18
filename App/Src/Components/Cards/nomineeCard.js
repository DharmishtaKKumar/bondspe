/*
    File: nominee-card.js
    Description:  nominee card screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useSelector } from 'react-redux';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { CustomTextInput, DatePicker, Dropdown } from '../../Components/FormElement';
import { _getAge } from '../../../Helper';


export default function NomineeCard(props) {


    //useRef variables
    const nameRef = useRef();
    const guardianNameRef = useRef();
    const guardianPanRef = useRef();
    const relationRef = useRef();
    const allocationRef = useRef();

    const KYC_RELATIONSHIP_DATA= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.kyc_relationship ? state.Reducer.USER_KYC_DATA.kyc_relationship : [] );
    const NOMINEE_MINOR_RELATIONSHIP_DATA= useSelector( (state) =>  state.Reducer.USER_KYC_DATA.nominee_minor_relation ? state.Reducer.USER_KYC_DATA.nominee_minor_relation : [] );

    //useState variables
    const [focusId, setFocusId] = useState('');
    const [name, setName] = useState(props.data.name ? props.data.name : '');
    const [nomineeId, setNomineeId] = useState(props.data.nominee_id ? props.data.nominee_id : null);
    const [dateOfBirth, setDateOfBirth] = useState(props.data.dob ? props.data.dob : '');
    const [relation, setRelation] = useState(props.data.relation_id ? props.data.relation_id : '');
    const [allocation, setAllocation] = useState(props.data.allocation ? String(props.data.allocation) : '');
    const [guardianName, setGuardianName] = useState(props.data.guardian_name ? props.data.guardian_name : null);
    const [guardianRelation, setGuardianRelation] = useState(props.data.guardian_relationship_id ? props.data.guardian_relationship_id : '');
    const [guardianPanNumber, setGuardianPanNumber] = useState(props.data.guardian_pan ? props.data.guardian_pan : '');
    
    const [nameError, setNameError] = useState('');
    const [relationError, setRelationError] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelationError, setGuardianRelationError] = useState('');
    const [guardianPanNumberError, setGuardianPanNumberError] = useState('');
    const [nomineeErrors, setNomineeErrors] = useState({});
    const [showGuardianSection, setGuardianSectionStatus] = useState(false);

    // initial callback 
    useEffect(()=> {
        if (props.data != undefined) { 
            setAllocation(String(props.data.allocation));

            if (props.data.dob) {
                let date= props.data.dob
                let selected_date = date.split("-").reverse().join("-");
                let age= _getAge(selected_date);

                if (age < 18) {
                    setGuardianSectionStatus(true);
                } else {
                    setGuardianName(null);
                    setGuardianSectionStatus(false);
                }
            } else {
                setDateOfBirth('');
            };

            setName(props.data.name);
            setNomineeId(props.data.nominee_id ? props.data.nominee_id : null);
            setRelation(props.data.relation_id ? props.data.relation_id : null);
            setGuardianName(props.data.guardian_name ? props.data.guardian_name : null);
            setGuardianRelation(props.data.guardian_relationship_id ? props.data.guardian_relationship_id : null);
        }
    }, [props.data]);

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
        console.log('alloooc ::', allocation);
        setAllocationError('');
        _updateNominee();
    }, [allocation]);

    // clear date of birth error 
    useEffect(() => {
        setDateOfBirthError('');
        _updateNominee();
    }, [dateOfBirth]);

    // clear guardian name error
    useEffect(() => {
        setGuardianNameError('');
        _updateNominee();
    }, [guardianName]);

    // clear guardian relation error
    useEffect(() => {
        setGuardianRelationError('');
        _updateNominee();
    }, [guardianRelation]);

    // clear guardian relation error
    useEffect(() => {
        setGuardianPanNumberError('');
        _updateNominee();
    }, [guardianPanNumber]);


    // update nominee to send data back to the parent file
    const _updateNominee = () => {
        let data = {
            nomineeId: nomineeId,
            name: name,
            relation_id: relation,
            dob: dateOfBirth,
            allocation: allocation,
        }

        // adding guardian detail for minor
        if (showGuardianSection) {
            data.guardian_name= guardianName,
            data.guardian_relationship_id= guardianRelation,
            data.guardian_pan= guardianPanNumber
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
        setNomineeErrors(props.error[props.index] == undefined ? {} : props.error[props.index]);
        // console.log("ERRORS ||", props.error);
    }, [props.error]);


    useEffect(() => {
        if (Object.keys(nomineeErrors).length == 0) {
            setNameError('');
        } else if (nomineeErrors != undefined) {
            let current_nominee= (props.index == nomineeErrors.index);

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
            console.log("ddd", nomineeErrors);
            if (current_nominee &&nomineeErrors.allocation) {
                setAllocationError(nomineeErrors.allocation);
                allocationRef.current.focus();
            }
            if (current_nominee && nomineeErrors.dateOfBirth) {
                setDateOfBirthError(nomineeErrors.dateOfBirth);
            }
            if (current_nominee && nomineeErrors.guardianName) {
                setGuardianNameError(nomineeErrors.guardianName);
            }
            if (current_nominee && nomineeErrors.guardianRelation) {
                setGuardianRelationError(nomineeErrors.guardianRelation);
            }
            if (current_nominee && nomineeErrors.guardianPan) {
                setGuardianPanNumberError(nomineeErrors.guardianPan);
            }
        }
    }, [nomineeErrors]);


    // handle dob
    function _handleDOBDate(date) {
        let age= _getAge(date.date);
        setDateOfBirth(date.string);

        if (age < 18) {   // handle guardian section for minor condinationally
            setGuardianSectionStatus(true);
        } else {
            setGuardianName(null);
            setGuardianSectionStatus(false);
        };
    };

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
console.log("in NoMINEE CARD =====", {relation}, {guardianRelation} );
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
                    data={KYC_RELATIONSHIP_DATA}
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
                                returnKeyType={'done'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={guardianNameError}
                                maxLength={null}
                                onChangeText={value => {
                                    setGuardianName(value);
                                }} />
            
                            <Dropdown label={'Relation'}
                                data={NOMINEE_MINOR_RELATIONSHIP_DATA}
                                type={'guardianRelation'}
                                selectedId={guardianRelation}
                                placeholder={'Select'}
                                error={guardianRelationError}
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
        </View >
    )
}