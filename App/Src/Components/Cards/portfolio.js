
/* 
    File: portfolio.js
    Description: portfolio card file
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

//manual imports
import { Styles, CONSTANTS } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";

export default function PortfolioCard(props) {

    //useState variables
    const [data, setData] = useState(props.data);
    const [apiLoading, setApiLoading] = useState(false);

    useEffect(() => {
        setData(props.data)
    }, []);

    return (
        <View style={[Styles.width328, Styles.borderRadius16, Styles.backgroundColorSmokeWhite]}>
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                {/* image */}
                <Image source={props.data.image}
                    style={[Styles.Width32, Styles.height34]}
                    resizeMode='contain' />

                {/* title */}
                <View style={[Styles.width210, Styles.paddingLeft20]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width203]}>
                        {data.title}
                    </Text>
                </View>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.paddingLeft31]}>
                    <Icon name={'back-arrow'}
                        style={[Styles.transForm180, Styles.colorBlack]} />
                </TouchableOpacity>
            </View>

            {
                (props.data.type == 'FUND') ?
                    <View style={[Styles.position, Styles.paddingHorizontal16, Styles.paddingTop66]}>
                        <View style={[Styles.borderRadius12, Styles.paddingHorizontal12, Styles.backgroundColorMixedBlue]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorWhite]}>
                                Fund
                            </Text>
                        </View>
                    </View>
                    :
                    <View style={[Styles.position, Styles.paddingHorizontal16, Styles.paddingTop66]}>
                        <View style={[Styles.borderRadius12, Styles.paddingHorizontal12, Styles.backgroundColorMixedBlue]}>
                            <Text style={[Styles.fontSize12, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorWhite]}>
                                Goal
                            </Text>
                        </View>
                    </View>
            }

            {/* current and invested  */}
            <View style={[Styles.row, Styles.paddingTop46, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                <View style={[Styles.column, Styles.Width140]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Current
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        {data.current}
                    </Text>
                </View>
                <View style={[Styles.column, Styles.width106]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Invested</Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        {data.invested}
                    </Text>
                </View>
            </View>

            {/* return and xirr */}
            <View style={[Styles.row, Styles.paddingTop16, Styles.spaceBetween, Styles.paddingHorizontal16]}>
                <View style={[Styles.column, Styles.Width140]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        Returns
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsSemiBold, Styles.colorGreen]}>
                        {data.returns}
                    </Text>
                </View>
                <View style={[Styles.column, Styles.width106]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsRegular, Styles.colorLiteLightGrey]}>
                        XIRR
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.poppinsSemiBold, Styles.colorBlack]}>
                        {data.xirr}
                    </Text>
                </View>
            </View>

            {/* redeem and invest buttons */}
            <View style={[Styles.rowCenter, Styles.paddingTop24, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                <View style={[Styles.flexOne, Styles.paddingRight8]}>
                    <SecondaryButton
                        label={'Redeem'}
                        loading={apiLoading}
                        isDisabled={false} />
                </View>

                <View style={[Styles.flexOne]}>
                    <PrimaryButton
                        label={"Invest more"}
                        loading={apiLoading}
                        isDisabled={false} />
                </View>
            </View>
        </View>
    )
};

