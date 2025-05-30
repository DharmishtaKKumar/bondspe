/*
    File: nominee-card.js
    Description:  nominee card screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, memo } from 'react';
import { View, Text } from 'react-native';

//manual imports
import { Styles, COLORS } from '../../../Theme';
import { CustomTextInput, DatePicker, Dropdown, PhoneInput, SectionTitle } from '../FormElement';
import { _getAge } from '../../../Helper';
import { RelationModal } from "../Modal";
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import RadioGroup from '../FormElement/radio-group';

export default memo(NomineeCard);
function NomineeCard(props) {

    // lumpsum amt data
    const ACCOUNT_STATEMENT = [
        {
            id: 1,
            label: 'Show all nominee names'
        },
        {
            id: 2,
            label: 'Show nomination status '
        },
    ];

    //useRef variables
    const nameRef = useRef();
    const guardianNameRef = useRef();
    const guardianPanRef = useRef();
    const relationRef = useRef();
    const allocationRef = useRef();
    const idNumberRef = useRef();
    const nomineeProofIdRef = useRef();
    const phoneRef = useRef();
    const emailRef = useRef();
    const nomineeCountryRef = useRef();
    const addressOneRef = useRef();
    const stateRef = useRef();
    const nomineeCityRef = useRef();
    const nomineePincodeRef = useRef();

    //useState variables
    const [focusId, setFocusId] = useState('');
    const [nomineeName, setNomineeName] = useState(props.data.nominee_name ? props.data.nominee_name : '');
    const [nomineeId, setNomineeId] = useState(props.data.nominee_id ? props.data.nominee_id : null);
    const [dateOfBirth, setDateOfBirth] = useState(props.data.dob ? props.data.dob : '');
    const [relation, setRelation] = useState(props.data.relation_id ? props.data.relation_id : '');
    const [allocation, setAllocation] = useState(props.data.allocation != null ? String(props.data.allocation) : null);
    const [guardianName, setGuardianName] = useState(props.data.guardian_name ? props.data.guardian_name : null);
    const [guardianRelation, setGuardianRelation] = useState(props.data.guardian_relationship_id ? props.data.guardian_relationship_id : null);
    const [nomineeIdNumberInfo, setNomineeIdNumberInfo] = useState(props.data.id_number ? props.data.id_number : '');
    const [nomineeIdProofId, setNomineeIdProofId] = useState(props.data.id_proof ? props.data.id_proof : '')
    const [guardianPanNumber, setGuardianPanNumber] = useState(props.data.guardian_pan ? props.data.guardian_pan : null);
    const [countryCode, setCountryCode] = useState(props?.route?.params?.country_code ? props?.route?.params?.country_code : '+91');
    const [nomineePhone, setNomineePhone] = useState(props.data.nominee_phone ? props.data?.nominee_phone : '');
    const [nomineeEmail, setNomineeEmail] = useState(props.data?.nominee_email_id ? props.data?.nominee_email_id : '');
    const [selectedNomineeCountryId, setSelectedNomineeCountryId] = useState(props.data.nominee_country ? props.data.nominee_country : null);
    const [nomineeAddressOne, setNomineeAddressOne] = useState(props.data.nominee_address ? props.data.nominee_address : '');
    const [nomineeState, setNomineeState] = useState(props.data.nominee_state ? props.data.nominee_state : '');
    const [nomineeStateId, setNomineeStateId] = useState(props.data.nominee_state ? props.data.nominee_state : null);
    const [nomineeCityId, setNomineeCityId] = useState(props.data.nominee_city ? props.data.nominee_city : null);
    const [nomineeCity, setNomineeCity] = useState(props?.data?.nominee_city ? props.data.nominee_city : '');
    const [nomineePincode, setNomineePincode] = useState(props?.data.nominee_pincode ? props?.data?.nominee_pincode : '')

    const [nomineeNameError, setNomineeNameError] = useState('');
    const [relationError, setRelationError] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [nomineeIdNumberInfoError, setNomineeIdNumberInfoError] = useState('');
    const [nomineeIdProofError, setNomineeIdProofError] = useState('');
    const [nomineePhoneError, setNomineePhoneError] = useState('');
    const [nomineeEmailError, setNomineeEmailError] = useState('');
    const [selectedNomineeCountryIdError, setSelectedNomineeCountryIdError] = useState('');
    const [nomineeAddressError, setNomineeAddressError] = useState('');
    const [nomineeStateError, setNomineeStateError] = useState('');
    const [nomineeCityError, setNomineeCityError] = useState('');
    const [nomineePincodeError, setNomineePincodeError] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelationError, setGuardianRelationError] = useState('');
    const [guardianPanNumberError, setGuardianPanNumberError] = useState('');
    const [nomineeErrors, setNomineeErrors] = useState({});
    const [showGuardianSection, setGuardianSectionStatus] = useState(false);

    // dropdown component handlers
    const [showRelationModal, setRelationModalStatus] = useState(false);
    const [showIdProofModal, setIdProofModalStatus] = useState(false);
    const [showGuardianRelationModal, setGuardianRelationModalStatus] = useState(false);
    const [defaultDate, setDefaultDate] = useState('');
    const [cityData, setCityData] = useState([]);
    const [accountCreationStatus, setAccountCreationStatus] = useState(1);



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

            setNomineeName(props.data.nominee_name ? props.data.nominee_name : null);
            setNomineeId(props.data.nominee_id ? props.data.nominee_id : null);
            setRelation(props.data.relation_id ? props.data.relation_id : null);
            setGuardianName(props.data.guardian_name ? props.data.guardian_name : null);
            setGuardianRelation(props.data.guardian_relationship_id ? props.data.guardian_relationship_id : null);
            setGuardianPanNumber(props.data.guardian_pan ? props.data.guardian_pan : null);
            setNomineeIdNumberInfo(props.data.nominee_id_number ? props.data.nominee_id_number : null);
            setNomineeIdProofId(props.data.nominee_id_proof ? props.data.nominee_id_proof : null);
            setNomineePhone(props.data.nominee_phone ? props.data.nominee_phone : null);
            setNomineeEmail(props.data.nominee_email_id ? props.data.nominee_email_id : null);
            setSelectedNomineeCountryId(props.data.nominee_country ? props.data.nominee_country : null);
            setNomineeStateId(props.data.nominee_state ? props.data.nominee_state : null);
            // setNomineeState(props.data.nominee_state ? props.data.nominee_state : null);
            setNomineeCityId(props.data.nominee_city ? props.data.nominee_city : null);
            setNomineeCity(props.data.nominee_city ? props.data.nominee_city : null);
            setNomineePincode(props.data.nominee_pincode ? props.data.nominee_pincode : null);
            setAllocation(props.data.allocation != null ? String(props.data.allocation) : null);
        }
    }, [props.data]);

    // clear nominee name error
    useEffect(() => {
        setNomineeNameError('');
        // if (name != null && name.length >= 2) {
        if (nomineeName != null) {
            _updateNominee();
        }
    }, [nomineeName]);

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


    // clear id number error
    useEffect(() => {
        setNomineeIdNumberInfoError('');
        if (nomineeIdNumberInfo != null) {
            _updateNominee();
        }
    }, [nomineeIdNumberInfo]);


    // clear id proof error
    useEffect(() => {
        setNomineeIdProofError('');
        if (nomineeIdProofId != null) {
            _updateNominee();
        }
    }, [nomineeIdProofId]);

    // clear nomineePhone error and handle get otp
    useEffect(() => {
        setNomineePhoneError('');
        if (nomineePhone != null) {
            _updateNominee();
        }
    }, [nomineePhone]);


    // clear nomineeEmail error
    useEffect(() => {
        setNomineeEmailError('');
        if (nomineeEmail != null) {
            _updateNominee();
        }
    }, [nomineeEmail]);

    // clear country error
    useEffect(() => {
        setSelectedNomineeCountryIdError('');
        if (selectedNomineeCountryId != null) {
            _updateNominee();
        }
    }, [selectedNomineeCountryId]);

    // clear address error
    useEffect(() => {
        setNomineeAddressError('');
        if (nomineeAddressOne != null) {
            _updateNominee();
        }
    }, [nomineeAddressOne]);

    // clear state error
    useEffect(() => {
        setNomineeStateError('');
        if (nomineeStateId != null) {
            _updateNominee();
        }
    }, [nomineeStateId]);

    // clear city error
    useEffect(() => {
        setNomineeCityError('');
        if (nomineeCityId != null) {
            _updateNominee();
        }
    }, [nomineeCityId]);

    useEffect(() => {
        setNomineePincodeError('');
        if (nomineePincode != null) {
            _updateNominee();
        }
    }, [nomineePincode])

    // clear date of birth error 
    useEffect(() => {
        setDateOfBirthError('');
        if (dateOfBirth != null) {
            _updateNominee();
        }
    }, [dateOfBirth]);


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
            nominee_name: nomineeName,
            relation_id: relation,
            dob: dateOfBirth,
            allocation: allocation,
            guardian_name: guardianName,
            guardian_relationship_id: guardianRelation,
            nominee_id_number: nomineeIdNumberInfo,
            nominee_id_proof: nomineeIdProofId,
            nominee_phone: nomineePhone,
            nominee_email_id: nomineeEmail,
            nominee_country: selectedNomineeCountryId,
            nominee_address: nomineeAddressOne,
            nominee_state: nomineeStateId,
            nominee_city: nomineeCity,
            nominee_pincode: nomineePincode,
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
            setNomineeNameError('');
        } else if (nomineeErrors != undefined) {
            let current_nominee = (props.index == nomineeErrors.index);

            if (current_nominee && nomineeErrors.selectedNomineeName) {
                setNomineeNameError(nomineeErrors.selectedNomineeName);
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
            if (current_nominee && nomineeErrors.nomineeIdProof) {
                setGuardianRelationError(nomineeErrors.nomineeIdProof);
            }
            if (current_nominee && nomineeErrors.nomineeIdNumber) {
                setNomineeIdNumberInfoError(nomineeErrors.nomineeIdNumber);
                setTimeout(() => {
                    if (idNumberRef.current) {
                        idNumberRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeProofId) {
                setNomineeIdProofError(nomineeErrors.nomineeProofId);
                setTimeout(() => {
                    if (nomineeProofIdRef.current) {
                        nomineeProofIdRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineePhoneNumber) {
                setNomineePhoneError(nomineeErrors.nomineePhoneNumber);
                setTimeout(() => {
                    if (phoneRef.current) {
                        phoneRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeEmailId) {
                setNomineeEmailError(nomineeErrors.nomineeEmailId);
                setTimeout(() => {
                    if (emailRef.current) {
                        emailRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeCountry) {
                setSelectedNomineeCountryIdError(nomineeErrors.nomineeCountry);
                setTimeout(() => {
                    if (nomineeCountryRef.current) {
                        nomineeCountryRef.current.focus();
                    }
                }, 700);
            }

            if (current_nominee && nomineeErrors.nomineeAddress) {
                setNomineeAddressError(nomineeErrors.nomineeAddress);
                setTimeout(() => {
                    if (addressOneRef.current) {
                        addressOneRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeSelectedState) {
                setNomineeStateError(nomineeErrors.nomineeSelectedState);
                setTimeout(() => {
                    if (stateRef.current) {
                        stateRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeSelectedCity) {
                setNomineeCityError(nomineeErrors.nomineeSelectedCity);
                setTimeout(() => {
                    if (nomineeCityRef.current) {
                        nomineeCityRef.current.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeSelectedPincode) {
                setNomineePincodeError(nomineeErrors.nomineeSelectedPincode);
                setTimeout(() => {
                    if (nomineePincodeRef.current) {
                        nomineePincodeRef.current.focus();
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

    const _handleProofModal = (relation_modal_status) => {
        setRelationModalStatus(relation_modal_status);
    }

    const _handleGuardianRelationModal = (relation_modal_status) => {
        setGuardianRelationModalStatus(relation_modal_status);
    }

    // handling Relation dropdown data
    function _handleDropdown(data, status, type) {
        if (type === 1) {   // nominee relation
            setRelation(data.id);
            setRelationError('');
            setRelationModalStatus(status);
        };

        if (type == 2) {
            setNomineeIdProofId(data);
            setNomineeIdProofError('');
        }
        if (type == 3) {
            setSelectedNomineeCountryId(data.id);
            setSelectedNomineeCountryIdError('');
            // _getCityList(id);
        }
        if (type == 4) {
            setNomineeStateId(data.id);
            setNomineeState(data.name);
            setNomineeStateError('');
            _getCityList(data.id);
        }
        if (type == 5) {
            setNomineeCityId(data.id);
            setNomineeCityError('');
            setNomineeCity(data.name);
        }

        // if (type === 2) {   // guardian relation
        //     setGuardianRelation(id)
        //     setGuardianRelationError('');
        // };

    }

    // handle selected item 
    function _handleSelectItem(data, type) {
        console.log('data, type:', data, type);
        setAccountCreationStatus();
        // if (type == 1) {
        //     setAccountCreationStatus(data);
        // } else {
        //     // if (data == 2) {
        //     //     setLumpsumAmount(0);
        //     // }
        //     setAccountCreationStatus(data);
        // }
    }


    // Function - handling country selection
    const _handleCountryCode = (code) => {
        setCountryCode(code);
        setNomineePhone('');
    }

    // const _handleIdProof = (selected_id, status, type) => {
    //     console.log('selected_id, status, type:', selected_id, status, type);

    //     setNomineeIdProofId(selected_id);
    //     setNomineeIdProofError('');
    //     setIdProofModalStatus(status);
    // }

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
        } else if (type == 2) {
            setIdProofModalStatus(false);
        } else if (type == 3) {
            setGuardianRelationModalStatus(false);
        }
    }

    // API - get city data
    async function _getCityList(state_id) {
        let is_get = false;
        let api = 'general/cities';
        let params = {
            state_id: state_id
        };
        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setCityData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }

    }

    return (
        <View>
            <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                <CustomTextInput id={'name'}
                    label={'Nominee name*'}
                    placeholder={'Jane Doe'}
                    value={nomineeName}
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
                    error={nomineeNameError}
                    maxLength={null}
                    onChangeText={value => {
                        setNomineeName(value);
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
                    (showGuardianSection) ?
                        <>
                            <View style={[Styles.borderRadius16, Styles.backgroundColorButteryWhite, Styles.marginTopMinus14]}>
                                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsRegular, Styles.colorLightBlack, Styles.paddingHorizontal16, Styles.paddingVertical8]}>
                                    Since the nominee is a minor (under 18 years), please provide the details of a guardian to complete the nomination process.
                                </Text>
                            </View>

                            <View style={[Styles.marginLeftMinus16, Styles.paddingTop16]}>
                                <SectionTitle title={'Guardian details'} />
                            </View>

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

                            <Dropdown label={'Guardian relationship*'}
                                data={props.minorNomineeRelation}
                                type={'guardianRelation'}
                                selectedId={guardianRelation}
                                placeholder={'Select'}
                                error={guardianRelationError}
                                updateModalStatus={_handleGuardianRelationModal}
                                onSelect={(id, status) => _handleDropdown(id, status, 6)} />

                            <CustomTextInput id={'nominee_id_number'}
                                label={'Guardian ID no.*'}
                                placeholder={'Enter ID proof no.'}
                                value={nomineeIdNumberInfo}
                                autoCapitalize='words'
                                focusId={focusId}
                                editable={true}
                                inputRef={idNumberRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('nominee_id_number')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => idNumberRef.current.blur()}
                                returnKeyType={'next'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={nomineeIdNumberInfoError}
                                maxLength={null}
                                onChangeText={value => {
                                    setNomineeIdNumberInfo(value);
                                }} />

                            <Dropdown label={'Guardian ID proof*'}
                                type={'idProof'}
                                data={props?.general_data?.individual_identity_proof}
                                selectedId={nomineeIdProofId}
                                placeholder={'Select'}
                                error={nomineeIdProofError}
                                // updateModalStatus={_handleProofModal}
                                onSelect={(data, status) => _handleDropdown(data, status, 2)} />

                            {/* pan input */}
                            {/* <CustomTextInput id={'guardian_pan'}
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
                            }} /> */}
                        </>
                        :
                        <>
                            <CustomTextInput id={'nominee_id_number'}
                                label={'ID no*'}
                                placeholder={'Enter proof no.'}
                                value={nomineeIdNumberInfo}
                                autoCapitalize='words'
                                focusId={focusId}
                                editable={true}
                                inputRef={idNumberRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('nominee_id_number')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => idNumberRef.current.blur()}
                                returnKeyType={'next'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={nomineeIdNumberInfoError}
                                maxLength={null}
                                onChangeText={value => {
                                    setNomineeIdNumberInfo(value);
                                }} />

                            <Dropdown label={'ID proof**'}
                                type={'idProof'}
                                data={props?.general_data?.individual_identity_proof}
                                selectedId={nomineeIdProofId}
                                placeholder={'Select'}
                                error={nomineeIdProofError}
                                // updateModalStatus={_handleProofModal}
                                onSelect={(data, status) => _handleDropdown(data, status, 2)} />

                        </>
                }

                {/* mobile number input */}
                <PhoneInput id={'nominee_phone'}
                    isCountriesDisabled={true}
                    // countryCode={countryCode}
                    label={'Mobile number*'}
                    placeholder={'0000000000'}
                    value={nomineePhone}
                    focusId={focusId}
                    editable={true}
                    inputRef={phoneRef}
                    returnKeyType={'done'}
                    keyboardType={'number-pad'}
                    multiline={false}
                    // maxLength={10}
                    error={nomineePhoneError}
                    onFocus={() => _onFocusAnimation('nominee_phone')}
                    onBlur={() => _onBlurAnimation()}
                    onChangeCountryCode={_handleCountryCode}
                    onSubmitEditing={() => Keyboard.dismiss()}
                    onChangeText={(value) => {
                        setNomineePhone(value);
                    }} />

                <CustomTextInput id={'nominee_email_id'}
                    label={'Email'}
                    placeholder={'Eg: johndoe@gmail.com'}
                    value={nomineeEmail}
                    autoCapitalize='none'
                    focusId={focusId}
                    editable={true}
                    inputRef={emailRef}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    returnKeyType={'next'}
                    keyboardType={'nomineeEmail-address'}
                    secureTextEntry={false}
                    autoCompleteType={'off'}
                    selectionColor={COLORS.GREY}
                    error={nomineeEmailError}
                    onFocus={() => _onFocusAnimation('nominee_email_id')}
                    onEndEditing={() => _onBlurAnimation()}
                    onSubmitEditing={() => phoneRef.current.focus()}
                    onChangeText={text => {
                        setNomineeEmail(text);
                    }} />

                <View style={[Styles.marginLeftMinus16]}>
                    <SectionTitle title={showGuardianSection ? 'Guardian address details' : 'Address details'} />
                </View>

                {/* <View style={[Styles.paddingHorizontal16]}> */}
                <Dropdown label={'Country*'}
                    type={'country'}
                    data={props.country_data}
                    placeholder={'Select'}
                    selectedId={selectedNomineeCountryId}
                    error={selectedNomineeCountryIdError}
                    onSelect={(data, status) => _handleDropdown(data, status, 3)} />
                {/* </View> */}

                <CustomTextInput id={'nominee_address'}
                    label={'Address line 1*'}
                    placeholder={'202, Apts, Jawahar Road.....'}
                    value={nomineeAddressOne}
                    autoCapitalize='words'
                    focusId={focusId}
                    inputRef={addressOneRef}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    onFocus={() => _onFocusAnimation('nominee_address')}
                    onEndEditing={() => _onBlurAnimation()}
                    onSubmitEditing={() => addressOneRef.current.focus()}
                    returnKeyType={'next'}
                    autoCompleteType={'off'}
                    error={nomineeAddressError}
                    maxLength={null}
                    onChangeText={value => {
                        setNomineeAddressOne(value);
                    }} />

                <View style={[Styles.row]}>
                    <View style={[Styles.flexTwo]}>
                        <Dropdown label={'State*'}
                            type={'search-state'}
                            data={props.state_data}
                            placeholder={'Select'}
                            selectedId={nomineeStateId}
                            searchInput={true}
                            selectedName={nomineeState}
                            disbleClr={true}
                            error={nomineeStateError}
                            onSelect={(id, status) => _handleDropdown(id, status, 4)} />
                    </View>

                    <View style={[Styles.flexTwo, Styles.marginLeft8]}>

                        <Dropdown label={'City*'}
                            type={'search-city'}
                            data={cityData}
                            placeholder={'Select'}
                            selectedId={nomineeCityId}
                            searchInput={true}
                            selectedName={nomineeCity}
                            disbleClr={true}
                            error={nomineeCityError}
                            onSelect={(id, status) => _handleDropdown(id, status, 5)} />

                    </View>
                </View>

                <CustomTextInput id={'nominee_pincode'}
                    label={'Pincode*'}
                    placeholder={'787878'}
                    value={nomineePincode}
                    focusId={focusId}
                    inputRef={nomineePincodeRef}
                    keyboardType={'numeric'}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    onFocus={() => _onFocusAnimation('nominee_pincode')}
                    onEndEditing={() => _onBlurAnimation()}
                    onSubmitEditing={() => nomineePincodeRef.current.focus()}
                    returnKeyType={'done'}
                    autoCompleteType={'off'}
                    error={nomineePincodeError}
                    maxLength={6}
                    onChangeText={value => {
                        setNomineePincode(value);
                    }}
                />

                {
                    (props.is_kyc == false) &&
                    <View style={[Styles.marginLeftMinus16, Styles.marginRightMinus16]}>
                        <RadioGroup
                            label={'Nominee visibility on account statement*'}
                            data={ACCOUNT_STATEMENT}
                            selectedItem={accountCreationStatus}
                            wrapperStyle={[Styles.marginTop4]}
                            itemStyle={[, Styles.Width134, Styles.marginTop8, Styles.marginBottom8]}
                            textStyle={[Styles.interMedium]}
                            onSelectItem={_handleSelectItem} />
                    </View>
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

            {/* tax proof modal */}
            {/* {
                showIdProofModal == true &&
                <RelationModal show={showIdProofModal}
                    title={'Id proof'}
                    data={props.general_data.individual_identity_proof}
                    selectedId={nomineeIdProofId}
                    onClose={() => _closeModal(2)}
                    onSelect={_handleIdProof} />
            } */}
            {/* guardian relation */}
            {
                (showGuardianRelationModal == true) &&
                <RelationModal show={showGuardianRelationModal}
                    title={'Relation to guardian'}
                    data={props.minorNomineeRelation}
                    selectedId={nomineeIdProofId}
                    onClose={() => _closeModal(3)}
                    onSelect={_handleGuardianRelation} />
            }



        </View >
    )
}