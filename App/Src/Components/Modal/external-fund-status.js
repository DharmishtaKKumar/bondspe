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
import { SafeAreaView } from "react-native-safe-area-context";

export default memo(ExternalFundStatus);
function ExternalFundStatus(props) {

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
    function _viewPortfolio() {
        navigation?.popToTop();
        // navigation.navigate('portfolio');
    }

    return (
        <Modal
            animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>
            <SafeAreaView style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                <View style={[Styles.width360, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24,
                Styles.position, Styles.bottom0, Styles.backgroundColorWhite]}>
                    <ImageBackground
                        source={require('../../../Assets/images/success_modal_bg.png')}
                        style={[Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        <View style={[Styles.center]}>
                            <View style={[Styles.width173, Styles.marginTop8, (props.kycStatus === false && props.title == 'Processing!') ? [Styles.height116, Styles.marginTop32] : Styles.height156]}>
                                <Image source={(require('../../../Assets/images/success.png'))}
                                    resizeMode="contain"
                                    style={[Styles.fullHeight, Styles.fullWidth]} />
                            </View>

                            {/* title */}
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.marginTop16, Styles.colorBlack, Styles.textAlignCenter]}>
                                Import Request Sent Successfully
                            </Text>

                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey,
                            Styles.marginTop8, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                                Funds will appear on your dashboard in 5-8mins. We will notify you once it is done.
                            </Text>
                        </View>
                        {/* update or view home button */}
                        <View style={[Styles.marginTop24]}>
                            <PrimaryButton label={'View home'}
                                loading={false}
                                isDisabled={false}
                                onPress={_viewPortfolio} />
                        </View>
                    </ImageBackground>
                </View>
            </SafeAreaView>

            <Toast position='bottom'
                bottomOffset={20}
                config={toastConfig}
                autoHide={true}
                onPress={() => Toast.hide()} />
        </Modal>
    )
}