/*
    File: kyc-status.js
    Description:  kyc status card component
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, Text, ActivityIndicator } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

export default function KYCStatusCard(props) {
    // useState variable
    const [type, setType] = useState(props.type);
    const [icon, setIcon] = useState('');
    const [iconColor, setIconColor] = useState('');
    const [label, setLabel] = useState('');
    const [labelColor, setLabelColor] = useState('');
    const [backgroundColor, setBackgroundColor] = useState('');
    const [buttonLabel, setButtonLabel] = useState('');
    const [btnBackgroundColor, setBtnBackgroundColor] = useState('');
    const [apiLoading, setApiLoading] = useState(false);

    // handle api loading
    useEffect(() => {
        setApiLoading(props.apiLoading);
    }, [props.apiLoading]);

    // handle navigation
    function _handleNavigation() {
        props.onPress(type);
    }

    useEffect(() => {
        if (props.type != undefined) {
            switch (props.type) {
                case 5:
                    setIcon('valid-check');
                    setIconColor(COLORS.DARK_GREEN);
                    setLabel(`Let’s start ${'\n'}your first investment`);
                    setButtonLabel('Explore now');
                    setLabelColor(COLORS.DARK_GREEN)
                    setBackgroundColor(COLORS.HONEYDEW);
                    setBtnBackgroundColor(COLORS.DARK_GREEN);
                    break;
                case 4:
                    setIcon('info-circle');
                    setIconColor(COLORS.OCEAN_BLUE);
                    setLabel('You request is under review. As soon as the status changes, you will be notified');
                    setButtonLabel('Explore now');
                    setLabelColor(COLORS.OCEAN_BLUE)
                    setBackgroundColor(COLORS.ALICE_BLUE);
                    setBtnBackgroundColor(COLORS.OCEAN_BLUE);
                    break;
                case 1:
                    setIcon('danger');
                    setIconColor(COLORS.ORANGE_PEEL);
                    setLabel('You are half way to first investment.');
                    setButtonLabel('Continue');
                    setLabelColor(COLORS.ORANGE_PEEL)
                    setBackgroundColor(COLORS.FLORAL_WHITE);
                    setBtnBackgroundColor(COLORS.ORANGE_PEEL);
                    break;
                case 3:
                    setIcon('close-circle');
                    setIconColor(COLORS.TOMATO_RED);
                    setLabel('KYC verification request got rejected');
                    setButtonLabel('Update');
                    setLabelColor(COLORS.TOMATO_RED)
                    setBackgroundColor(COLORS.LIGHT_WARNING_RED);
                    setBtnBackgroundColor(COLORS.TOMATO_RED);
                    break;
                case 2:
                    setIcon('e-sign');
                    setIconColor(COLORS.TYRIAN_PURPLE);
                    setLabel('Your application now ready to E-sign');
                    setButtonLabel('E-sign now');
                    setLabelColor(COLORS.TYRIAN_PURPLE)
                    setBackgroundColor(COLORS.AMOUR);
                    setBtnBackgroundColor(COLORS.TYRIAN_PURPLE);
                    break;
                default:
                    setIcon('');
                    setIconColor('');
                    setLabel('');
                    setButtonLabel('');
                    setLabelColor('')
                    setBackgroundColor('');
                    setBtnBackgroundColor('');
                    break;
            }
        }
        setType(props.type);
    }, [props.type]);

    return (
        <View style={[Styles.marginHorizontal16,Styles.marginTop16, Styles.borderRadius15, Styles.overFlow, { backgroundColor }, Styles.height65, Styles.borderRadius15]}>
            <View style={[Styles.row, Styles.spaceBetween, Styles.padding16, Styles.alignItemsCenter]}>
                <View style={[Styles.row]}>
                    <Icon name={icon}
                        size={CONSTANTS.Width20}
                        color={iconColor} />

                    <Text style={[(type != 4) && Styles.Width130, Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight16, Styles.marginLeft8, { color: labelColor }]}>
                        {label}
                    </Text>
                </View>

                {
                    (type != 4) &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.center, Styles.borderRadius32, Styles.paddingHorizontal16, Styles.height36, Styles.paddingVertical8,
                        { backgroundColor: btnBackgroundColor }]}
                        onPress={_handleNavigation}>
                        {
                            (apiLoading) ?
                                <ActivityIndicator size={'small'} color={COLORS.WHITE} style={[Styles.flexOne, Styles.Width78]} />
                                :
                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight19, Styles.colorWhite]}>
                                    {buttonLabel}
                                </Text>
                        }
                    </TouchableOpacity>
                }
            </View>
        </View>

    )
}