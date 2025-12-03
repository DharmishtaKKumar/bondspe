/*
    File: nominee-card.js
    Description:  nominee card screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect, memo, useCallback, useMemo } from 'react';
import { View, Text, Keyboard, TouchableOpacity } from 'react-native';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { DatePicker, Dropdown, NomineeRadioGroup, PhoneInput, SectionTitle } from '../FormElement';
import { _getAge } from '../../../Helper';
import { RelationModal } from "../Modal";
import { Store } from '../../../Store';
import { Service } from '../../../Service';
import RadioGroup from '../FormElement/radio-group';
import { useSelector } from 'react-redux';
import CustomInputV2 from '../FormElement/custom-input-v2';

export default memo(NomineeCard);
function NomineeCard(props) {

    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const USER_DATA = useSelector((state) => state.Reducer.USER_DATA);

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
    const idGuardianNumberRef = useRef();
    const nomineeProofIdRef = useRef();
    const guardianProofIdRef = useRef();
    const phoneRef = useRef();
    const guardianPhoneRef = useRef();
    const emailRef = useRef();
    const emailGuardianRef = useRef();
    const nomineeCountryRef = useRef();
    const guardianCountryRef = useRef();
    const addressOneRef = useRef();
    const addressTwoRef = useRef();
    const guardianAddressOneRef = useRef();
    const stateRef = useRef();
    const stateGuardianRef = useRef();
    const stateNomineeRef = useRef();
    const nomineeCityRef = useRef();
    const guardianCityRef = useRef();
    const nomineePincodeRef = useRef();
    const guardianPincodeRef = useRef();

    //useState variables
    const [focusId, setFocusId] = useState('');
    const [nomineeName, setNomineeName] = useState(props.data.name ? props.data.name : '');
    const [nomineeId, setNomineeId] = useState(props.data.nominee_id ? props.data.nominee_id : null);
    const [dateOfBirth, setDateOfBirth] = useState(props.data.dob ? props.data.dob : '');
    const [relation, setRelation] = useState(props.data.relation_id ? props.data.relation_id : 33);
    const [allocation, setAllocation] = useState(props.data.allocation != null ? String(props.data.allocation) : '');
    const [guardianName, setGuardianName] = useState(props.data.guardian_name ? props.data.guardian_name : null);
    const [guardianRelation, setGuardianRelation] = useState(props.data?.guardian_relationship_id ? props.data?.guardian_relationship_id : 33);
    const [nomineeIdNumberInfo, setNomineeIdNumberInfo] = useState(props?.data?.identity_proof_number ?? '');
    const [guardianIdNumberInfo, setGuardianIdNumberInfo] = useState(props.data?.guardian_id_proof_number ? props.data?.guardian_id_proof_number : '');
    const [nomineeIdProofId, setNomineeIdProofId] = useState(props.data?.identity_proof_type ? props.data?.identity_proof_type : _findAadhaarId());
    const [nomineeIdProofIdName, setNomineeIdProofIdName] = useState('Aadhaar');
    const [guardianIdProofId, setGuardianIdProofId] = useState(props.data?.id_proof ? props.data?.id_proof : _findAadhaarId());
    const [guardianIdProofIdName, setGuardianIdProofIdName] = useState(props.data?.id_proof ? props.data?.id_proof : 'Aadhaar');
    // const [guardianPanNumber, setGuardianPanNumber] = useState(props.data.guardian_pan ? props.data.guardian_pan : null);
    const [countryCode, setCountryCode] = useState(props.data.contact_detail?.country_code ? props.data.contact_detail?.country_code : USER_DATA?.phone?.country_code ?? '+91');
    const [nomineePhone, setNomineePhone] = useState(props.data.contact_detail?.phone_number ? props.data.contact_detail?.phone_number : USER_DATA?.phone?.number ?? '');
    const [guardianCountryCode, setGuardianCountryCode] = useState(props.data?.guardian_contact_detail?.country_code ? props.data?.guardian_contact_detail?.country_code : USER_DATA?.phone?.country_code ?? '+91');
    const [guardianPhone, setGuardianPhone] = useState(props.data?.guardian_contact_detail?.phone_number ? props.data?.guardian_contact_detail?.phone_number : USER_DATA?.phone?.number ?? '');
    const [nomineeEmail, setNomineeEmail] = useState(props.data?.contact_detail?.email ? props.data?.contact_detail?.email : SIGNUP_PROGRESS_DATA?.kyc_data?.email ?? '');
    const [guardianEmail, setGuardianEmail] = useState(props.data?.guardian_contact_detail?.email ? props.data?.guardian_contact_detail?.email : SIGNUP_PROGRESS_DATA?.kyc_data?.email ?? '');
    const [selectedNomineeCountryId, setSelectedNomineeCountryId] = useState(props.data.nominee_address?.country_id ? props.data.nominee_address?.country_id : 251);
    // const [selectedNomineeCountryId, setSelectedNomineeCountryId] = useState(251)
    // const [selectedGuardianCountryId, setSelectedGuardianCountryId] = useState(251)
    const [selectedGuardianCountryId, setSelectedGuardianCountryId] = useState(props.data.guardian_address?.country_id ? props.guardian_address?.country_id : 251);
    const [nomineeAddressOne, setNomineeAddressOne] = useState(props.data.nominee_address?.address_line1 ? props.data.nominee_address?.address_line1 : '');
    const [nomineeAddressTwo, setNomineeAddressTwo] = useState(props.data.nominee_address?.address_line2 ? props.data.nominee_address?.address_line2 : '');
    const [guardianAddressOne, setGuardianAddressOne] = useState(props?.data.guardian_address?.address_line1 ? props?.guardian_address?.address_line1 : '');

    const [nomineeState, setNomineeState] = useState(props.data.nominee_address?.state ? props.data.nominee_address?.state : '');
    const [guardianState, setGuardianState] = useState(props.data?.guardian_address?.state ? props.data?.guardian_address?.state : '');
    const [nomineeStateId, setNomineeStateId] = useState(props.data.nominee_address?.state_id ? props.data.nominee_address?.state_id : null);
    const [guardianStateId, setGuardianStateId] = useState(props.data?.guardian_address?.state_id ? props.data?.guardian_address.state_id : null);
    const [nomineeCityId, setNomineeCityId] = useState(props.data.nominee_address?.city_id ? props.data.nominee_address?.city_id : null);
    const [guardianCityId, setGuardianCityId] = useState(props.data?.guardian_address?.city_id ? props.data?.guardian_address?.city_id : null);
    const [nomineeCity, setNomineeCity] = useState(props?.data.nominee_address?.city ? props.data.nominee_address.city : '');
    const [guardianCity, setGuardianCity] = useState(props?.data?.guardian_address?.city ? props.data?.guardian_address?.city : '');
    const [nomineePincode, setNomineePincode] = useState(props?.data.nominee_address?.pincode ? props?.nominee_address?.pincode : '')
    const [guardianPincode, setGuardianPincode] = useState(props?.data?.guardian_address?.pincode ? props?.data?.guardian_address?.pincode : '')

    const [nomineeNameError, setNomineeNameError] = useState('');
    const [relationError, setRelationError] = useState('');
    const [allocationError, setAllocationError] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [guardianNameError, setGuardianNameError] = useState('');
    const [guardianRelationError, setGuardianRelationError] = useState('');
    const [nomineeIdNumberInfoError, setNomineeIdNumberInfoError] = useState('');
    const [guardianIdNumberInfoError, setGuardianIdNumberInfoError] = useState('');
    const [nomineeIdProofError, setNomineeIdProofError] = useState('');
    const [guardianIdProofError, setGuardianIdProofError] = useState('');
    const [nomineePhoneError, setNomineePhoneError] = useState('');
    const [guardianPhoneError, setGuardianPhoneError] = useState('');
    const [nomineeEmailError, setNomineeEmailError] = useState('');
    const [guardianEmailError, setGuardianEmailError] = useState('');
    const [selectedNomineeCountryIdError, setSelectedNomineeCountryIdError] = useState('');
    const [selectedGuardianCountryIdError, setSelectedGuardianCountryIdError] = useState('');
    const [nomineeAddressError, setNomineeAddressError] = useState('');
    const [nomineeAddressTwoError, setNomineeAddressTwoError] = useState('');
    const [guardianAddressError, setGuardianAddressError] = useState('');
    const [nomineeStateError, setNomineeStateError] = useState('');
    const [guardianStateError, setGuardianStateError] = useState('');
    const [nomineeCityError, setNomineeCityError] = useState('');
    const [guardianCityError, setGuardianCityError] = useState('');
    const [nomineePincodeError, setNomineePincodeError] = useState('');
    const [guardianPincodeError, setGuardianPincodeError] = useState('');
    const [guardianPanNumberError, setGuardianPanNumberError] = useState('');
    const [nomineeErrors, setNomineeErrors] = useState({});
    const [showGuardianSection, setGuardianSectionStatus] = useState(false);

    // dropdown component handlers
    const [showRelationModal, setRelationModalStatus] = useState(false);
    const [showIdProofModal, setIdProofModalStatus] = useState(false);
    const [showGuardianRelationModal, setGuardianRelationModalStatus] = useState(false);
    const [defaultDate, setDefaultDate] = useState('');
    const [cityData, setCityData] = useState([]);
    const [accountCreationStatus, setAccountCreationStatus] = useState(null);
    const [isValidUserAddress, setIsValidUserAddress] = useState(false);

    // nominee address
    const [sameAsMyAddress, setSameAsMyAddress] = useState(true);

    const _validateAddress = (address) => {
        if (!address?.address_line1 || !address?.pincode || !address?.country_id || !address?.state || !address?.state_id || !address?.city || !address?.city_id) {
            return false;
        }
        return true;
    }

    useEffect(() => {
        let data = SIGNUP_PROGRESS_DATA?.kyc_data;
        let has_valid_address = _validateAddress(data?.address?.permanent_address);
        setIsValidUserAddress(has_valid_address);
        if (!has_valid_address) {
            _handleSameAsMyAddress(false);
        }

        if (sameAsMyAddress) {
            if (showGuardianSection) {
                setGuardianAddressOne(data?.address?.permanent_address?.address_line1 ?? '');
                setGuardianPincode(data?.address?.permanent_address?.pincode ?? '')
                setSelectedGuardianCountryId(data?.address?.permanent_address?.country_id ?? 251);
                setGuardianState(data?.address?.permanent_address?.state ?? '');
                setGuardianStateId(data?.address?.permanent_address?.state_id ?? '');
                setGuardianCity(data?.address?.permanent_address?.city ?? '')
                setGuardianCityId(data?.address?.permanent_address?.city_id ?? '');
            } else {
                setNomineeAddressOne(data?.address?.permanent_address?.address_line1 ?? '');
                setNomineePincode(data?.address?.permanent_address?.pincode ?? '')
                setSelectedNomineeCountryId(data?.address?.permanent_address?.country_id ?? 251);
                setNomineeState(data?.address?.permanent_address?.state ?? '');
                setNomineeStateId(data?.address?.permanent_address?.state_id ?? '');
                setNomineeCity(data?.address?.permanent_address?.city ?? '');
                setNomineeCityId(data?.address?.permanent_address?.city_id ?? '');
            }
        }
    }, [showGuardianSection]);

    function _findAadhaarId() {
        let id = 104;
        let index = props?.general_data?.nominee_identity_proof?.findIndex((item) => item?.name?.toLowerCase() == 'aadhaar');
        if (index != -1) {
            id = props?.general_data?.nominee_identity_proof[index].id;
        }
        return id;
    }

    useEffect(() => {
        let index = props?.general_data?.nominee_identity_proof?.findIndex((item) => item.id == props.data?.identity_proof_type);
        if (index != -1) {
            setNomineeIdProofIdName(props?.general_data?.nominee_identity_proof[index].name);
        }
        let index2 = props?.general_data?.nominee_identity_proof?.findIndex((item) => item.id == props.data?.id_proof);
        if (index2 != -1) {
            setGuardianIdProofIdName(props?.general_data?.nominee_identity_proof[index].name);
        }
    }, [props?.general_data]);

    useEffect(() => {
        if (props.data?.guardian_address?.state_id) {
            _getCityList(props.data?.guardian_address?.state_id);
        }
    }, [])

    useEffect(() => {
        if (cityData.length > 0) {
            let cityGuardianIndex = cityData?.findIndex((item) => item.id == props.data?.guardian_address?.city_id);
            if (cityGuardianIndex != -1) {
                setGuardianCity(cityData[cityGuardianIndex].name);
            }
        }
    }, [props.data, cityData])

    useEffect(() => {
        if (props.data?.nominee_address?.state_id && selectedNomineeCountryId == 251) {
            let stateIndex = props.state_data?.findIndex((item) => item.id == props.data?.nominee_address?.state_id);
            if (stateIndex != -1) {
                setNomineeState(props?.state_data[stateIndex].name);
            }
        }

        if (props.data?.guardian_address?.state_id && selectedNomineeCountryId == 251) {
            let stateGuardianIndex = props.state_data?.findIndex((item) => item.id == props.data?.guardian_address?.state_id);
            if (stateGuardianIndex != -1) {
                setGuardianState(props?.state_data[stateGuardianIndex].name);
            }
        }
    }, [props.state_data, props.data])

    // initial callback 
    useEffect(() => {
        if (props.data != undefined) {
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
            if (props.data?.nominations_info_visibility) {
                setAccountCreationStatus(props.data.nominations_info_visibility)
            }
            setNomineeName(props.data?.name ? props.data?.name : null);
            setNomineeId(props.data?.nominee_id ? props.data?.nominee_id : null);
            if (props.data?.relation_id) setRelation(props.data?.relation_id);
            setGuardianName(props.data?.guardian_name ? props.data?.guardian_name : null);
            setGuardianRelation(props.data?.guardian_relationship_id ? props.data?.guardian_relationship_id : null);
            // setGuardianPanNumber(props.data.guardian_pan ? props.data.guardian_pan : null);
            setNomineeIdNumberInfo(props.data?.identity_proof_number ?? '');
            setGuardianIdNumberInfo(props.data?.guardian_id_proof_number ? props.data?.guardian_id_proof_number : null);
            if (props.data?.guardian_id_proof_type) setGuardianIdProofId(props.data?.guardian_id_proof_type);
            if (props.data?.identity_proof_type) setNomineeIdProofId(props.data?.identity_proof_type);
            if (props.data?.contact_detail?.country_code) setCountryCode(props.data?.contact_detail?.country_code);
            if (props.data?.contact_detail?.phone_number) setNomineePhone(props.data?.contact_detail?.phone_number);
            if (props.data?.guardian_contact_detail?.country_code) setGuardianCountryCode(props.data?.guardian_contact_detail?.country_code);
            if (props.data?.guardian_contact_detail?.phone_number) setGuardianPhone(props.data?.guardian_contact_detail?.phone_number);
            if (props.data?.contact_detail?.email) setNomineeEmail(props.data?.contact_detail?.email);
            if (props.data?.guardian_contact_detail?.email) setGuardianEmail(props.data?.guardian_contact_detail?.email);

            // setCountryCode(props.data?.contact_detail?.country_code ? props.data?.contact_detail?.country_code : USER_DATA?.phone?.country_code ?? '+91');
            // setNomineePhone(props.data?.contact_detail?.phone_number ? props.data?.contact_detail?.phone_number : USER_DATA?.phone?.number ?? '');
            // setGuardianCountryCode(props.data?.guardian_contact_detail?.country_code ? props.data?.guardian_contact_detail?.country_code : USER_DATA?.phone?.country_code ?? '+91');
            // setGuardianPhone(props.data?.guardian_contact_detail?.phone_number ? props.data?.guardian_contact_detail?.phone_number : USER_DATA?.phone?.number ?? '');
            // setNomineeEmail(props.data?.contact_detail?.email ? props.data?.contact_detail?.email : SIGNUP_PROGRESS_DATA?.kyc_data?.email ?? '');
            // setGuardianEmail(props.data?.guardian_contact_detail?.email ? props.data?.guardian_contact_detail?.email : SIGNUP_PROGRESS_DATA?.kyc_data?.email ?? '');


            //setSelectedNomineeCountryId(props.data.nominee_address?.country_id ? props.data?.nominee_address?.country_id : null);
            //setSelectedGuardianCountryId(props.data?.guardian_address?.country_id? props.data?.guardian_address?.country_id: null);
            if (props.data?.nominee_address?.state_id) setNomineeStateId(props.data?.nominee_address?.state_id);
            if (props.data?.guardian_address?.state_id) setGuardianStateId(props.data?.guardian_address?.state_id);
            console.log('222 |', props.data.nominee_address?.address_line1);
            if (props.data.nominee_address?.address_line1) setNomineeAddressOne(props.data.nominee_address?.address_line1);
            if (props.data?.guardian_address?.address_line1) setGuardianAddressOne(props.data?.guardian_address?.address_line1);
            if (props.data?.nominee_address?.city_id) setNomineeCityId(props.data?.nominee_address?.city_id);
            if (props.data?.guardian_address?.city_id) setGuardianCityId(props.data?.guardian_address?.city_id);
            if (props.data.nominee_address?.city) setNomineeCity(props.data?.nominee_address?.city);
            if (props.data?.guardian_address?.city) setGuardianCity(props.data?.guardian_address?.city);
            if (props.data?.nominee_address?.pincode) setNomineePincode(props.data?.nominee_address?.pincode);
            if (props.data?.guardian_address?.pincode) setGuardianPincode(props.data?.guardian_address?.pincode)
            if (props.data.allocation != null) setAllocation(String(props.data.allocation));
        }

    }, []);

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

    // clear id number error
    useEffect(() => {
        setGuardianIdNumberInfoError('');
        if (guardianIdNumberInfo != null) {
            _updateNominee();
        }
    }, [guardianIdNumberInfo]);


    // clear id proof error
    useEffect(() => {
        setNomineeIdProofError('');
        if (nomineeIdProofId != null) {
            _updateNominee();
        }
    }, [nomineeIdProofId]);

    useEffect(() => {
        setGuardianIdProofError('');
        if (guardianIdProofId != null) {
            _updateNominee();
        }
    }, [guardianIdProofId])

    // clear nomineePhone error and handle get otp
    useEffect(() => {
        setNomineePhoneError('');
        if (nomineePhone != null) {
            _updateNominee();
        }
    }, [nomineePhone]);


    // clear nomineePhone error and handle get otp
    useEffect(() => {
        setGuardianPhoneError('');
        if (guardianPhone != null) {
            _updateNominee();
        }
    }, [guardianPhone]);

    // clear nomineeEmail error
    useEffect(() => {
        setNomineeEmailError('');
        if (nomineeEmail != null) {
            _updateNominee();
        }
    }, [nomineeEmail]);

    // clear nomineeEmail error
    useEffect(() => {
        setGuardianEmailError('');
        if (guardianEmail != null) {
            _updateNominee();
        }
    }, [guardianEmail]);

    // clear country error
    useEffect(() => {
        setSelectedNomineeCountryIdError('');
        if (selectedNomineeCountryId != null) {
            _updateNominee();
        }
    }, [selectedNomineeCountryId, nomineeState]);

    useEffect(() => {
        setSelectedGuardianCountryIdError('');
        if (selectedGuardianCountryId != null) {
            _updateNominee();
        }
    }, [selectedGuardianCountryId, guardianState]);


    // clear address error
    useEffect(() => {
        setNomineeAddressError('');
        if (nomineeAddressOne != null) {
            _updateNominee();
        }
    }, [nomineeAddressOne]);

    // useEffect(() => {
    //     setNomineeAddressTwoError('');
    //     if (nomineeAddressTwo != null) {
    //         _updateNominee();
    //     }
    // }, [nomineeAddressTwo]);

    // clear address error
    useEffect(() => {
        setGuardianAddressError('');
        if (guardianAddressOne != null) {
            _updateNominee();
        }
    }, [guardianAddressOne]);

    // clear state error
    useEffect(() => {
        setNomineeStateError('');
        if (nomineeStateId != null || (selectedNomineeCountryId != 251 && nomineeState?.length > 0)) {
            _updateNominee();
        }
    }, [nomineeStateId, nomineeState]);

    // clear state error
    useEffect(() => {
        setGuardianStateError('');
        if (guardianStateId != null || (selectedGuardianCountryId != 251 && guardianState?.length > 0)) {
            _updateNominee();
        }
    }, [guardianStateId, guardianState]);

    // clear city error
    useEffect(() => {
        setNomineeCityError('');
        if (nomineeCityId != null || (selectedNomineeCountryId != 251 && nomineeCity?.length > 0)) {
            _updateNominee();
        }
    }, [nomineeCityId, nomineeCity]);

    // clear city error
    useEffect(() => {
        setGuardianCityError('');
        if (guardianCityId != null || (selectedGuardianCountryId != 251 && guardianCity?.length > 0)) {
            _updateNominee();
        }
    }, [guardianCityId, guardianCity]);

    useEffect(() => {
        setNomineePincodeError('');
        if (nomineePincode != null) {
            _updateNominee();
        }
    }, [nomineePincode]);

    useEffect(() => {
        setGuardianPincodeError('');
        if (guardianPincode != null) {
            _updateNominee();
        }
    }, [guardianPincode]);

    // clear date of birth error 
    useEffect(() => {
        setDateOfBirthError('');
        if (dateOfBirth != null) {
            _updateNominee();
        }
    }, [dateOfBirth]);


    // clear guardian relation error
    // useEffect(() => {
    //     setGuardianPanNumberError('');
    //     if (guardianPanNumber != null) {
    //         _updateNominee();
    //     }
    // }, [guardianPanNumber]);

    // update nominee to send data back to the parent file
    const _updateNominee = () => {
        let data = {
            nomineeId: nomineeId,
            name: nomineeName,
            relation_id: relation,
            relation: null,
            dob: dateOfBirth,
            dob_str: null,
            allocation: allocation,
            guardian_name: showGuardianSection ? guardianName : null,
            guardian_relationship_id: showGuardianSection ? guardianRelation : null,
            guardian_relationship: null,
            guardian_id_proof_type: showGuardianSection ? guardianIdProofId : null,
            guardian_id_proof_type_name: showGuardianSection ? guardianIdProofIdName : null,
            guardian_id_proof_number: showGuardianSection ? guardianIdNumberInfo : null,
            guardian_address: {
                address_line1: showGuardianSection ? guardianAddressOne : null,
                state_id: showGuardianSection ? guardianStateId : null,
                state_name: showGuardianSection ? guardianState : null,
                city_id: showGuardianSection ? guardianCityId : null,
                city: showGuardianSection ? guardianCity : null,
                pincode: showGuardianSection ? guardianPincode : null,
                country_id: showGuardianSection ? selectedGuardianCountryId : null,
                country: null
            },
            identity_proof_type: showGuardianSection ? null : nomineeIdProofId,
            identity_proof_name: showGuardianSection ? null : nomineeIdProofIdName,
            identity_proof_number: showGuardianSection ? null : nomineeIdNumberInfo,
            nominee_address: {
                address_line1: nomineeAddressOne,
                state_id: nomineeStateId,
                state_name: showGuardianSection ? null : nomineeState,
                city_id: nomineeCityId,
                city: showGuardianSection ? null : nomineeCity,
                pincode: nomineePincode,
                country_id: showGuardianSection ? null : selectedNomineeCountryId,
                country: null,
            },
            guardian_contact_detail: {
                email: showGuardianSection ? guardianEmail : null,
                country_code: showGuardianSection ? guardianCountryCode : null,
                phone_number: showGuardianSection ? guardianPhone : null
            },
            contact_detail: {
                email: showGuardianSection ? null : nomineeEmail,
                country_code: showGuardianSection ? null : countryCode,
                phone_number: showGuardianSection ? null : nomineePhone,
            },
            account_creation_status: accountCreationStatus,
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
                nameRef?.current?.focus();
            }
            if (current_nominee && nomineeErrors.relation) {
                setRelationError(nomineeErrors.relation);
                setTimeout(() => {
                    if (relationRef?.current) {
                        relationRef?.current?.focus();
                    }
                }, 700);
            }

            if (current_nominee && nomineeErrors.allocation) {
                setAllocationError(nomineeErrors.allocation);
                setTimeout(() => {
                    if (allocationRef?.current) {
                        allocationRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.dateOfBirth) {
                setDateOfBirthError(nomineeErrors.dateOfBirth);
            }

            if (current_nominee && nomineeErrors.guardianName) {
                setGuardianNameError(nomineeErrors.guardianName);
                setTimeout(() => {
                    if (guardianNameRef?.current) {
                        guardianNameRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianRelation) {
                setGuardianRelationError(nomineeErrors.guardianRelation);
            }
            // if (current_nominee && nomineeErrors.guardianPan) {
            //     setGuardianPanNumberError(nomineeErrors.guardianPan);
            //     setTimeout(() => {
            //         if (guardianPanRef.current) {
            //             guardianPanRef.current.focus();
            //         }
            //     }, 700);
            // }
            if (current_nominee && nomineeErrors.nomineeIdProof) {
                setGuardianRelationError(nomineeErrors.nomineeIdProof);
            }
            if (current_nominee && nomineeErrors.nomineeProofId) {
                setNomineeIdProofError(nomineeErrors.nomineeProofId);
                setTimeout(() => {
                    if (nomineeProofIdRef?.current) {
                        nomineeProofIdRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianProofId) {
                setGuardianIdProofError(nomineeErrors.guardianProofId);
                setTimeout(() => {
                    if (guardianProofIdRef?.current) {
                        guardianProofIdRef?.current?.focus();
                    }
                }, 700);
            }

            if (current_nominee && nomineeErrors.nomineeIdNumber) {
                setNomineeIdNumberInfoError(nomineeErrors.nomineeIdNumber);
                setTimeout(() => {
                    if (idNumberRef?.current) {
                        idNumberRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianIdNumber) {
                setGuardianIdNumberInfoError(nomineeErrors.guardianIdNumber);
                setTimeout(() => {
                    if (idGuardianNumberRef?.current) {
                        idGuardianNumberRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineePhoneNumber) {
                setNomineePhoneError(nomineeErrors.nomineePhoneNumber);
                setTimeout(() => {
                    if (phoneRef?.current) {
                        phoneRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianPhoneNumber) {
                setGuardianPhoneError(nomineeErrors.guardianPhoneNumber);
                setTimeout(() => {
                    if (guardianPhoneRef?.current) {
                        guardianPhoneRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeEmailId) {
                setNomineeEmailError(nomineeErrors.nomineeEmailId);
                setTimeout(() => {
                    if (emailRef?.current) {
                        emailRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianEmailId) {
                setGuardianEmailError(nomineeErrors.guardianEmailId);
                setTimeout(() => {
                    if (emailGuardianRef?.current) {
                        emailGuardianRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeCountry) {
                setSelectedNomineeCountryIdError(nomineeErrors.nomineeCountry);
                setTimeout(() => {
                    if (nomineeCountryRef?.current) {
                        nomineeCountryRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianCountry) {
                setSelectedGuardianCountryIdError(nomineeErrors.guardianCountry);
                setTimeout(() => {
                    if (guardianCountryRef?.current) {
                        guardianCountryRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeAddress) {
                setNomineeAddressError(nomineeErrors.nomineeAddress);
                setTimeout(() => {
                    if (addressOneRef?.current) {
                        addressOneRef?.current?.focus();
                    }
                }, 700);
            }

            // Need to Test this
            // if (current_nominee && nomineeErrors.nomineeAddressTwo) {
            //     setNomineeAddressTwoError(nomineeErrors.nomineeAddressTwo);
            //     setTimeout(() => {
            //         if (addressTwoRef?.current) {
            //             addressTwoRef?.current?.focus();
            //         }
            //     }, 700);
            // }

            if (current_nominee && nomineeErrors.guardianAddress) {
                setGuardianAddressError(nomineeErrors.guardianAddress);
                setTimeout(() => {
                    if (guardianAddressOneRef?.current) {
                        guardianAddressOneRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeSelectedState) {
                setNomineeStateError(nomineeErrors.nomineeSelectedState);
                setTimeout(() => {
                    if (stateRef?.current) {
                        stateRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianSelectedState) {
                setGuardianStateError(nomineeErrors.guardianSelectedState);
                setTimeout(() => {
                    if (stateGuardianRef?.current) {
                        stateGuardianRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeSelectedCity) {
                setNomineeCityError(nomineeErrors.nomineeSelectedCity);
                setTimeout(() => {
                    if (nomineeCityRef?.current) {
                        nomineeCityRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianSelectedCity) {
                setGuardianCityError(nomineeErrors.guardianSelectedCity);
                setTimeout(() => {
                    if (guardianCityRef?.current) {
                        guardianCityRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.nomineeSelectedPincode) {
                setNomineePincodeError(nomineeErrors.nomineeSelectedPincode);
                setTimeout(() => {
                    if (nomineePincodeRef?.current) {
                        nomineePincodeRef?.current?.focus();
                    }
                }, 700);
            }
            if (current_nominee && nomineeErrors.guardianSelectedPincode) {
                setGuardianPincodeError(nomineeErrors.guardianSelectedPincode);
                setTimeout(() => {
                    if (guardianPincodeRef?.current) {
                        guardianPincodeRef?.current?.focus();
                    }
                }, 700);
            }
        }
        console.log("nomineeErrors", nomineeErrors)
    }, [nomineeErrors]);

    // Function - handling same as my address check box
    const _handleSameAsMyAddress = (status) => {
        setSameAsMyAddress(status);
        if (!status) {
            setGuardianAddressOne('');
            setGuardianPincode('');
            setSelectedGuardianCountryId('');
            setGuardianState('');
            setGuardianStateId('');
            setGuardianCity('');
            setGuardianCityId('');
            setNomineeAddressOne('');
            setNomineePincode('');
            setSelectedNomineeCountryId(251);
            setNomineeState('');
            setNomineeStateId('');
            setNomineeCity('');
            setNomineeCityId('');
        } else {
            let data = SIGNUP_PROGRESS_DATA?.kyc_data;
            if (showGuardianSection) {
                setGuardianAddressOne(data?.address?.permanent_address?.address_line1 ?? '');
                setGuardianPincode(data?.address?.permanent_address?.pincode ?? '')
                setSelectedGuardianCountryId(data?.address?.permanent_address?.country_id ?? 251);
                setGuardianState(data?.address?.permanent_address?.state ?? '');
                setGuardianStateId(data?.address?.permanent_address?.state_id ?? '');
                setGuardianCity(data?.address?.permanent_address?.city ?? '')
                setGuardianCityId(data?.address?.permanent_address?.city_id ?? '');
            } else {
                setNomineeAddressOne(data?.address?.permanent_address?.address_line1 ?? '');
                setNomineePincode(data?.address?.permanent_address?.pincode ?? '')
                setSelectedNomineeCountryId(data?.address?.permanent_address?.country_id ?? 251);
                setNomineeState(data?.address?.permanent_address?.state ?? '');
                setNomineeStateId(data?.address?.permanent_address?.state_id ?? '');
                setNomineeCity(data?.address?.permanent_address?.city ?? '');
                setNomineeCityId(data?.address?.permanent_address?.city_id ?? '');
            }
        }
    }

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
    function _handleDropdown(data, status, type, name) {
        console.log('data, status, type:', data, status, type);
        console.log('data :::', data, name);

        if (type === 1) {   // nominee relation
            setRelation(data.id);
            setRelationError('');
            setRelationModalStatus(status);
        };
        if (type === 2) {   // nominee relation
            setGuardianRelation(data.id);
            setGuardianRelationError('');
            setRelationModalStatus(status);
        };
        if (type === 3) {   // nominee relation
            console.log('data :::', data);
            setGuardianIdProofId(data);
            setGuardianIdProofIdName(name);
            setGuardianIdNumberInfo('');
            setGuardianIdProofError('');
        };
        if (type == 4) {
            setSelectedGuardianCountryId(data.id);
            setSelectedGuardianCountryIdError('');
            setGuardianState('');
            setGuardianCity('')
            setGuardianStateId(null);
            setGuardianCityId(null);
            setGuardianAddressOne('');
            setGuardianPincode('');
            // setNomineeIdProofId(data);
            // setNomineeIdProofError('');
        }
        if (type == 5) {
            if (selectedGuardianCountryId == 251) {
                setGuardianStateId(data.id);
                setGuardianState(data.name);
                setGuardianStateError('');
                _getCityList(data.id);
            } else {
                setGuardianStateId(null);
                setGuardianState(data.name);
                setGuardianStateError('');
            }
        }
        if (type == 6) {
            if (selectedGuardianCountryId == 251) {
                console.log('data.id:', data.id, data.name);
                setGuardianCityId(data.id);
                setGuardianCity(data.name);
                setGuardianCityError('');
            } else {
                setGuardianCityId(null);
                setGuardianCity(data.name);
                setGuardianCityError('');
            }
        }
        if (type == 7) {
            setNomineeIdProofId(data);
            setNomineeIdProofIdName(name);
            setNomineeIdNumberInfo('');
            setNomineeIdProofError('');
        }
        if (type == 8) {
            setSelectedNomineeCountryId(data.id);
            setSelectedNomineeCountryIdError('');
            setNomineeState('');
            setNomineeStateId(null);
            setNomineeCity('');
            setNomineeCityId(null);
            setNomineeAddressOne('');
            setNomineePincode('');
            // _getCityList(id);
        }
        if (type == 9) {
            console.log('data.id:', data.id);

            if (selectedNomineeCountryId == 251) {
                setNomineeStateId(data.id);
                setNomineeState(data.name);
                setNomineeStateError('');
                _getCityList(data.id);
            } else {
                setNomineeStateId(null);
                setNomineeState(data.name);
                setNomineeStateError('');
                setNomineeCity('');
            }
        }
        if (type == 10) {
            if (selectedNomineeCountryId == 251 || selectedNomineeCountryId == null) {
                setNomineeCityId(data.id);
                setNomineeCity(data.name);
                setNomineeCityError('');
            } else {
                setNomineeCityId(null);
                setNomineeCity(data.name);
                setNomineeCityError('');
            }
        }

        // if (type === 2) {   // guardian relation
        //     setGuardianRelation(id)
        //     setGuardianRelationError('');
        // };

    }

    // handle selected item 
    function _handleSelectItem(data) {
        setAccountCreationStatus(data);
    }


    // Function - handling country selection
    const _handleCountryCode = (code) => {
        setCountryCode(code);
        setNomineePhone('');
    }

    const _handleGuardianCountryCode = (code) => {
        setGuardianCountryCode(code);
        setGuardianPhone('');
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
        } else if (type == 2) {
            setIdProofModalStatus(false);
        } else if (type == 3) {
            setGuardianRelationModalStatus(false);
        }
    }

    // API - get city data
    async function _getCityList(state_id) {
        console.log('city id api::', state_id);
        let is_get = false;
        let api = 'general/cities';
        let params = {
            state_id: state_id
        };
        console.log('params:::', params);

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response', response, params);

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
                <CustomInputV2 id={'name'}
                    label={'Name as per PAN*'}
                    placeholder={'Jane Doe'}
                    value={nomineeName}
                    autoCapitalize='words'
                    focusId={focusId}
                    editable={true}
                    inputRef={nameRef}
                    placeholderTextColor={COLORS.LIGHT_GREY}
                    onFocus={() => _onFocusAnimation('name')}
                    onEndEditing={() => _onBlurAnimation()}
                    onSubmitEditing={() => nameRef?.current?.blur()}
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
                    isV2={true}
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
                                <CustomInputV2 id={'allocation'}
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
                                    onSubmitEditing={() => allocationRef?.current?.focus()}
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
                                    isV2={true}
                                    value={dateOfBirth}
                                    error={dateOfBirthError}
                                    defaultDate={defaultDate}
                                    switchInitialDate={true}
                                    onConfirm={_handleDOBDate} />
                            </View>
                        </View>

                        :
                        <View>
                            <CustomInputV2 id={'allocation'}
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
                                onSubmitEditing={() => allocationRef?.current?.focus()}
                                returnKeyType={'next'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={allocationError}
                                onChangeText={value => {
                                    setAllocation(value);
                                }} />
                            <DatePicker label={'Date of birth*'}
                                isV2={true}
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

                            <CustomInputV2 id={'guardian_relationship'}
                                label={'Guardian name*'}
                                placeholder={'John Doe '}
                                value={guardianName}
                                autoCapitalize='words'
                                focusId={focusId}
                                editable={true}
                                inputRef={guardianNameRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                onFocus={() => _onFocusAnimation('guardian_relationship')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => idGuardianNumberRef?.current?.blur()}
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
                                isV2={true}
                                data={props.minorNomineeRelation}
                                type={'guardianRelation'}
                                selectedId={guardianRelation}
                                placeholder={'Select'}
                                error={guardianRelationError}
                                updateModalStatus={_handleGuardianRelationModal}
                                onSelect={(id, status) => _handleDropdown(id, status, 2)} />

                            <Dropdown label={'Guardian ID proof*'}
                                isV2={true}
                                type={'idProof'}
                                data={props?.general_data?.nominee_identity_proof}
                                selectedId={guardianIdProofId}
                                placeholder={'Select'}
                                error={guardianIdProofError}
                                // updateModalStatus={_handleProofModal}
                                onSelect={(data, status, name) => _handleDropdown(data, status, 3, name)} />

                            {
                                (guardianIdProofId != null) &&
                                <CustomInputV2 id={'guardian_id_proof_number'}
                                    label={`${guardianIdProofIdName} number*`}
                                    placeholder={guardianIdProofIdName == 'Aadhaar' ? 'Enter the last 4 digits of aadhaar*' : `Enter nominee's ${guardianIdProofIdName} number`}
                                    value={guardianIdNumberInfo}
                                    autoCapitalize='words'
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={idGuardianNumberRef}
                                    keyboardType={guardianIdProofIdName == 'Aadhaar' ? 'number-pad' : null}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('guardian_id_proof_number')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => idGuardianNumberRef?.current?.blur()}
                                    returnKeyType={'next'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    selectionColor={COLORS.GREY}
                                    error={guardianIdNumberInfoError}
                                    maxLength={guardianIdProofIdName == 'Aadhaar' ? 4 : null}
                                    onChangeText={value => {
                                        setGuardianIdNumberInfo(value);
                                    }} />
                            }

                            {/* mobile number input */}
                            <PhoneInput id={'phone_number'}
                                isV2={true}
                                isCountriesDisabled={false}
                                countryCode={countryCode}
                                label={'Mobile number*'}
                                placeholder={'0000000000'}
                                value={guardianPhone}
                                focusId={focusId}
                                editable={true}
                                inputRef={guardianPhoneRef}
                                returnKeyType={'done'}
                                keyboardType={'number-pad'}
                                multiline={false}
                                // maxLength={10}
                                error={guardianPhoneError}
                                onFocus={() => _onFocusAnimation('phone_number')}
                                onBlur={() => _onBlurAnimation()}
                                onChangeCountryCode={_handleGuardianCountryCode}
                                onSubmitEditing={() => emailGuardianRef?.current?.blur()}
                                onChangeText={(value) => {
                                    setGuardianPhone(value);
                                }} />

                            <CustomInputV2 id={'email'}
                                label={'Email'}
                                placeholder={'Eg: johndoe@gmail.com'}
                                value={guardianEmail}
                                autoCapitalize='none'
                                focusId={focusId}
                                editable={true}
                                inputRef={emailGuardianRef}
                                placeholderTextColor={COLORS.LIGHT_GREY}
                                returnKeyType={'next'}
                                keyboardType={'nomineeEmail-address'}
                                secureTextEntry={false}
                                autoCompleteType={'off'}
                                selectionColor={COLORS.GREY}
                                error={guardianEmailError}
                                onFocus={() => _onFocusAnimation('email')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => guardianAddressOneRef?.current?.focus()}
                                onChangeText={text => {
                                    setGuardianEmail(text);
                                }} />
                            {/* pan input */}
                            {/* <CustomInputV2 id={'guardian_pan'}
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

                            {/* <View style={[Styles.paddingHorizontal16]}> */}
                            {
                                (isValidUserAddress) && (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handleSameAsMyAddress(!sameAsMyAddress)}
                                        style={[Styles.rowCenter, Styles.marginBottom24]}>
                                        <Icon name={sameAsMyAddress == true ? 'box-check' : 'box-uncheck'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.BLUE}
                                            style={[Styles.marginRight8]} />
                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, { color: '#212121CC' }]}>
                                            Same as my address
                                        </Text>
                                    </TouchableOpacity>
                                )
                            }
                            {
                                (!sameAsMyAddress) &&
                                <View>
                                    <Dropdown label={'Country*'}
                                        isV2={true}
                                        type={'country'}
                                        data={props.country_data}
                                        placeholder={'Select'}
                                        selectedId={selectedGuardianCountryId}
                                        error={selectedGuardianCountryIdError}
                                        onSelect={(data, status) => _handleDropdown(data, status, 4)} />
                                    {/* </View> */}

                                    <CustomInputV2 id={'address_line1'}
                                        label={'Address line 1*'}
                                        placeholder={'202, Apts, Jawahar Road.....'}
                                        value={guardianAddressOne}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        inputRef={addressOneRef}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('address_line1')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => nomineePincodeRef?.current?.focus()}
                                        returnKeyType={'next'}
                                        autoCompleteType={'off'}
                                        error={guardianAddressError}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setGuardianAddressOne(value);
                                        }} />


                                    {
                                        (selectedGuardianCountryId != null) &&
                                        <>
                                            {
                                                (selectedGuardianCountryId == 251) ?
                                                    <View style={[Styles.row]}>
                                                        <View style={[Styles.flexTwo]}>
                                                            <Dropdown label={'State*'}
                                                                isV2={true}
                                                                type={'search-state'}
                                                                data={props.state_data}
                                                                placeholder={'Select'}
                                                                selectedId={guardianStateId}
                                                                searchInput={true}
                                                                selectedName={guardianState}
                                                                disbleClr={true}
                                                                error={guardianStateError}
                                                                onSelect={(id, status) => _handleDropdown(id, status, 5)} />
                                                        </View>

                                                        <View style={[Styles.flexTwo, Styles.marginLeft8]}>

                                                            <Dropdown label={'City*'}
                                                                isV2={true}
                                                                type={'search-city'}
                                                                data={cityData}
                                                                placeholder={'Select'}
                                                                selectedId={guardianCityId}
                                                                searchInput={true}
                                                                selectedName={guardianCity}
                                                                disbleClr={true}
                                                                error={guardianCityError}
                                                                onSelect={(id, status) => _handleDropdown(id, status, 6)} />

                                                        </View>
                                                    </View>
                                                    :
                                                    <>
                                                        <CustomInputV2 id={'state'}
                                                            label={'State*'}
                                                            placeholder={'Karnataka'}
                                                            value={guardianState}
                                                            autoCapitalize='words'
                                                            focusId={focusId}
                                                            // editable={true}
                                                            inputRef={stateGuardianRef}
                                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                                            onFocus={() => _onFocusAnimation('state')}
                                                            onSubmitEditing={() => guardianCityRef.current.focus()}
                                                            onEndEditing={() => _onBlurAnimation()}
                                                            returnKeyType={'next'}
                                                            autoCompleteType={'off'}
                                                            error={guardianStateError}
                                                            maxLength={null}
                                                            onChangeText={value => {
                                                                setGuardianState(value);
                                                            }}
                                                        />

                                                        <CustomInputV2 id={'City'}
                                                            label={'City*'}
                                                            placeholder={'Bangalore'}
                                                            value={guardianCity}
                                                            autoCapitalize='words'
                                                            focusId={focusId}
                                                            // editable={true}
                                                            inputRef={guardianCityRef}
                                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                                            onFocus={() => _onFocusAnimation('corresCity')}
                                                            onSubmitEditing={() => guardianPincodeRef.current.focus()}
                                                            onEndEditing={() => _onBlurAnimation()}
                                                            returnKeyType={'next'}
                                                            autoCompleteType={'off'}
                                                            error={guardianCityError}
                                                            maxLength={null}
                                                            onChangeText={value => {
                                                                setGuardianCity(value);
                                                            }}
                                                        />
                                                    </>

                                            }
                                        </>
                                    }


                                    <CustomInputV2 id={'guardian_pincode'}
                                        label={'Pincode*'}
                                        placeholder={'787878'}
                                        value={guardianPincode}
                                        focusId={focusId}
                                        inputRef={guardianPincodeRef}
                                        keyboardType={'numeric'}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('guardian_pincode')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => guardianPincodeRef?.current?.focus()}
                                        returnKeyType={'done'}
                                        autoCompleteType={'off'}
                                        error={guardianPincodeError}
                                        maxLength={6}
                                        onChangeText={value => {
                                            setGuardianPincode(value);
                                        }}
                                    />
                                </View>
                            }
                        </>
                        :
                        <>
                            <Dropdown label={'Select Identity document*'}
                                isV2={true}
                                type={'idProof'}
                                data={props?.general_data?.nominee_identity_proof}
                                selectedId={nomineeIdProofId}
                                placeholder={'Select'}
                                error={nomineeIdProofError}
                                // updateModalStatus={_handleProofModal}
                                onSelect={(data, status, name) => _handleDropdown(data, status, 7, name)} />

                            {
                                (nomineeIdProofId != null) &&
                                <CustomInputV2 id={'nominee_id_number'}
                                    // label={'ID no*'}
                                    // label={'Enter nominee' `${nomineeIdProofIdName}`}
                                    label={`${nomineeIdProofIdName} number*`}
                                    placeholder={nomineeIdProofIdName == 'Aadhaar' ? 'Enter the last 4 digits of aadhaar*' : `Enter nominee's ${nomineeIdProofIdName} number`}
                                    value={nomineeIdNumberInfo}
                                    autoCapitalize='words'
                                    focusId={focusId}
                                    editable={true}
                                    inputRef={idNumberRef}
                                    keyboardType={nomineeIdProofIdName == 'Aadhaar' ? 'number-pad' : null}
                                    placeholderTextColor={COLORS.LIGHT_GREY}
                                    onFocus={() => _onFocusAnimation('nominee_id_number')}
                                    onEndEditing={() => _onBlurAnimation()}
                                    onSubmitEditing={() => idNumberRef?.current?.blur()}
                                    returnKeyType={'next'}
                                    secureTextEntry={false}
                                    autoCompleteType={'off'}
                                    selectionColor={COLORS.GREY}
                                    error={nomineeIdNumberInfoError}
                                    maxLength={nomineeIdProofIdName == 'Aadhaar' ? 4 : null}
                                    onChangeText={value => {
                                        setNomineeIdNumberInfo(value);
                                    }} />
                            }


                            {/* mobile number input */}
                            <PhoneInput id={'nominee_phone'}
                                isV2={true}
                                isCountriesDisabled={false}
                                countryCode={countryCode}
                                label={'Mobile number*'}
                                placeholder={'0000000000'}
                                value={nomineePhone}
                                focusId={focusId}
                                editable={true}
                                inputRef={phoneRef}
                                returnKeyType={'done'}
                                keyboardType={'number-pad'}
                                multiline={false}
                                maxLength={10}
                                error={nomineePhoneError}
                                onFocus={() => _onFocusAnimation('nominee_phone')}
                                onBlur={() => _onBlurAnimation()}
                                onChangeCountryCode={_handleCountryCode}
                                onSubmitEditing={() => emailRef?.current?.blur()}
                                onChangeText={(value) => {
                                    setNomineePhone(value);
                                }} />

                            <CustomInputV2 id={'email'}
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
                                onFocus={() => _onFocusAnimation('email')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => addressOneRef?.current?.focus()}
                                onChangeText={text => {
                                    setNomineeEmail(text);
                                }} />

                            {
                                (isValidUserAddress) && (
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handleSameAsMyAddress(!sameAsMyAddress)}
                                        style={[Styles.rowCenter, Styles.marginBottom24]}>
                                        <Icon name={sameAsMyAddress == true ? 'box-check' : 'box-uncheck'}
                                            size={CONSTANTS.Width24}
                                            color={COLORS.BLUE}
                                            style={[Styles.marginRight8]} />
                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, { color: '#212121CC' }]}>
                                            Same as my address
                                        </Text>
                                    </TouchableOpacity>
                                )
                            }
                            {
                                (!sameAsMyAddress) &&
                                <View>
                                    {/* <View style={[Styles.paddingHorizontal16]}> */}
                                    <Dropdown label={'Country*'}
                                        isV2={true}
                                        type={'country'}
                                        data={props.country_data}
                                        placeholder={'Select'}
                                        selectedId={selectedNomineeCountryId}
                                        error={selectedNomineeCountryIdError}
                                        onSelect={(data, status) => _handleDropdown(data, status, 8)} />
                                    {/* </View> */}

                                    <CustomInputV2 id={'nominee_address'}
                                        label={'Address line 1*'}
                                        placeholder={'202, Apts, Jawahar Road.....'}
                                        value={nomineeAddressOne}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        inputRef={addressOneRef}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('nominee_address')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => nomineePincodeRef?.current?.focus()}
                                        returnKeyType={'next'}
                                        autoCompleteType={'off'}
                                        error={nomineeAddressError}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setNomineeAddressOne(value);
                                        }} />

                                    {/* <CustomInputV2 id={'nominee_address2'}
                                        label={'Address line 2*'}
                                        placeholder={'202, Apts, Jawahar Road.....'}
                                        value={nomineeAddressTwo}
                                        autoCapitalize='words'
                                        focusId={focusId}
                                        inputRef={addressTwoRef}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('nominee_address')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => nomineePincodeRef?.current?.focus()}
                                        returnKeyType={'next'}
                                        autoCompleteType={'off'}
                                        error={nomineeAddressTwoError}
                                        maxLength={null}
                                        onChangeText={value => {
                                            setNomineeAddressTwo(value);
                                        }} /> */}

                                    {
                                        (selectedNomineeCountryId != null) &&
                                        <>
                                            {
                                                (selectedNomineeCountryId == 251) ?
                                                    <View style={[Styles.row]}>
                                                        <View style={[Styles.flexTwo]}>
                                                            <Dropdown label={'State*'}
                                                                isV2={true}
                                                                type={'search-state'}
                                                                data={props.state_data}
                                                                placeholder={'Select'}
                                                                selectedId={showGuardianSection ? guardianStateId : nomineeStateId}
                                                                searchInput={true}
                                                                selectedName={showGuardianSection ? guardianState : nomineeState}
                                                                disbleClr={true}
                                                                error={nomineeStateError}
                                                                onSelect={(id, status) => _handleDropdown(id, status, 9)} />
                                                        </View>

                                                        <View style={[Styles.flexTwo, Styles.marginLeft8]}>

                                                            <Dropdown label={'City*'}
                                                                isV2={true}
                                                                type={'search-city'}
                                                                data={cityData}
                                                                placeholder={'Select'}
                                                                selectedId={showGuardianSection ? guardianCityId : nomineeCityId}
                                                                searchInput={true}
                                                                selectedName={showGuardianSection ? guardianCity : nomineeCity}
                                                                disbleClr={true}
                                                                error={nomineeCityError}
                                                                onSelect={(id, status) => _handleDropdown(id, status, 10)} />

                                                        </View>
                                                    </View>
                                                    :
                                                    <>
                                                        <CustomInputV2 id={'state'}
                                                            label={'State*'}
                                                            placeholder={'Karnataka'}
                                                            value={nomineeState}
                                                            autoCapitalize='words'
                                                            focusId={focusId}
                                                            // editable={true}
                                                            inputRef={stateNomineeRef}
                                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                                            onFocus={() => _onFocusAnimation('state')}
                                                            onSubmitEditing={() => nomineeCityRef.current.focus()}
                                                            onEndEditing={() => _onBlurAnimation()}
                                                            returnKeyType={'next'}
                                                            autoCompleteType={'off'}
                                                            error={nomineeStateError}
                                                            maxLength={null}
                                                            onChangeText={value => {
                                                                setNomineeState(value);
                                                            }}
                                                        />

                                                        <CustomInputV2 id={'City'}
                                                            label={'City*'}
                                                            placeholder={'Bangalore'}
                                                            value={nomineeCity}
                                                            autoCapitalize='words'
                                                            focusId={focusId}
                                                            // editable={true}
                                                            inputRef={nomineeCityRef}
                                                            placeholderTextColor={COLORS.LIGHT_GREY}
                                                            onFocus={() => _onFocusAnimation('corresCity')}
                                                            onSubmitEditing={() => nomineePincodeRef.current.focus()}
                                                            onEndEditing={() => _onBlurAnimation()}
                                                            returnKeyType={'next'}
                                                            autoCompleteType={'off'}
                                                            error={nomineeCityError}
                                                            maxLength={null}
                                                            onChangeText={value => {
                                                                setNomineeCity(value);
                                                            }}
                                                        />
                                                    </>

                                            }
                                        </>
                                    }

                                    <CustomInputV2 id={'nominee_pincode'}
                                        label={'Pincode*'}
                                        placeholder={'787878'}
                                        value={nomineePincode}
                                        focusId={focusId}
                                        inputRef={nomineePincodeRef}
                                        keyboardType={'numeric'}
                                        placeholderTextColor={COLORS.LIGHT_GREY}
                                        onFocus={() => _onFocusAnimation('nominee_pincode')}
                                        onEndEditing={() => _onBlurAnimation()}
                                        onSubmitEditing={() => nomineePincodeRef?.current?.focus()}
                                        returnKeyType={'done'}
                                        autoCompleteType={'off'}
                                        error={nomineePincodeError}
                                        maxLength={6}
                                        onChangeText={value => {
                                            setNomineePincode(value);
                                        }}
                                    />
                                </View>
                            }
                        </>
                }

                {
                    (props.is_kyc == false) &&
                    <View style={[Styles.marginLeftMinus16, Styles.marginRightMinus16]}>
                        <NomineeRadioGroup
                            label={'Nominee visibility on account statement*'}
                            data={Store.getState().Reducer.USER_KYC_DATA?.nominations_info_visibility ?? []}
                            selectedItem={accountCreationStatus}
                            wrapperStyle={[Styles.marginTop4]}
                            numColumns={false}
                            itemStyle={[Styles.marginTop8, Styles.marginBottom8]}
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