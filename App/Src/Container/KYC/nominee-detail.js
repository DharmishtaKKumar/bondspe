
/*
    File: nominee-details.js
    Description:  nominee details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Alert } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { RadioGroup, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import NomineeCard from '../../Components/Cards/nomineeCard';
import { KYCStepProgressCard } from '../../Components/Cards';
import { KYCStatusModal } from '../../Components/Modal';
import { _getAge, _formatDate } from '../../../Helper';

// add nominee data
const ADD_NOMINEE = [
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
        allocation: null,
        guardian_name: null,
        guardian_relationship_id: null,
        guardian_pan: null,
        is_valid: null
    }
];

export default function NomineeDetail(props) {

    // navigation declaration
    const navigation = useNavigation();

    // useRef variables
    const nomineeRef = useRef([]);

    //useState variables
    const [is_kyc_complaint, set_kyc_complaint] = useState(props.route.params.status);
    const [apiLoading, setApiLoading] = useState(false);
    const [addNominee, setAddNominee] = useState(1);
    const [nomineeData, setNomineeData] = useState(addNominee === 1 ? [...EMPTY_NOMINEE] : []);
    const [nomineeErrors, setNomineeErrors] = useState([]);
    const [showKYCStatus, setShowKYCStatus] = useState(false);

    // useEffect(() => {
    //     console.log("nomineeData ======>>", nomineeData);
    // },[nomineeData]);

    // handle select nominee
    function _handleSelectItem(data) {
        setAddNominee(data);
    }

    // handle nominee list on save data
    const _onHandleDataCallback = (data, index) => {
        // let temp_data = nomineeRef.current;
        let temp_data = [...nomineeData];
        
        temp_data[index] = data;
        // console.log("nominee | PARENT | _onHandleDataCallback ====>>", {index}, {data});
        nomineeRef.current = [...temp_data];
        setNomineeData([...temp_data]);
    };

    // const handle pan
    const _handlePrimaryButton = () => {
        let local_nominees = [...nomineeRef.current];

        setNomineeErrors([]);
        let nominee_validation = [];
        let nominee_errors = {};
        for (let i = 0; i < local_nominees.length; i++) {
            // console.log('local_nominees :;=>', local_nominees, {nomineeData});
            nominee_errors = {};
            if (addNominee == 2) {
                _handleNavigation();

            } else {
                if (local_nominees[i]['name'] && local_nominees[i]['name'].length == 0) {
                    nominee_errors = { 'name': 'Name is required' };

                } else if (local_nominees[i]['relation_id'] && local_nominees[i]['relation_id'].length == 0) {
                    nominee_errors = { 'relation': 'Relation is required' };

                } else if (local_nominees[i]['allocation'] && local_nominees[i]['allocation'].length == 0) {
                    nominee_errors = { 'allocation': 'Allocation is required' };

                } else if (local_nominees[i]['dob'] && local_nominees[i]['dob'].length == 0) {
                    nominee_errors = { 'date Of Birth': 'Date of birth is required' }

                } else {
                    // let new_date= _formatDate(local_nominees[i]['dob']);
                    // new_date= new Date(`${local_nominees[i]['dob']}`);
                    // new_date= _formatDate(new_date);
                    // console.log("NEW !!!! ", local_nominees[i]['dob'], new_date,  _getAge(new_date));
                    _handleNavigation();
                }
            }
            nominee_validation.push(nominee_errors);
            setNomineeErrors(nominee_validation);
        }
        // console.log('submit', nomineeData)
    }

    // handel navigation 
    function _handleNavigation() {
        if (is_kyc_complaint) {
            setShowKYCStatus(true);
        } else {
            _updateNominee();
            // navigation.navigate('ipvScreen');
        }
    }

    // handling nominee adding
    const _addNominee = () => {
        let prev_data = [...nomineeData];
        prev_data.push(EMPTY_NOMINEE);
        setNomineeData(prev_data);
        console.log('this is nominee data  ::=>', prev_data);
    }

    // handel nominee modal
    function _handleKycModal() {
        setShowKYCStatus(false);
    }

    //deleting the nominee
    const _deleteNominee = (id, index) => {
        // console.log('delete', id, nomineeData)
        let prev_data = [...nomineeData];
        let delete_index = prev_data.findIndex((item, index) => index == id);
        if (delete_index != -1) {
            prev_data.splice(delete_index, 1);
            console.log("removed-data ||", prev_data);
            setNomineeData([...prev_data]);
            nomineeRef.current = [...prev_data];
        }
        // console.log('prev_data', prev_data)
    };

    // API - update Nominee details
	async function _updateNominee() {
        setApiLoading(true);
        let nominee_list= addNominee === 1 ? nomineeData : [];

        let get= false;
        let api= 'kyc/add-nominee';
        let params = {
            nominee: nominee_list,
            is_nominee_available: (addNominee === 1),
        };

        try {
            let response = await Service(get, api, params); 
            console.log(" submit NOMINEE !!! ", JSON.stringify(params), JSON.stringify(response));
            
            if (response.status_code == 200) {
                navigation.navigate('ipvScreen', {otp: response.data.otp});
            } else {
                // 401
                Alert.alert('Failed', response.message)
				if (response.status_code == 401) {
					_refreshToken(navigation);
				}
			}
            setApiLoading(false);
        } catch (err) {
            console.log('err', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account setup"} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                        <KYCStepProgressCard totalStep={(is_kyc_complaint == true) ? 4 : 5}
                            currentStep={4} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Nominee details'} />
                    </View>

                    <View style={[Styles.row, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                        <Icon name={'info-circle'}
                            size={CONSTANTS.Width20}
                            color={COLORS.GOLDEN_ORANGE}
                            style={[Styles.marginRight8]} />
                        <Text style={[Styles.width258, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange]}>
                            Adding a nominee ensures your chosen person will receive your assets, simplifying the transfer process when needed
                        </Text>
                    </View>

                    <RadioGroup
                        data={ADD_NOMINEE}
                        label={"Do you want to add a nominee to your investment account?"}
                        selectedItem={addNominee}
                        onSelectItem={_handleSelectItem} />

                    {
                        (addNominee == 1) &&
                        nomineeData.map((item, index) => {
                            return (
                                <View key={index}>
                                    {
                                        <View style={[Styles.row, Styles.marginTop24, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.alignItemsCenter]}>
                                            <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                Nominee {index + 1}
                                            </Text>
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => _deleteNominee(index - 1)}
                                                style={[Styles.backgroundColorPeach, Styles.borderRadius24, Styles.padding10]}>
                                                <Icon name={'delete'}
                                                    size={CONSTANTS.Width18}
                                                    style={[Styles.colorTomatoRed]} />
                                            </TouchableOpacity>
                                        </View>
                                    }

                                    <NomineeCard data={item}
                                        index={index}
                                        dataCallback={_onHandleDataCallback}
                                        error={nomineeErrors}
                                    />
                                </View>
                            )
                        })
                    }

                    {
                        (nomineeData.length < 3) ?
                            (addNominee == 1) &&
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                // disabled={nomineeData.length == 3}
                                onPress={() => _addNominee()}>
                                <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter]}>
                                    +Add nominee
                                </Text>
                            </TouchableOpacity>
                            :
                            null
                    }

                    <View style={[Styles.marginBottom24, Styles.paddingHorizontal16, Styles.marginTop70]}>
                        <PrimaryButton label={(is_kyc_complaint) ? 'Submit' : 'Save & continue'}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={_handlePrimaryButton} />
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>

            {/* kyc status modal */}
            <Fragment>
                {
                    (showKYCStatus) &&
                    <KYCStatusModal show={showKYCStatus}
                        status={1} // 1- Success, 2- Failure
                        kycStatus={true} // kyc complaint or not
                        onSelect={_handleKycModal}
                    />
                }
            </Fragment>

        </SafeAreaView>
    )
}