
/* File : notification.js
 * Description : notification screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';

// manual import 
import { Styles, CONSTANTS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { NotificationCard } from '../../Components/Cards';
import { Service } from '../../../Service';


export default function Notification() {

    const navigation = useNavigation();

    const [notification, setNotification] = useState([]);
    const [pageNum, setPageNum] = useState(1);


    useEffect(() => {
        _notificationList();
        _readNotification();
    }, []);

    const _handleNotification = (data) => {
        // console.log('_handleNotification', JSON.stringify(data))
        if (data.notification_type == 1) {
            navigation.navigate('orderDetail');
        }
    }

    // API - get notifications list
    async function _notificationList() {
        let get = false;
        let api = 'notification/list';
        let params = {
            page_num: pageNum,
        };

        try {
            let response = await Service(get, api, params);
            // console.log('list response', JSON.stringify(response));
            if (response.status_code == 200) {
                setNotification([...notification, ...response.data]);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
        } catch (err) {
            // console.log('err', err);
        }
    };


    // API - read notification
    async function _readNotification() {
        let get = false;
        let api = 'notification/read';
        let params = {
            notification_id: null,
        };

        try {
            let response = await Service(get, api, params);
            // console.log('read notification response', response, params);
            if (response.status_code == 200) {
            } else {
                if (response.status_code == 400) {
                }
            }
        } catch (err) {
            // console.log('err', err);
        }
    };


    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* custom header */}
            <CustomHeader type={1}
                label={"Notifications"} />

            {/* notification card */}
            <NotificationCard
                data={notification}
                onPress={_handleNotification} />

        </SafeAreaView>
    )
}