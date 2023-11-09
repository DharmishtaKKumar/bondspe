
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
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { NotificationCard } from '../../Components/Cards';
import { Service } from '../../../Service';
import { ActivityIndicators } from '../../Components/Activity-Indicator';


export default function Notification() {

    const navigation = useNavigation();

    const [pageLoading, setPageLoading] = useState(true);
    const [notification, setNotification] = useState([]);
    const [pageNum, setPageNum] = useState(1);


    useEffect(() => {
        _notificationList();
        _readNotification();
        // console.log('notification', JSON.stringify(notification));
    }, []);

    const _handleNotification = (data) => {
        // console.log('_handleNotification', JSON.stringify(data.notification_id))
        if (data.notification_type == 1) {
            navigation.navigate('orderDetail', {
                // notificationData:data.notification_id
            });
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

            setPageLoading(true);
            let response = await Service(get, api, params);
            // console.log('list response', JSON.stringify(response));
            if (response.status_code == 200) {
                Toast.show({ type: 'success', text1: response.message });
                setNotification([...notification, ...response.data]);
                setPageLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setPageLoading(false);
            }
        } catch (err) {
            // console.log('err', err);
            setPageLoading(false);
        }
    };


    // API - read notification
    async function _readNotification() {
        let get = false;
        let api = 'notification/read';
        let params = {
            notification_id: data.notification_type,
        };

        try {
            let response = await Service(get, api, params);
            // console.log('read notification response', response, params);
            if (response.status_code == 200) {
            } else if (response.status_code == 400) {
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

            {
                (pageLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        <ActivityIndicators color={COLORS.BLUE}
                            size={CONSTANTS.Width24} />
                    </View>
                    :
                    <>
                        <NotificationCard
                            data={notification}
                            onPress={_handleNotification} />
                    </>
            }
        </SafeAreaView>
    )
}