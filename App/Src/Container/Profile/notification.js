/* File : notification.js
 * Description : notification screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :@react-navigation/native,react-native-toast-message
 * Version : v1.1
*/

import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { NotificationCard } from '../../Components/Cards';
import { Service } from '../../../Service';
import { ActivityIndicators, IFSHIndicator } from '../../Components/Activity-Indicator';

export default function Notification() {

    // navigation variable
    const navigation = useNavigation();

    // useState variable
    const [pageLoading, setPageLoading] = useState(true);
    const [notification, setNotification] = useState([]);
    const [pageNum, setPageNum] = useState(1);
    const [endReached, setEndReached] = useState(false);
    const [footerLoader, setFooterLoaderStatus] = useState(false);


    // initial get data
    useEffect(() => {
        setPageLoading(true);
        _notificationList();
        _readNotification();
    }, []);

    // handle get data according to page number
    useEffect(() => {
        if (pageNum == 0) {
            setPageNum(1);
        } else {
            setFooterLoaderStatus(true);
            _notificationList();
        }
    }, [pageNum]);

    // handle order detail
    const _handleNotification = (data) => {
        if (data.notification_type == 1) {
            navigation.navigate('orderDetail', {
                data: {
                    'order_id': Number(data.extra_data)
                }
            });
        }
    }

    // handling the pagination
    const _handlePagination = () => {
        if (pageNum == 0) {
            setPageNum(1);
        } else {
            if (pageLoading == false && endReached == false) {
                setPageNum(pageNum + 1);
            }
        }
    }

    // API - get notifications list
    async function _notificationList() {
        let get = false;
        let api = 'notification/list';
        let params = {
            page_num: pageNum
        };

        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setNotification([...notification, ...response.data]);
            } else {
                if (pageNum === 1) {
                    setNotification([]);
                }
                // Toast.show({ type: 'failure', text1: response.message });
            }
            setPageLoading(false);
            setEndReached(true);
            setFooterLoaderStatus(false);
        } catch (err) {
            setPageLoading(false);
            setFooterLoaderStatus(false);
        }
    };


    // API - read notification
    async function _readNotification() {
        let get = false;
        let api = 'notification/read';
        let params = {
            notification_id: null
        };

        try {
            let response = await Service(get, api, params);
            console.log('read notification response', response, params);
            if (response.status_code == 200) {
            } else if (response.status_code == 400) {
            }
        } catch (err) {
            // console.log('err', err);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            edges= {CONSTANTS.edges}>

            {/* custom header */}
            <CustomHeader type={1}
                label={"Notifications"} />

            {/* notification card */}
            {
                (pageLoading) ?
                    <View style={[Styles.flexGrowOne, Styles.center]}>
                        {/* <ActivityIndicators color={COLORS.BLUE}
                            size={CONSTANTS.Width24} /> */}
                            <IFSHIndicator type={2} />
                    </View>
                    :
                    <>
                        <NotificationCard
                            data={notification}
                            footerLoading={footerLoader}
                            onPress={_handleNotification}
                            onReachedEnd={_handlePagination} />
                    </>
            }
        </SafeAreaView>
    )
}