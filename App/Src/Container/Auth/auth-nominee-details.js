/*
    File: auth-nominee-details.js
    Description: auth flow nominee details screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { RadioGroup, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import { AuthNomineeCard, KYCStepProgressCard } from '../../Components/Cards';
import { _logAppsFlyerEvent, AF_EVENTS } from '../../../Helper';

const YES_NO = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    }
];

// add empty nominee data
const EMPTY_NOMINEE = [
    {
        nominee_id: null,
        name: null,
        relation_id: null,
        dob: null,
        dob_str: null,
        minor: null,
        allocation: null,
        guardian_name: null,
        guardian_relationship: null,
        guardian_relationship_id: null,
        // guardian_pan: null,
        nominee_id_number: null,
        guardian_id_proof_number: null,
        nominee_id_proof: null,
        guardian_id_proof_type: null,
        is_valid: null,
        guardian_address: {
            address_line1: null,
            state_id: null,
            state_name: null,
            city_id: null,
            city: null,
            pincode: null,
            country_id: null,
            country: null
        },

        guardian_contact_detail: {
            email: null,
            country_code: null,
            phone_number: null
        },
        identity_proof_type: null,
        identity_proof_number: null,
        nominee_address: {
            address_line1: null,
            state_id: null,
            state_name: null,
            city_id: null,
            city: null,
            pincode: null,
            country_id: null,
            country: null,
        },
        contact_detail: {
            email: null,
            country_code: null,
            phone_number: null,
        },
    }
];

export default function AuthNomineeDetails(props) {

    // navigation variables
    const navigation = useNavigation();

    // reference variables
    const nomineeRef = useRef([]);

    //useSelector variable
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);
    const NOMINEE_DATA = SIGNUP_PROGRESS_DATA.kyc_data?.nominee != undefined ? SIGNUP_PROGRESS_DATA.kyc_data?.nominee : [];
    const KYC_RELATIONSHIP_DATA = useSelector((state) => state.Reducer.USER_KYC_DATA.kyc_relationship ? state.Reducer.USER_KYC_DATA.kyc_relationship : []);
    const NOMINEE_MINOR_RELATIONSHIP_DATA = useSelector((state) => state.Reducer.USER_KYC_DATA.nominee_minor_relation ? state.Reducer.USER_KYC_DATA.nominee_minor_relation : []);

    // useState variables
    const [optInNominee, setOptInNominee] = useState(2);
    const [nomineeData, setNomineeData] = useState([]);
    const [nomineeErrors, setNomineeErrors] = useState([]);
    const [saveData, setSaveData] = useState(false);
    const [countryData, setCountryData] = useState([]);
    const [stateData, setStateData] = useState([]);
    const [isNRI, setIsNRI] = useState(true);

    useEffect(() => {
        if (optInNominee === 1) {
            if (NOMINEE_DATA != null && NOMINEE_DATA.length > 0) {
                setNomineeData([...NOMINEE_DATA]);
                nomineeRef.current = [...NOMINEE_DATA];
            } else {
                setNomineeData([...EMPTY_NOMINEE]);
                // nomineeRef.current = [...EMPTY_NOMINEE]
            }
        };
    }, [optInNominee])

    useEffect(() => {
        _logAppsFlyerEvent(AF_EVENTS.NOMINEE_DETAILS_VIEWED);
        _getCountry();
        _getState();
    }, []);

    //deleting the nominee
    const _deleteNominee = (index_id) => {
        let prev_data = [...nomineeData];
        let delete_index = prev_data.findIndex((item, index) => index == index_id);
        if (delete_index != -1) {
            prev_data.splice(delete_index, 1);
            setNomineeData([...prev_data]);
        };
    };

    // handling nominee adding
    const _addNominee = () => {
        let prev_data = [...nomineeData];
        prev_data.push(EMPTY_NOMINEE);
        setNomineeData(prev_data);
    }

    // handle nominee list on save data
    const _onHandleDataCallback = (data, index) => {
        _logAppsFlyerEvent(AF_EVENTS.NOMINEE_SELECTION_CHANGED);
        let temp_data = [...nomineeData];
        temp_data[index] = data;

        setNomineeData([...temp_data]);
    };

    // API - handling submit
    const _handleSubmit = async () => {
        _logAppsFlyerEvent(AF_EVENTS.NOMINEE_SUBMITTED);
        // this screen has no API call - proceeding to the next step completes the nominee step
        _logAppsFlyerEvent(AF_EVENTS.NOMINEE_COMPLETED);
        if (isNRI) {
            navigation.navigate('authESignDocuments');
        } else {
            navigation.navigate('startInvestment', {
                from: 'NOMINEE',
                mandate_status: false
            });
        }
    }

    // API - get country data
    async function _getCountry() {
        let is_get = true;
        let api = 'general/countries';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setCountryData(response.data.countries_for_address);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }
    }

    // API - get state data
    async function _getState() {
        let is_get = true;
        let api = 'general/states';
        let params = null;
        try {
            let response = await Service(is_get, api, params);
            if (response.status_code == 200) {
                setStateData(response.data);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (error) {
            // console.log('api error')
        }

    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* custom header */}
                <CustomHeader type={1}
                    isV2={true}
                    label={"Nominee Details"} />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop4, Styles.marginBottom16]}>
                        <KYCStepProgressCard totalStep={isNRI ? 4 : 2}
                            currentStep={isNRI ? 3 : 2} />
                    </View>

                    <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.marginHorizontal16, Styles.padding8, Styles.backgroundColorLightOrange, Styles.borderRadius16, Styles.marginBottom16]}>
                        <Icon name={'info-circle'}
                            size={CONSTANTS.Width12}
                            color={COLORS.GOLDEN_ORANGE}
                            style={[Styles.marginRight4, Styles.marginTop2]} />

                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorGoldenOrange, Styles.flexOne]}>
                            Adding a nominee ensures your chosen person will receive your assets, simplifying the transfer process when needed
                        </Text>
                    </View>

                    <RadioGroup data={YES_NO}
                        type={1}
                        wrapperStyle={[Styles.marginBottom16]}
                        label={'Do you want to add a nominee to your investment account?*'}
                        addMargin={true}
                        selectedItem={optInNominee}
                        onSelectItem={(id, type) => setOptInNominee(id)} />

                    {
                        (optInNominee == 1) && (
                            nomineeData.map((item, index) => {
                                return (
                                    <View key={index}>
                                        {
                                            <View style={[Styles.row, Styles.marginTop24, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.alignItemsCenter]}>
                                                <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                    Nominee {index + 1}
                                                </Text>
                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    onPress={() => _deleteNominee(index)}
                                                    style={[Styles.backgroundColorPeach, Styles.borderRadius24, Styles.padding10]}>
                                                    <Icon name={'delete'}
                                                        size={CONSTANTS.Width18}
                                                        style={[Styles.colorTomatoRed]} />
                                                </TouchableOpacity>
                                            </View>
                                        }

                                        <AuthNomineeCard data={item}
                                            nomineeRelation={KYC_RELATIONSHIP_DATA}
                                            minorNomineeRelation={NOMINEE_MINOR_RELATIONSHIP_DATA}
                                            index={index}
                                            error={nomineeErrors}
                                            dataCallback={_onHandleDataCallback} />
                                    </View>
                                )
                            })
                        )
                    }

                    {
                        (optInNominee == 1 && nomineeData?.length < 3) && (
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.paddingVertical24]}
                                onPress={() => _addNominee()}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter, (nomineeData.length === 0) ? [Styles.marginTop32] : [Styles.marginTop16]]}>
                                    +Add new nominee
                                </Text>
                            </TouchableOpacity>
                        )
                    }
                </ScrollView>

                <View style={[Styles.padding16]}>
                    <PrimaryButton label={"Submit"}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _handleSubmit()} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}