
/*
    File: invested-sip.js
    Description: invested sip card component
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/

import React, { useState, Fragment } from "react";
import { View, Text, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports 
import { Styles } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { CancelSIPModal } from "../Modal";

export default function InvestedSipCard(props) {

    //navigation 
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);
    const [apiLoading, setApiLoading] = useState(false);
    const [cancelSipmodal, setCancelSipmodal] = useState(false);

    // // initial set data
    // useEffect(() => {
    //     setData(props.data);
    // }, []);

    // handle on cancel sip
    const _onCancelSip = () => {
        setCancelSipmodal(true);
    }

    // handle edit sip
    const _editSip = () => {
        navigation.navigate('editSip', { data: data });   // navigate to edit-sip-modal with sip-data
    };

    // handle cancel sip
    const _handleCancelSip = (type, sip_id) => {
        setCancelSipmodal(false);
        if (type == 2) {
            props.onCancelSip(sip_id);
        }
    }

    //  INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View>
                <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, Styles.colorLiteLightGrey, props.titleStyle && props.titleStyle]}>
                    {props.title}
                </Text>
                <Text style={[Styles.fontSize16, Styles.poppinsSemiBold, Styles.lineHeight26, Styles.colorBlack]}>
                    {props.value}
                </Text>

            </View>
        )
    }

    return (
        <Fragment>
            <View style={[Styles.borderRadius16, Styles.marginHorizontal16, Styles.marginBottom8, Styles.backgroundColorSmokeWhite]}>
                <View style={[Styles.row, Styles.paddingTop16, Styles.paddingHorizontal16, (data.name.length < 35) ? Styles.alignItemsCenter : null]}>
                    {/* fund or goal image */}
                    <Image source={{ uri: data.icon }}
                        style={[Styles.heightWidth44, Styles.borderRadius8]}
                        resizeMode="contain" />

                    {/* fund or goal name */}
                    <View style={[Styles.flexOne, Styles.paddingLeft8]}>
                        <Text style={[Styles.fontSize14, Styles.poppinsSemiBold, Styles.lineHeight24, Styles.colorBlack]}>
                            {data.name}
                        </Text>
                    </View>
                </View>

                <View style={[Styles.row, Styles.spaceBetween, Styles.justifyContainCenter, Styles.paddingHorizontal16, Styles.paddingTop16]}>
                    <Details title={'Created on'}   //TODO: created_date to be updated
                        value={data.created} />

                    <View style={[Styles.width1, Styles.backgroundColorLightGrey, Styles.height18, Styles.marginTop16]} />

                    <Details title={'Next SIP date'}
                        titleStyle={[Styles.colorGreen]}
                        value={data.next_sip_date} />
                </View>

                {/* line */}
                <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.paddingTop16]} />

                {/* amount */}
                <View style={[Styles.row, Styles.paddingHorizontal16, Styles.spaceBetween, Styles.paddingTop16]}>
                    <Text style={[Styles.fontSize14, Styles.poppinsRegular, Styles.lineHeight26, Styles.colorLiteLightGrey]}>
                        Amount
                    </Text>
                    <Text style={[Styles.fontSize16, Styles.interSemiBold, Styles.lineHeight26, Styles.colorBlack]}>
                        {data.amount_text}
                    </Text>
                </View>

                {/* buttons for cancel and edit the SIPs */}
                <View style={[Styles.row, Styles.paddingTop24, Styles.paddingBottom24, Styles.paddingLeft82, Styles.paddingRight16]}>
                    <View style={[Styles.flexOne, Styles.paddingRight8]}>
                        <SecondaryButton type={1}
                            label={'Cancel SIP'}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={_onCancelSip} />
                    </View>

                    <View style={[Styles.flexOne]}>
                        <PrimaryButton type={1}
                            label={"Edit SIP"}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={_editSip} />
                    </View>
                </View>
            </View>

            {/* cancel sip modal */}
            {
                (cancelSipmodal == true) &&
                <CancelSIPModal show={cancelSipmodal}
                    data={data}
                    onClose={_handleCancelSip} />
            }

        </Fragment>
    )

}