
/* 
    File: fund.js
    Description: fund card 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/


import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from "@react-navigation/native";

// manual import
import { CONSTANTS, Styles } from '../../../Theme';

export default function FundCard(props) {

    // navigation declaration
    const navigation = useNavigation();

    //useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, []);

    //navigating to fund detail
    const _handleNavigation = () => {
        navigation.navigate('fundDetail');
    }

    const Details = (props) => {
        return (
            <View>
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                    {props.label}
                </Text>
                <View style={[Styles.row]}>
                    <Text style={[Styles.fontSize12, Styles.paddingTop2, Styles.lineHeight20, Styles.InterMedium, Styles.colorBlack]} >
                        {props.symbol}
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop4, props.value == `36.19%` ? [Styles.colorGreen] : [Styles.colorBlack]]}>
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
        <View style={[(props.type == 2) ? [Styles.width281] : [Styles.width328], Styles.marginBottom8, Styles.backgroundColorSkyBlue, Styles.borderRadius16, Styles.marginRight8]}>

            {/* company information */}
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                {/* image */}
                <Image source={require('../../../Assets/images/birla.png')}
                    style={[props.type == 3 ? [Styles.heightWidth48] : [Styles.heightWidth38]]}
                    resizeMode='contain'
                />

                {/* title */}
                <View style={[(props.type == 3) ? [Styles.width106] : [Styles.width210], Styles.paddingLeft8]}>
                    {/* <View style={[(props.type == 1) ? [Styles.width210] : [Styles.width203] , (props.type == 3) ? [Styles.width270] :[Styles.width203]  , Styles.paddingLeft8]}> */}
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.alignItemsCenter, Styles.width203]}>
                        {data.title}
                    </Text>
                    {/* </View> */}
                </View>

                {
                    props.type == 1 &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.paddingLeft24]}
                        onPress={() => _handleNavigation()}>
                        <Icon name={'smallback-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, Styles.transForm270]} />
                    </TouchableOpacity>
                }

            </View>

            {/* equity and small cap button */}
            <View style={[Styles.row, Styles.marginTop8, Styles.marginBottom8, props.type == 3 ? [Styles.paddingLeft70] : [Styles.paddingLeft62]]}>
                <TouchableOpacity style={[Styles.borderWidth1, Styles.borderColorBlue, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingVertical4]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorBlue]}>
                        Equity
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.borderWidth1, Styles.borderColorBlue, Styles.borderRadius16, Styles.paddingHorizontal16, Styles.paddingVertical4, Styles.marginLeft8]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorBlue]}>
                        Small cap
                    </Text>
                </TouchableOpacity>

            </View>


            {
                (props.type == 3) ?
                    null
                    :
                    <View>
                        {/* border */}
                        < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey]} />

                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                            <Details
                                label={'AUM'}
                                symbol={'₹'}
                                value={'4,755.89 Cr'}
                            />
                            <Details
                                label={'CHGR'}
                                value={'36.19%'}
                                year={' (3Y)'}
                            />
                            <Image
                                source={require('../../../Assets/images/high-risk.png')}
                                style={[Styles.height36, Styles.width55]}
                                resizeMode='cover' />
                        </View>
                    </View>
            }

        </View>
    )
}
