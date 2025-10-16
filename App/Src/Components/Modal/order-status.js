/*
 *   File : order-status.js
 *   Author URI : https://evoqins.com
 *   Description : order-status modal
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, Modal, ImageBackground, Image } from 'react-native';
import Toast from "react-native-toast-message";

import { CONSTANTS, Styles } from "../../../Theme";
import { AuthContext, toastConfig } from "../../../Navigator/route";
import { Store } from "../../../Store";
import { _getProfile } from "../../../Helper";
import EncryptedStorage from 'react-native-encrypted-storage';
export default function OrderStatusModal(props) {

    const { signIn } = useContext(AuthContext);

    // useState variable
    const [visible, setVisible] = useState(props.show);
    const [type, setType] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');
    const [sipDate, setSipDate] = useState(props.date);
    const [suffixes, setSuffixes] = useState(props.suffixe);

    // handle  modal
    function _handleModal(val) {
        props.onClose(val);
    }

    async function _handleHome() {
        // Store.dispatch({ type: 'UNLOCK', unlock: false, token: Store.getState().Reducer.USER_TOKEN });
        // Store.dispatch({ type: 'SIGN_IN', payload:  Store.getState().Reducer.USER_TOKEN });
        // await EncryptedStorage.setItem('@REFRESH_TOKEN',  Store.getState().Reducer.USER_TOKEN);
       
        // props?.initiateStackChange();

         Store.dispatch({ type: 'SIGN_IN', payload: response.data.access_token });
         await EncryptedStorage.setItem('@REFRESH_TOKEN', refreshToken);
          let profile_details = await _getProfile();
            if (profile_details.status_code == 200) {
                signIn();
            }
    }

    // initial set data
    useEffect(() => {
        setType(props.type)
        switch (props.type) {
            case 1:
                setTitle('Payment successful');
                setDescription('Your order is in the process, it will reflect in your account in T+3 days.');
                setImage(require('../../../Assets/images/success.png'));
                break;
            case 2:
                setTitle('Payment  failed');
                setDescription('Your payment has been failed.Please try again');
                setImage(require('../../../Assets/images/failed.png'));
                break;
            case 3:
                setTitle('Payment Pending');
                setDescription('Your order is in the process, it will reflect in your account in T+3 days.');
                setImage(require('../../../Assets/images/pending.png'));
                break;
            case 4:
                setTitle('Redeem request successful');
                setDescription(`Redeem order placed successfully. It will take upto 3 business days to complete.`);
                setImage(require('../../../Assets/images/success.png'));
                break;
            case 5:
                setTitle('Redeem request failed');
                setDescription(`Lorem Ipsum has been the industry's standard dummy text ever since.`);
                setImage(require('../../../Assets/images/failed.png'));
                break;
            case 6:     // order place success without payment (sip from next month)
                setTitle('SIP configured successfully');
                setDescription(`You have successfully configured SIP ${sipDate}${suffixes} successfully`);
                setImage(require('../../../Assets/images/success.png'));
                break;
            default:
                break;
        }
    }, [props.type]);

    return (
        <Modal
            animationType={'fade'}
            statusBarTranslucent
            transparent
            visible={visible}>
            <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorBlur]}>
                <View style={[Styles.width360, Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24, Styles.position, Styles.bottom0, Styles.backgroundColorWhite,  Styles.safeAreaBottom]}>
                    <ImageBackground imageStyle={[Styles.borderTopLeftRadius24, Styles.borderTopRightRadius24]}
                        source={require('../../../Assets/images/success_modal_bg.png')}
                        style={[Styles.padding16]}>
                        <View style={[Styles.center]}>
                            <Image source={image}
                                resizeMode="contain"
                                style={[Styles.width173, Styles.height156, Styles.marginTop8]} />
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize20, Styles.marginTop16,
                            (type == 1 || type == 4 || type == 6) ? Styles.colorDarkGreen : (type == 2 || type == 5) ? Styles.colorTomatoRed : Styles.colorOrangeYellow]}>
                                {title}
                            </Text>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.colorDarkishGrey, Styles.marginTop8, Styles.textAlignCenter, Styles.paddingHorizontal16]}>
                                {(props.message) ? props.message : description}
                            </Text>
                        </View>
                        {
                             (props.isAuthflow == true) ?
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleHome()}
                                    style={[Styles.fullWidth, Styles.height48, Styles.marginTop24, Styles.borderRadius16,
                                    Styles.center, Styles.backgroundColorBlue]}>
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorWhite, Styles.paddingVertical6]}>
                                       View Home
                                    </Text>
                                </TouchableOpacity>
                             :
                       
                                <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop24]}>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handleModal((type == 5) ? 3 : 1)}
                                        style={[Styles.width160, Styles.height48, Styles.borderWidth1,
                                        Styles.borderRadius24, Styles.borderColorTealishBlue, Styles.center]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlack, Styles.paddingVertical6]}>
                                            {(type == 6) ? 'View SIP' : (type == 5) ? 'Go back' : 'View order'}
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => _handleModal(2)}
                                        style={[Styles.width160, Styles.height48, Styles.borderRadius24,
                                        Styles.center, Styles.backgroundColorBlue]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight18, Styles.colorWhite, Styles.paddingVertical6]}>
                                            Home
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                         }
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