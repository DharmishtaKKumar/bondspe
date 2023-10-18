
/* 
    File: fund.js
    Description: fund card 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React, { useState, useEffect, Fragment, memo } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { Chip } from '../Chip';

export default memo(FundCard);
function FundCard(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);

    useEffect(() => {
        // console.log('last item ::=>', props.lastItem);
        setData(props.data);
        setType(props.type);
        // console.log('data', data)
        // console.log('fund card ::=>', data)
    }, [props.data]);

    //navigating to fund detail
    const _handleNavigation = (id) => {
        navigation.navigate('fundDetail', { fundId: id });
    }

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
                            {props.symbol} {''}
                        </Text>
                    }
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, (props.label == `CHGR`) ? [Styles.colorGreen] : [Styles.colorBlack]]}>
                        {props.value}
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                            {props.year}
                        </Text>
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <Fragment>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleNavigation(data.mf_id)}>
                <View style={[Styles.marginBottom8, Styles.backgroundColorSkyBlue, Styles.borderRadius16, (props.lastItem == false && type == 2) && Styles.marginRight8]}>
                    {/* company information */}
                    <View style={[Styles.row, Styles.flexOne, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                        {/* image */}

                        <Image source={{ uri: (data.logo) ? data.logo : `${data.image}` }}
                            style={[Styles.borderRadius8,(type == 3) ? [Styles.heightWidth48, Styles.alignSelfFlexStart] : [Styles.heightWidth38, Styles.alignSelfFlexStart]]}
                            resizeMode='contain' />

                        {/* title */}
                        <View style={[Styles.row, Styles.paddingLeft8, Styles.paddingRight16, (type == 2) ? [Styles.width210] : [Styles.flexOne]]}>

                            <Text style={[Styles.poppinsSemiBold, Styles.flexOne, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.alignItemsCenter]}
                                numberOfLines={2}>
                                {props.type === 2 ? data.scheme_name : data.amc_name}
                            </Text>

                            {
                                (type == 1) &&
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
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

                        <Chip
                            name={'Equity'}
                            disabled={true} />
                        <View style={[Styles.marginLeft8]}>
                            <Chip
                                name={'Small cap'}
                                disabled={true} />
                        </View>
                    </View>


                    {
                        (type == 3) ?
                            null
                            :
                            <Fragment>
                                {/* border */}
                                < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey]} />

                                <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                    <Details label={'AUM'}
                                        symbol={'₹'}
                                        value={data.fund_size} />

                                    <Details label={'CHGR'}
                                        value={data.returns?.returns_percentage_text}
                                        year={`(${data.returns?.tenure_text})`} />

                                    <Image source={require('../../../Assets/images/high-risk.png')}
                                        style={[Styles.height36, Styles.width55]}
                                        resizeMode='cover' />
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