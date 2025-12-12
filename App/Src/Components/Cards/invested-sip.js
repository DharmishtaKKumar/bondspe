/*
    File: invested-sip.js
    Description: invested sip card component
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/

import React, { useState, Fragment } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { useSelector } from "react-redux";
import { UpdateNomineeModal } from "../Modal";
import { _amountInWords } from "../../../Helper";

export default function InvestedSipCard(props) {

    //navigation 
    const navigation = useNavigation();
    const PROFILE = useSelector((state) => state.Reducer.USER_DATA ? state.Reducer.USER_DATA : null);
    const SIGNUP_PROGRESS_DATA = useSelector((state) => state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null);

    //useState variables
    const [data, setData] = useState(props.data);
    const [apiLoading, setApiLoading] = useState(false);
    const [showUpdateNomineeModal, setShowUpdateNomineeModal] = useState(false);

    // handle on cancel sip
    const _onCancelSip = () => {
        navigation.navigate('cancelSip', { canceldata: data });
    }

    // handle edit sip
    const _editSip = () => {
         if (!PROFILE?.nominee_updated) {
            setShowUpdateNomineeModal(true);
            return;
        }
        navigation.navigate('editSip', { data: data });   // navigate to edit-sip-modal with sip-data
    };

    const  _handleUpdateNominee = (status) => {
        if (status) {
            navigation.navigate('edit-nominee', {
                nomineeData: SIGNUP_PROGRESS_DATA?.kyc_data?.nominee ?? []
            });
        }
        setShowUpdateNomineeModal(false);
    }

    const _handleNavigaton = () => {
        console.log('ID :; ', data.sip_id)
        navigation.navigate('sipDetails', {id: data.sip_id});
    }


    //  INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View style={props.isLast && [Styles.alignItemsFlexEnd]}>
                <Text style={[Styles.fontSize14, Styles.interRegular, Styles.lineHeight22, Styles.colorLiteLightGrey, props.titleStyle && props.titleStyle]}>
                    {props.title}
                </Text>
                <Text style={[Styles.fontSize14, Styles.interMedium, Styles.lineHeight22, props.title === 'Status' ? {color: '#006048'} : Styles.colorBlack]}>
                    {props.value}
                </Text>

            </View>
        )
    }

    return (
        <Fragment>
            <TouchableOpacity activeOpacity={0.8}
                onPress={()=> _handleNavigaton()}>
                {
                    (props.cardStyle == 1) ?
                        <View View style={[Styles.borderRadius16, Styles.row, Styles.marginHorizontal16, Styles.marginBottom8, Styles.padding8, Styles.backgroundColorSmokeWhite]}>
                            <View>
                                <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                    <Image source={{ uri: data.icon }}
                                        style={[Styles.heightWidth30]}
                                        resizeMode={'contain'} />
                                </View>
                            </View>

                            <View style= {[Styles.flexOne]}>
                                <View style={[Styles.flexOne, Styles.spaceBetween, Styles.row, Styles.paddingLeft8]}>
                                    <Text style={[Styles.fontSize10, Styles.width210, Styles.poppinsRegular, Styles.lineHeight14, {color: 'rgba(35, 38, 47, 1)'}]}>
                                        {data.name}
                                    </Text>
                                    <View style= {[Styles.marginLeft4]}>
                                        <Text style={[Styles.fontSize10, Styles.interSemiBold, Styles.lineHeight14, {color: 'rgba(35, 38, 47, 1)'}]}>
                                            ₹{_amountInWords(data.amount)}
                                        </Text>
                                    </View>
                                </View>

                                <View style= {[Styles.row, Styles.flexOne, Styles.spaceBetween, Styles.paddingLeft8, Styles.marginTop6]}>
                                    <View style={[Styles.borderRadius10, Styles.paddingHorizontal8, Styles.paddingVertical2, { backgroundColor: 'rgba(233, 233, 235, 1)' }]}>
                                        <Text style={[Styles.fontSize9, Styles.lineHeight12, Styles.interMedium, {color: '#7C7E8C'}]}>
                                            {data?.type ?? ''}
                                        </Text>
                                    </View>


                                    <View style={[Styles.borderWidth2, Styles.borderColorBlue, Styles.borderRadius4, Styles.paddingHorizontal4, Styles.paddingVertical2, { backgroundColor: '#E4E9FF' }]}>
                                        <Text style={[Styles.fontSize9, Styles.lineHeight12, Styles.interMedium, Styles.colorBlack]}>
                                            Next SIP on: {data.next_sip_date}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    :
                        <View style={[Styles.borderRadius16, Styles.marginHorizontal16, Styles.marginBottom8, Styles.backgroundColorSmokeWhite]}>
                            <View style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, (data.name.length < 35) ? Styles.alignItemsCenter : null]}>
                                {/* fund or goal image */}
                                <View style={[Styles.heightWidth44, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                    <Image source={{ uri: data.icon }}
                                        style={[Styles.heightWidth30]}
                                        resizeMode={'contain'} />
                                </View>

                                {/* fund or goal name */}
                                <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                                    <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight24, {color: '#23262F'}]}>
                                        {data.name}
                                    </Text>
                                </View>
                            </View>

                            <View style={[Styles.row, Styles.spaceBetween, Styles.justifyContainCenter, Styles.paddingBottom16, Styles.paddingHorizontal16, Styles.paddingTop16]}>
                                <Details title={'Created on'}   //TODO: created_date to be updated
                                    value={data.created} />

                                <Details title={'Next SIP date'}
                                    isLast
                                    value={data.next_sip_date} />
                            </View>

                            <View style={[Styles.row, Styles.paddingBottom16, Styles.paddingHorizontal16, Styles.spaceBetween]}>
                                <Details
                                    title={'SIP amount'}
                                    value={'₹'+_amountInWords(data.amount)} />

                                <Details
                                    isLast
                                    title={'Status'}
                                    value={'Active'} />
                            </View>
                        </View>
                }
            </TouchableOpacity>
            {
                (showUpdateNomineeModal) &&
                <UpdateNomineeModal show= {showUpdateNomineeModal}
                    handleClose= {_handleUpdateNominee}/>
            }
        </Fragment>
    )

}