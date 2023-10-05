
/*
    File: nominee-details.js
    Description:  nominee details screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef, useEffect } from 'react';
import { View, SafeAreaView, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../../Navigator/Tab';
import { CustomTextInput, DatePicker, RadioGroup, SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';
import NomineeCard from '../../Components/Cards/nomineeCard';
import { KYCStepProgressCard } from '../../Components/Cards';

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

const EMPTY_NOMINEE = [
    {
        allocation: null,
        dob: null,
        guardian_name: null,
        guardian_relationship_id: null,
        name: null,
        nominee_id: null,
        relation_id: null,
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
    const [nomineeData, setNomineeData] = useState(EMPTY_NOMINEE);
    const [nomineeErrors, setNomineeErrors] = useState([]);


    function _handleSelectItem(data) {
        setAddNominee(data);
    }

    // handle nominee list on save data
    const _onHandleDataCallback = (data, index) => {
        let temp_data = nomineeRef.current;
        temp_data[index] = data;
        nomineeRef.current = [...temp_data];
    };

    // const handle pan
    const _handlePrimaryButton = () => {

        let local_nominees = [...nomineeRef.current];
        setNomineeErrors([]);
        let nominee_validation = [];
        let nominee_errors = {};
        for (let i = 0; i < local_nominees.length; i++) {
            nominee_errors = {};
            if (local_nominees[i]['name'].length == 0) {
                nominee_errors = { 'name': 'Name is required' };
            } else if (local_nominees[i]['relation'].length == 0) {
                nominee_errors = { 'relation': 'Relation is required' };
            } else if (local_nominees[i]['allocation'].length == 0) {
                nominee_errors = { 'allocation': 'Allocation is required' };
            } else if (local_nominees[i]['dateOfBirth'] == null) {
                nominee_errors = { 'dateOfBirth': 'Date of birth is required' }
            }

            nominee_validation.push(nominee_errors);
            setNomineeErrors(nominee_validation);
            if (Object.keys(nominee_errors).length > 0) {
                break;
            }
        }
    }

    // handling nominee adding
    const _addNominee = () => {
        let prev_data = [...nomineeData];
        prev_data.push(EMPTY_NOMINEE);
        setNomineeData(prev_data);
    }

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
                        <KYCStepProgressCard totalStep={5}
                            currentStep={4} />
                    </View>

                    <View style={[Styles.marginTop16]}>
                        <SectionTitle title={'Nominee details'} />
                    </View>

                    <View style={[Styles.row, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width20}
                            color={COLORS.GOLDEN_ORANGE}
                            style={[Styles.marginRight8]} />
                        <Text style={[Styles.fontSize12, Styles.lineHeight15, Styles.poppinsRegular, Styles.colorGoldenOrange, Styles.marginRight16]}>
                            Adding a nominee ensures your chosen person will receive your assets, simplifying the transfer process when needed
                        </Text>
                    </View>

                    <RadioGroup
                        data={ADD_NOMINEE}
                        label={"Do you want to add a nominee to your investment account?"}
                        selectedItem={addNominee}
                        onSelectItem={_handleSelectItem} />

                    {
                        addNominee == 1 &&
                        nomineeData.map((item, index) => {
                            return (
                                <View key={index}>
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
                        nomineeData.length < 3 &&
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            disabled={nomineeData.length == 3}
                            onPress={() => _addNominee()}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlue, Styles.textAlignCenter]}>
                                +Add nominee
                            </Text>
                        </TouchableOpacity>
                    }

                </ScrollView>

                <View style={[Styles.marginBottom24, Styles.paddingHorizontal16]}>
                    <PrimaryButton label={"Submit"}
                        loading={apiLoading}
                        isDisabled={false}
                        onPress={_handlePrimaryButton} />
                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}