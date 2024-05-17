
/*
    File: fetch-aadhaar.js
    Description:  fetch aadhaar details screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Image, Text, Platform } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

// manual imports 
import { Styles, COLORS, CONSTANTS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from '../../Components/Header';
import { KYCStepProgressCard } from '../../Components/Cards';
import { SectionTitle } from '../../Components/FormElement';
import { PrimaryButton } from '../../Components/Button';

export default function FetchAadhaar(props) {

    //use navigation variable
    const navigation = useNavigation();

    //useState variables
    const [isKycComplaint, setKycComplaint] = useState(props.route.params.status);


    //handling digilocker
    const _handleDigi = () => {
        console.log('cal api');
    }

    //handling save button
    const _handleSave = () => {
        navigation.navigate('addressDetail', {
            status: isKycComplaint
        });
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Account setup"} />


            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                showsVerticalScrollIndicator={false}>

                {/* step bar */}
                <View style={[Styles.paddingHorizontal16, Styles.marginTop4]}>
                    <KYCStepProgressCard totalStep={(isKycComplaint == true) ? 4 : 5}
                        currentStep={2} />
                </View>

                <View style={[Styles.marginTop16]}>
                    <SectionTitle title={'Fetch Aadhaar'} />
                </View>

                <View style={[Styles.paddingHorizontal16, Styles.marginTopMinus8]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                        Fetch Aadhaar from Digilocker*
                    </Text>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.marginTop16, Styles.paddingVertical12, Styles.borderRadius24, Styles.borderWidth1, Styles.backgroundColorChinesBlue, Styles.borderColorBlue]}
                        onPress={() => _handleDigi()}>
                        <Image source={require("../../../Assets/images/digi-lock.png")}
                            resizeMode='contain'
                            style={[Styles.width115, Styles.height28, Styles.alignSelfCenter]} />
                    </TouchableOpacity>

                    <View style={[Styles.paddingTop16, Styles.row]}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight18, Styles.poppinsMedium, Styles.colorDarkGreen]}>
                            Aadhaar fetched successfully
                        </Text>
                        <Icon name={'valid-check'}
                            color={COLORS.DARK_GREEN}
                            size={CONSTANTS.Width16}
                            style={[Styles.paddingLeft8]} />
                    </View>
                </View>

            </ScrollView>

            {/* save and continue button */}
            <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.marginTop8]}>
                <PrimaryButton label={'Save & continue'}
                    isDisabled={false}
                    onPress={_handleSave} />
            </View>

        </SafeAreaView>
    )
}