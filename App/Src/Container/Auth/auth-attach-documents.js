/*
    File: auth-attach-documents.js
    Description: auth flow documetns screen
    Author URL: https://evoqins.com
    Integration: react-native-toast-message
    Version:V1.1
*/

import React, { useState, useRef, Fragment, useEffect, memo } from 'react';
import { View, KeyboardAvoidingView, ScrollView, TouchableOpacity, Text, Platform, Image } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';

//manual imports
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { Statusbar } from '../../Components/Banner';
import { CustomHeader } from "../../Components/Header";
import { PrimaryButton } from '../../Components/Button';
import { KYCStepProgressCard } from '../../Components/Cards';
import { FileSelector } from '../../Components/FormElement';

export default function AuthAttachDocuments(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [pan, setPan] = useState('');
    const [panError, setPanError] = useState('');
    const [userImage, setUserImage] = useState('');
    const [userImageError, setUserImageError] = useState('');
    const [passportImage, setPassportImage] = useState('');
    const [passportImageError, setPassportImageError] = useState('');
    const [bankChequeImage, setBankChequeImage] = useState('');
    const [bankChequeImageError, setBankChequeImageError] = useState('');

    useEffect(() => {
        setPanError('');
    }, [pan]);

    useEffect(() => {
        setUserImageError('');
    }, [userImage]);

    useEffect(() => {
        setPassportImageError('');
    }, [passportImage]);

    useEffect(() => {
        setBankChequeImageError('');
    }, [bankChequeImage]);

    // handle toast error
    function _handleToastError(error) {
        Toast.show({ type: 'failure', text1: error });
    }

    // handle file select
    function _handleFileSelect(data, type) {
        if (type == 1) {
            setPan(data);
        } else if (type == 2) {
            setUserImage(data);
        } else if (type == 3) {
            setPassportImage(data);
        } else if (type == 4) {
            setBankChequeImage(data);
        }
    }

    // API - saving documents
    const _handlePrimaryButton = async () => {
        navigation.navigate('authNomineeDetails');
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: COLORS.LAVENDER_MIST }]}
            edges={CONSTANTS.edges}>

            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                {/* custom header */}
                <CustomHeader type={1}
                    isV2={true}
                    label={"Attach Documents"} />

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={[Styles.flexGrowOne]}
                    showsVerticalScrollIndicator={false}>

                    {/* step bar */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom16]}>
                        <KYCStepProgressCard totalStep={4}
                            currentStep={2} />
                    </View>

                    <View>

                        {/* upload pan card  */}
                        <FileSelector label={"Upload PAN Card Image*(max. 5mb)*"}
                            type={1}
                            fileName={pan}
                            error={panError}
                            docType={'image'}
                            onRemoveDoc={() => setPan('')}
                            onToastError={_handleToastError}
                            onSelect={_handleFileSelect} />

                        {/* upload user image  */}
                        <FileSelector label={"Upload your Image*(max. 5mb)*"}
                            type={1}
                            fileName={userImage}
                            error={userImageError}
                            docType={'image'}
                            onRemoveDoc={() => setUserImage('')}
                            onToastError={_handleToastError}
                            onSelect={_handleFileSelect} />

                        {/* upload passport  */}
                        <FileSelector label={"Upload Passport*(max. 5mb)*"}
                            type={1}
                            fileName={passportImage}
                            error={passportImageError}
                            docType={'image'}
                            onRemoveDoc={() => setPassportImage('')}
                            onToastError={_handleToastError}
                            onSelect={_handleFileSelect} />

                        {/* upload user image  */}
                        <FileSelector label={"Upload Bank cheque*(max. 5mb)*"}
                            type={1}
                            fileName={bankChequeImage}
                            error={bankChequeImageError}
                            docType={'image'}
                            onRemoveDoc={() => setBankChequeImage('')}
                            onToastError={_handleToastError}
                            onSelect={_handleFileSelect} />
                    </View>
                </ScrollView>

                <View style={[Styles.padding16]}>
                    <PrimaryButton label={'Save & Continue'}
                        loading={false}
                        btnStyle={[Styles.borderRadius10]}
                        onPress={() => _handlePrimaryButton()} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}