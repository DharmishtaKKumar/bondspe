/*
    File: mf-home.js
    Description:  mf categories card component
    Author URL: https://evoqins.com
    Integration: @react-navigation/native
    Version:V1.1
*/

import React, { Fragment, memo, useState } from 'react';
import { View, TouchableOpacity, ImageBackground, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

//manual imports
import { CONSTANTS, Styles, COLORS } from '../../../Theme';
import { _findGoalName } from '../../../Helper/api';

export default memo(MfCard);
function MfCard(props) {

    // navigation variable
    const navigation = useNavigation();

    //useState variable
    const [data, setData] = useState(props.data);

    //Function to handle the scheme category
    const _handleSchemeCategory = async (data) => {
        navigation.navigate('explorefund', { 
            category: [data.category_code] 
        });
    };

    return (
        <Fragment>
            <View style={[Styles.width328,Styles.overFlow ]}>
                <View style={[Styles.row, Styles.flexWrap, Styles.overFlow, Styles.justifyFlexStart, Styles.flexOne, Styles.spaceBetween]}>
                    {
						data.map((item, index) => {
							return (
								<TouchableOpacity key={index}
									style={[Styles.width160, Styles.height75, Styles.marginTop20]}
									activeOpacity={CONSTANTS.activeOpacity}
									onPress={() => _handleSchemeCategory(item)}>
                                        <ImageBackground style={[Styles.fullHeight, Styles.fullWidth]}
                                            resizeMode={'contain'}
                                            source={{ uri: item.icon }}>
                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.justifyFlexEnd, Styles.paddingTop26, Styles.paddingRight8]}>
                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight19, Styles.colorBlack]}>
                                                        {item.name}
                                                    </Text>

                                                    <View style={[Styles.heightWidth24, Styles.center]}>
                                                        <Icon name={'back-arrow'}
                                                            size={CONSTANTS.Width9}
                                                            color={COLORS.BLACK}
                                                            style={[{ transform: [{ rotate: "180deg" }]}]} />
                                                    </View>
                                                </View>
                                        </ImageBackground>
								</TouchableOpacity>
							);
						})
					}
                </View>
            </View>
        </Fragment>
    )
}