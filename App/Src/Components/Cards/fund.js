/* 
    File: fund.js
    Description: fund card 
    Author URI : https://evoqins.com
    Integration: @react-navigation/native
    Version: V1.1
*/

import React, { useState, useEffect, Fragment, memo } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { Chip } from '../Chip';
import { _formatToRupees } from '../../../Helper';

export default memo(FundCard);
function FundCard(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);

    // set initial data
    useEffect(() => {
        setData(props.data);
        setType(props.type);
    }, [props.data]);

    //navigating to fund detail
    const _handleNavigation = (id) => {
        navigation.navigate('fundDetail', { fundId: id });
    }

    // INLINE COMPONENT for the card details
    const Details = (props) => {
        return (
            <View>
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                    {props.label}
                </Text>
                <View style={[Styles.row]}>
                    {
                        (props.symbol != null) &&
                        <Text style={[Styles.fontSize12, Styles.paddingTop2, Styles.lineHeight20, Styles.interMedium, Styles.colorBlack]} >
                            {props.symbol}
                        </Text>
                    }
                    {
                        props.label == 'CAGR' && (
                            <View style={[Styles.rowCenter]}>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, [(props.cagr <= 0) ? [Styles.colorRed] : [Styles.colorGreen]]]}>
                                    {props.cagr ? props.cagr : '-'}
                                </Text>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                                    {' '}{props.year ? props.year : '-'}
                                </Text>
                            </View>
                        )
                    }
                    {
                        props.label == 'AUM' && (
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, Styles.colorBlack]}>
                                {props.amount ? props.amount : '-'}
                            </Text>
                        )
                    }
                </View>
            </View>
        )
    }

    return (
        <Fragment>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleNavigation(data.mf_id)}>
                <View style={[Styles.marginBottom8, Styles.backgroundColorSkyBlue, Styles.borderRadius16, (props.lastItem == true && type == 1) && Styles.marginBottom150, (props.lastItem == false && type == 2) && Styles.marginRight8]}>
                    {/* company information */}
                    <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter1, Styles.paddingTop16, Styles.paddingLeft16]}>

                        {/* image */}
                        <View style={[Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center, (type == 3) ? [Styles.heightWidth48] : [Styles.heightWidth38]]}>
                            {
                                (data?.logo || data?.image) && (
                                    <Image source={{ uri: (data.logo) ? data.logo : `${data.image}` }}
                                        style={(type == 3) ? [Styles.heightWidth32] : [Styles.heightWidth24]}
                                        resizeMode='contain' />
                                )
                            }
                        </View>

                        {/* title */}
                        <View style={[Styles.row, Styles.paddingLeft8, Styles.paddingRight16, (type == 2) ? [Styles.width210] : [Styles.flexOne]]}>

                            <Text style={[Styles.poppinsSemiBold, Styles.flexOne, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.alignItemsCenter1]}
                                numberOfLines={2}>
                                {data.scheme_name}
                            </Text>

                            {
                                (type == 1) &&
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.justifyCenter]}
                                    onPress={() => _handleNavigation(data.mf_id)}>
                                    <Icon name={'child-arrow'}
                                        size={CONSTANTS.Width24}
                                        style={[Styles.colorBlack, Styles.transForm270]} />
                                </TouchableOpacity >

                            }
                        </View>

                    </View>

                    {/* equity and small cap button */}
                    <View style={[Styles.row, Styles.marginVertical8, (type == 3) ? [Styles.paddingLeft70] : [Styles.paddingLeft62]]}>
                        {
                            (data.asset_category != null) &&
                            <View style={[Styles.marginRight8]}>
                                <Chip name={data.asset_category}
                                    disabled={true} />
                            </View>
                        }
                        {
                            <View>
                                {(type != 2) &&
                                    (data.option_name != null) &&
                                    <Chip name={data.option_name}
                                        disabled={true} />
                                }
                            </View>
                        }


                    </View>


                    {
                        (type == 3) ?
                            null
                            :
                            <Fragment>
                                {/* border */}
                                < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey]} />

                                <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8, Styles.paddingHorizontal16, Styles.paddingBottom16, Styles.alignItemsCenter]}>
                                    <Details label={'AUM'}
                                        symbol={'₹'}
                                        amount={data.fund_size} />
                                    {/* value={_formatToRupees(String(data.fund_size))} /> */}

                                    <Details label={'CAGR'}     // Compound Annual Growth Rate (CAGR)
                                        data={data.risk}
                                        cagr={data.returns?.returns_percentage_text}
                                        year={`(${data.returns?.tenure_text})`} />

                                    <View style={[Styles.heightWidth48]}>
                                        {
                                            data?.risk_icon && (
                                                <Image source={{ uri: (data.risk_icon) }}
                                                    style={[Styles.fullHeight, Styles.fullWidth]}
                                                    resizeMode={'contain'} />
                                            )
                                        }
                                    </View>
                                </View>
                            </Fragment>
                    }
                </View>
            </TouchableOpacity >
        </Fragment >
    )
}

// default prop handle
FundCard.defaultProps = {
    lastItem: false
}