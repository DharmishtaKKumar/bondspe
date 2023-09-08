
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
export default memo(FundCard);
function FundCard(props) {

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

    return (
        <View style={[props.type == 1 ? [Styles.width328] : [Styles.width281], Styles.marginBottom8, Styles.backgroundColorSkyBlue, Styles.borderRadius16, Styles.marginRight8]}>

            {/* company information */}
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                {/* image */}
                <Image source={require('../../../Assets/images/birla.png')}
                    style={[(props.type != 3) ? Styles.heightWidth38 : Styles.heightWidth48]}
                    resizeMode='contain' />

                {/* title */}
                <View style={[props.type == 1 ? [Styles.width210] : [Styles.width203], Styles.paddingLeft8]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.width203]}>
                        {data.title}
                    </Text>
                </View>
                {
                    props.type == 1 &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.paddingLeft24]}
                        onPress={() => _handleNavigation()}>
                        <Icon name={'smallback_arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, Styles.transForm270]} />
                    </TouchableOpacity>
                }

            </View>

            {/* equity and small cap button */}
            <View style={[Styles.row, Styles.marginTop8, Styles.paddingLeft62]}>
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

            {(props.type != 3) &&
                <Fragment>
                    {/* border */}
                    < View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop8]} />


                    <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                AUM
                            </Text>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                                ₹4,755.89 Cr
                            </Text>
                        </View>
                        <View>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                                CHGR
                            </Text>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.colorGreen, Styles.marginTop4]}>
                                36.19%
                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                                    (3Y)
                                </Text>
                            </Text>
                        </View>
                        <View>
                            <Image
                                source={require('../../../Assets/images/high-risk.png')}
                                style={[Styles.height36, Styles.width55]}
                                resizeMode='cover' />
                        </View>
                    </View>
                </Fragment>
            }

            <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop8, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                <View>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                        AUM
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                        ₹4,755.89 Cr
                    </Text>
                </View>
                <View>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]}>
                        CHGR
                    </Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.colorGreen, Styles.marginTop4]}>
                        36.19%
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack, Styles.marginTop4]}>
                            (3Y)
                        </Text>
                    </Text>
                </View>
                <View>
                    <Image
                        source={require('../../../Assets/images/high-risk.png')}
                        style={[Styles.height36, Styles.width55]}
                        resizeMode='cover' />
                </View>
            </View>
        </View>
    )
}
