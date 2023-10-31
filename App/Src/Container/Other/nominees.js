
/*
    File: nominees.js
    Description:  nominees screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect } from 'react';
import { Text, View, KeyboardAvoidingView, SafeAreaView, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';

//manual imports
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { RadioGroup } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';

import { ActivityIndicators } from '../../Components/Activity-Indicator';
import { Store } from '../../../Store';
import { _getSignupProgress } from '../../../Helper';

const NOMINEE_OPTION = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    },
];


export default function Nominees(props) {

    const navigation = useNavigation();

    const [nomineeOpition, setNomineeOption] = useState(1);
    const [apiLoading, setApiLoading] = useState(false);
    const [screenLoading, setScreenLoading] = useState(true);
    const [nomineeData, setNomineeData] = useState([]);
    // const [nomineeData, setNomineeData] = useState(Store.getState().Reducer.USER_DATA.nominee);



    useEffect(() => {
        const unSubscribe = navigation.addListener('focus', () => {
            _getNominee();
        });
        return unSubscribe;
    }, [navigation]);

    function _handleSelect(data) {
        setNomineeOption(data);
    }

    const _handleNominee = () => {
        navigation.navigate('');
    }

    const _handleUpdateNominee = () => {

    }

    const _handleEdit = () => {
        console.log('nomineedata?????', nomineeData)
        navigation.navigate('edit-nominee', {
            nomineeData: nomineeData
        });
    }

    // API - Signup progress for Nominee details
    const _getNominee = async () => {
        setScreenLoading(true);
        setApiLoading(true);
        await _getSignupProgress();
        let user_data = Store.getState().Reducer.USER_DATA;
        setNomineeData(user_data.nominee);
        // console.log('user_data.nominee', user_data.nominee)
        setScreenLoading(false);
        setApiLoading(false);
    }


    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Manage nominee"} />

            {
                screenLoading == false ?

                    <ScrollView bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        contentContainerStyle={[Styles.flexGrowOne]}
                        // style={[Styles.flexOne]}
                        showsVerticalScrollIndicator={false}>

                        <View style={[Styles.paddingHorizontal16, Styles.row, Styles.spaceBetween]}>
                            <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.poppinsMedium, Styles.colorBlack]}>
                                Nominee details
                            </Text>
                        </View>

                        <View style={[Styles.row, Styles.marginTop24, Styles.marginHorizontal16, Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.backgroundColorLightOrange, Styles.borderRadius16]}>
                            <Icon name={'info-circle'}
                                size={CONSTANTS.Width20}
                                color={COLORS.GOLDEN_ORANGE}
                                style={[Styles.marginRight8]} />
                            <Text style={[Styles.width258, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorGoldenOrange]}>
                                To comply with regulations, it is mandatory to do 2-factor authentication (2FA) when opting in or out of nominees.
                            </Text>
                        </View>

                        <View style={[Styles.marginTop16]}>
                            <RadioGroup
                                data={NOMINEE_OPTION}
                                type={1}
                                label={"Do you want to add a nominee to your investment account?"}
                                selectedItem={nomineeOpition}
                                onSelectItem={_handleSelect} />
                        </View>

                        {
                            nomineeOpition == 1 &&
                            <View>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.column, Styles.paddingTop16, Styles.alignSelfFlexEnd, Styles.paddingRight24]}
                                    onPress={() => _handleEdit()}>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlue]}>
                                        Edit
                                    </Text>
                                    <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue]} />
                                </TouchableOpacity>

                                <View>
                                    {
                                        nomineeData.map((item, index) => {
                                            return (
                                                <View key={index}>
                                                    <View style={[Styles.marginHorizontal16, Styles.marginTop16, Styles.padding16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
                                                        <View style={[Styles.row]}>
                                                            <View style={[Styles.flexOne]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                    Nominee name
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.name}
                                                                </Text>
                                                            </View>
                                                            <View style={[Styles.flexOne]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                    Relation
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.relation_name}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                        <View style={[Styles.row, Styles.paddingTop16]}>
                                                            <View style={[Styles.flexOne]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                    Allocation
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.allocation}
                                                                </Text>
                                                            </View>
                                                            <View style={[Styles.column, Styles.flexOne]}>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                    Date of birth
                                                                </Text>
                                                                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                    {item.dob}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                        {
                                                            item.guardian_name != null &&
                                                            <View>
                                                                <View style={[Styles.row, Styles.paddingTop16]}>
                                                                    <View style={[Styles.flexOne]}>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                            Guardian name
                                                                        </Text>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                            {item.guardian_name}
                                                                        </Text>
                                                                    </View>
                                                                    <View style={[Styles.column, Styles.flexOne]}>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                            Guardian PAN no.
                                                                        </Text>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                            {item.guardian_pan}
                                                                        </Text>
                                                                    </View>
                                                                </View>
                                                                <View style={[Styles.row, Styles.paddingTop16]}>
                                                                    <View style={[Styles.flexOne]}>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                                            Guardian relation
                                                                        </Text>
                                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                                            {item.relation_name}
                                                                        </Text>
                                                                    </View>
                                                                    {/* <View style={[Styles.column, Styles.flexOne]}>
                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                                                            Date of birth
                                                        </Text>
                                                        <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack]}>
                                                            {item.dob}
                                                        </Text>
                                                    </View> */}
                                                                </View>
                                                            </View>
                                                        }

                                                    </View>
                                                </View>
                                            )
                                        })
                                    }
                                </View>
                            </View>
                        }

                    </ScrollView>
                    :
                    <ActivityIndicators color={COLORS.PRIMARY_COLOR}
                        size={'small'} />
            }

            {
                nomineeOpition == 1 ?
                    <View style={[Styles.paddingHorizontal16, Styles.paddingVertical14]}>
                        <PrimaryButton label={"Add nominee"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleNominee()} />
                    </View>
                    :
                    <View style={[Styles.paddingHorizontal16, Styles.paddingVertical14]}>
                        <PrimaryButton label={"Update nominee"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleUpdateNominee()} />
                    </View>
            }


        </SafeAreaView >
    )

}
