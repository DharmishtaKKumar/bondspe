/*
 *   File : native-root-detection.js
 *   Author URI : https://evoqins.com
 *   Description : Native C/C++ root detection and anti-instrumentation checks via NDK
 *   Version : v1.0
 */

import { NativeModules, Platform } from 'react-native';

const { NativeRootDetection } = NativeModules;

/**
 * Performs native-layer device integrity checks (root + hook detection).
 * Returns { isSafe: bool, isRooted: bool, isHooked: bool, threatScore: number }
 */
export async function checkNativeIntegrity() {
    if (Platform.OS !== 'android') {
        return { isSafe: true, isRooted: false, isHooked: false, threatScore: 0 };
    }

    try {
        const result = await NativeRootDetection.checkDevice();
        return result;
    } catch (error) {
        console.log('Native root detection error:', error?.message);
        return { isSafe: false, isRooted: false, isHooked: false, threatScore: -1 };
    }
}
