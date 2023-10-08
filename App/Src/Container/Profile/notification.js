


/* File : notification.js
 * Description : notification screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :NA
 * Version : v1.1
*/

import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';

// manual import 
import { Styles, CONSTANTS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { NotificationCard } from '../../Components/Cards';


const NOTIFICATION_DATA = [
    {
        title: 'Today',
        data: [
            {
                id: 1,
                title: 'Change PIN',
                description: "Your PIN has been changed successfully.",
                image: require('../../../Assets/images/change_pin.png')
            },
            {
                id: 2,
                title: 'Change PIN',
                description: "Your PIN has been changed successfully.",
                image: require('../../../Assets/images/change_pin.png')

            },
            {
                id: 3,
                title: 'You have new update',
                description: "Version 2.9 was released as stable release and minor bugs were fixed.",
                image: require('../../../Assets/images/update.png')

            },
        ],
    },
    {
        title: 'Yesterday',
        data: [
            {
                id: 1,
                title: 'Change PIN',
                description: "Your PIN has been changed successfully.",
                image: require('../../../Assets/images/change_pin.png')
            },
            {
                id: 2,
                title: 'Change PIN',
                description: "Your PIN has been changed successfully.",
                image: require('../../../Assets/images/change_pin.png')

            },
            {
                id: 3,
                title: 'Change PIN',
                description: "Your PIN has been changed successfully.",
                image: require('../../../Assets/images/change_pin.png')

            },
            {
                id: 4,
                title: 'Change PIN',
                description: "Your PIN has been changed successfully.",
                image: require('../../../Assets/images/change_pin.png')

            },

        ],
    },
];



export default function Notification() {
    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* custom header */}
            <CustomHeader type={1}
                label={"Notifications"} />

            {/* notification card */}
            <NotificationCard
                data={NOTIFICATION_DATA} />

        </SafeAreaView>
    )
}