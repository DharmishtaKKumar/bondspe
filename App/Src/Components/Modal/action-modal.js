/*
 *   File : action-modal.js
 *   Author URI : https://evoqins.com
 *   Description : action modal
 *   Integrations : react-native-toast-message, @react-navigation/native
 *   Version : v1.1
 */

import React, { useEffect, useState, memo } from "react";
import { View, Text, Modal, ImageBackground, Image } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

// manual import
import { Styles } from "../../../Theme";
import { PrimaryButton, SecondaryButton } from "../Button";
import { toastConfig } from "../../../Navigator/route";

export default memo(ActionModal);
function ActionModal(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [visible, setVisible] = useState(false);

    // handle show and hide modal 
    useEffect(() => {
        setVisible(props.show);
    }, [props.show]);

    // handel modal
    function _handleSecondaryButton() {
        props.onSecondarySubmit && props.onSecondarySubmit();
    }

    // handel modal
    function _handlePrimayButton() {
        props.onPrimarySubmit && props.onPrimarySubmit();
    }

    return (
        <Modal animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>
            <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                <View style={[Styles.width360, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24,
                Styles.position, Styles.bottom0, Styles.backgroundColorWhite,  Styles.safeAreaBottom]}>
                    <ImageBackground source={require('../../../Assets/images/success_modal_bg.png')}
                        style={[Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>
                        <View style={[Styles.center]}>
                            <View style={[Styles.width173, Styles.marginTop8, Styles.height156]}>
                                <Image source={props.image ? props.image : require('../../../Assets/images/success.png')}
                                    resizeMode="contain"
                                    style={[Styles.fullHeight, Styles.fullWidth]} />
                            </View>

                            {/* title */}
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.marginTop16, Styles.colorBlack, Styles.textAlignCenter, props.titleStyle && props.titleStyle]}>
                                {props.title}
                            </Text>

                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey, Styles.marginTop8, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                                {props.description}
                            </Text>
                        </View>
                        {/* update or view home button */}
                        <View style={[Styles.marginTop24, Styles.row]}>
                            <SecondaryButton label={props.secondaryBtnTxt}
                                loading={props.secondaryLoading ?? false}
                                btnStyle={[Styles.borderRadius10, Styles.flexOne, Styles.marginRight16, Styles.borderColorBlue]}
                                btnTextStyle={[Styles.colorBlue]}
                                onPress={_handleSecondaryButton} />

                            <PrimaryButton label={props.primaryBtnTxt}
                                loading={props.primaryLoading ?? false}
                                btnStyle={[Styles.borderRadius10, Styles.flexOne]}
                                onPress={_handlePrimayButton} />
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