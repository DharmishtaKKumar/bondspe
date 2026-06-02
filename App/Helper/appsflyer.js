/* File : appsflyer.js
 * Description : AppsFlyer initialization and event-logging helpers for marketing attribution
 * Author URI : https://evoqins.com
 * Integrations : react-native-appsflyer, react-native-config
 * Version : v1.0
 */

import { Platform } from 'react-native';
import appsFlyer from 'react-native-appsflyer';
import Config from 'react-native-config';

let _initialized = false;

// Initialize the AppsFlyer SDK. Safe to call multiple times - it only runs once.
const _initAppsFlyer = () => {
    if (_initialized) {
        return;
    }

    const options = {
        devKey: Config.APPSFLYER_DEV_KEY,
        // numeric Apple App Store id, required on iOS only
        appId: Platform.OS === 'ios' ? Config.APPSFLYER_APP_ID_IOS : undefined,
        isDebug: __DEV__,
        onInstallConversionDataListener: true,
        onDeepLinkListener: true,
        // give the iOS ATT prompt up to 15s before sending the install postback
        timeToWaitForATTUserAuthorization: Platform.OS === 'ios' ? 15 : 0,
    };

    appsFlyer.initSdk(
        options,
        (result) => {
            _initialized = true;
            console.log('AppsFlyer initialized:', result);
        },
        (error) => {
            console.error('AppsFlyer initialization error:', error);
        }
    );
};

// Log an in-app event for attribution/funnel tracking.
// event_name e.g. "af_complete_registration", "af_purchase", "first_investment"
// event_values is an optional map of key/value attributes.
const _logAppsFlyerEvent = (event_name, event_values = {}) => {
    appsFlyer.logEvent(
        event_name,
        event_values,
        () => { },
        (error) => {
            console.error('AppsFlyer logEvent error:', error);
        }
    );
};

// Associate the logged-in user's id with their AppsFlyer events.
const _setAppsFlyerUserId = (customer_user_id) => {
    if (customer_user_id) {
        appsFlyer.setCustomerUserId(String(customer_user_id), () => { });
    }
};

export { _initAppsFlyer, _logAppsFlyerEvent, _setAppsFlyerUserId };
