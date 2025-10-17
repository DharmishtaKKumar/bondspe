/*
 *   File : kyc-status.js
 *   Author URI : https://evoqins.com
 *   Description : kyc-status modal
 *   Integrations : react-native-toast-message, @react-navigation/native
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, Modal, ImageBackground, Image } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

// manual import
import { Styles } from "../../../Theme";
import { PrimaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";

export default memo(KYCStatusModal);
function KYCStatusModal(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [apiLoading, setApiLoading] = useState(false);
    const [visible, setVisible] = useState(false);
    const [type, setType] = useState(props.status);


    // handle show and hide modal 
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // handel modal
    function _handleModal() {
        if (props.isESign == true) {
            props.onSelect();
        } else {
            if (props.type == 3) {
                navigation.navigate('manage-family');
            } else {
                if (type == 1) {
                    // navigation.navigate('home');
                    navigation.popToTop();
                } else if (type == 2) {
                    navigation.navigate('manage-nominee');
                } else {
                    setVisible(false);
                    navigation.popToTop();
                    // navigation.navigate('home');
                }
            }
            props.onSelect();
        }
    }

    return (
        <Modal
            animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>
            <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                <View style={[Styles.width360, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24,
                Styles.position, Styles.bottom0, Styles.backgroundColorWhite, Styles.safeAreaBottom]}>
                    <ImageBackground
                        source={require('../../../Assets/images/success_modal_bg.png')}
                        style={[Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        <View style={[Styles.center]}>
                            <View style={[Styles.width173, Styles.marginTop8, (props.kycStatus === false && props.title == 'Processing!') ? [Styles.height116, Styles.marginTop32] : Styles.height156]}>
                                <Image source={(props.kycStatus === false && props.title == 'Processing!') ? require('../../../Assets/images/pending.png') : (type == 1) ? require('../../../Assets/images/success.png') : require('../../../Assets/images/failed.png')}
                                    resizeMode="contain"
                                    style={[Styles.fullHeight, Styles.fullWidth]} />
                            </View>
                            {/* title */}
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.marginTop16,
                            (props.kycStatus === false && props.title == 'Processing!') ? Styles.colorOrangeYellow :
                                (type == 1) ? Styles.colorDarkGreen : Styles.colorTomatoRed
                            ]}>
                                {(props.kycStatus) ? [(type == 1) ? 'Congratulations!' : 'Failed'] : props.title}
                            </Text>

                            {/* description */}
                            {/* 

                                Non-KYC
                                ----
                                The account creation process has been initiated and the process will take 1-3 business days time. We will notify over mail once it is completed.
                            */}
                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey,
                            Styles.marginTop8, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                                {(props.kycStatus) ? [(type == 1) ? 'The account creation process has been completed successfully. Happy investing!' :
                                    props.description ? props.description
                                        : 'Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it']
                                    : props.description
                                }
                            </Text>
                        </View>
                        {/* update or view home button */}
                        <View style={[Styles.marginTop24]}>
                            <PrimaryButton
                                label={(props.type == 3) ? 'View family' : (type == 1) ? props.isESign == true ? 'Continue' : 'View Home' : (type == 2) ? 'Go back' : 'Retry after some time'}
                                loading={apiLoading}
                                isDisabled={false}
                                onPress={_handleModal} />
                        </View>
                    </ImageBackground>
                </View>
            </View>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}