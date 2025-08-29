/*
    File: family.js
    Description: family card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { Fragment, useEffect, useState } from "react";
import { View, Text, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { TouchableOpacity } from "react-native-gesture-handler";
import { _formatToRupees } from "../../../Helper";

export default function FamilyCard(props) {

    //use navigation variables 
    const navigation = useNavigation();

    //useState variable
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    //handle the family detail
    const _handleFamDetail = (id) => {
        navigation.navigate('family-portfolio', {
            familyMemberId: id,
        });
    }

    //IN-LINE COMPONENT FOR THE DESIGN OF DATA 
    const DetailData = (props) => {
        return (
            <View>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular]}>
                    {props.title}
                </Text>
                <View style={[Styles.row]}>
                    <Text style={[Styles.fontSize14, Styles.lineHeight21, Styles.interMedium, (props.title == 'Returns' && data?.returns_amount >= '0') ? [Styles.colorDarkGreen] : Styles.colorBlack, Styles.marginTopMinus2]}>
                        {props.symbol}{''}
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, (props.title == 'Returns' && data?.returns_amount >= '0') ? [Styles.colorDarkGreen] : Styles.colorBlack, Styles.poppinsSemiBold]}>
                        {props.value}
                    </Text>
                    <Text style={[Styles.fontSize14, Styles.lineHeight22, (data?.returns_percentage_text >= '0%') ? [Styles.colorDarkGreen] : [Styles.colorBlack], Styles.poppinsSemiBold]}>
                        {props.subValue}
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <Fragment>
            <View style={[(props.type == 1) && [Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingTop24, Styles.paddingBottom16, Styles.marginBottom16, Styles.marginHorizontal16]]}>
                {
                    (props.type == 1) &&
                    <View>
                        <Text style={[Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.poppinsSemiBold]}>
                            {data.name}
                        </Text>

                        <View style={[Styles.row, Styles.paddingTop8, Styles.marginBottom10]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular]}>
                                Joined on:{' '}
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack, Styles.poppinsSemiBold]}>
                                {data.joined}
                            </Text>
                        </View>
                    </View>
                }


                {/* card component data */}
                <View style={[Styles.backgroundColorChineseWhite, Styles.borderRadius16, (props.type == 1) ? Styles.padding8 : Styles.padding16]}>
                    <View style={[Styles.row, Styles.paddingBottom16]}>
                        <View style={[Styles.flexOne]}>
                            <DetailData title={'Current'}
                                symbol={`₹`}
                                value={_formatToRupees(data?.current_amount)} />
                        </View>
                        <View style={[Styles.flexOne]}>
                            <DetailData title={'Invested'}
                                symbol={`₹`}
                                value={_formatToRupees(data?.invested_amount)} />
                        </View>
                    </View>

                    <View style={[Styles.row]}>
                        <View style={[Styles.flexOne]}>
                            <DetailData title={'Returns'}
                                symbol={`₹`}
                                value={_formatToRupees(data?.returns_amount)}
                                subValue={`(${data?.returns_percentage_text})`} />
                        </View>

                        {
                            data?.xirr_text && (
                                <View style={[Styles.flexOne]}>
                                    <DetailData title={'XIRR'}
                                        value={data?.xirr_text} />
                                </View>
                            )
                        }
                    </View>
                </View>

                {
                    (props.type == 1) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.paddingTop16, Styles.row, Styles.alignSelfCenter]}
                        onPress={() => _handleFamDetail(data.family_detail_id)}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.poppinsMedium]}>
                            See details
                        </Text>
                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, Styles.transForm270, Styles.marginTopMinus2]} />
                    </TouchableOpacity>
                }

            </View>
        </Fragment>
    )
}