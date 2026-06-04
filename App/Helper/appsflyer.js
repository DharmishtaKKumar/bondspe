/* File : appsflyer.js
 * Description : AppsFlyer initialization and event-logging helpers for marketing attribution
 * Author URI : https://evoqins.com
 * Integrations : react-native-appsflyer, react-native-config, expo-tracking-transparency
 * Version : v1.1
 */

import { Platform } from 'react-native';
import appsFlyer from 'react-native-appsflyer';
import Config from 'react-native-config';
import {
    getTrackingPermissionsAsync,
    requestTrackingPermissionsAsync,
} from 'expo-tracking-transparency';

import { AF_EVENTS } from './appsflyer-events';

let _initialized = false;

// Log an in-app event for attribution/funnel tracking.
// event_name e.g. "af_complete_registration", "screen_pan_verification_viewed"
// event_values is an optional map of key/value attributes.
const _logAppsFlyerEvent = (event_name, event_values = {}) => {
    appsFlyer.logEvent(event_name, event_values,
        (success) => {
            console.log(event_name, 'AppsFlyer success: ', success);
        },
        (error) => {
            console.error(event_name, 'AppsFlyer error: ', error);
        }
    );
};

// iOS App Tracking Transparency. Shows the system prompt (once) and logs the
// outcome so marketing can measure opt-in rate. No-op / "granted" on Android.
const _requestAppTrackingPermission = async () => {
    if (Platform.OS !== 'ios') {
        return;
    }
    try {
        // only show the prompt if the user has not decided yet
        const current = await getTrackingPermissionsAsync();
        if (current.status === 'undetermined' && current.canAskAgain) {
            _logAppsFlyerEvent(AF_EVENTS.ATT_PROMPT_SHOWN);
            const { status } = await requestTrackingPermissionsAsync();
            if (status === 'granted') {
                _logAppsFlyerEvent(AF_EVENTS.ATT_TRACKING_ALLOWED);
            } else {
                _logAppsFlyerEvent(AF_EVENTS.ATT_TRACKING_DENIED);
            }
        } else if (current.status === 'granted') {
            _logAppsFlyerEvent(AF_EVENTS.ATT_TRACKING_ALLOWED);
        } else if (current.status === 'denied') {
            _logAppsFlyerEvent(AF_EVENTS.ATT_TRACKING_DENIED);
        }
    } catch (error) {
        console.error('ATT permission request error:', error);
    }
};

// Initialize the AppsFlyer SDK. Safe to call multiple times - it only runs once.
const _initAppsFlyer = async () => {
    if (_initialized) {
        return;
    }

    // ask for tracking permission first so the SDK can pick up the IDFA on iOS
    await _requestAppTrackingPermission();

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

// Associate the logged-in user's id with their AppsFlyer events.
const _setAppsFlyerUserId = (customer_user_id) => {
    if (customer_user_id) {
        appsFlyer.setCustomerUserId(String(customer_user_id), () => { });
    }
};

export { _initAppsFlyer, _logAppsFlyerEvent, _setAppsFlyerUserId };
