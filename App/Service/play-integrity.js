/*
 *   File : play-integrity.js
 *   Author URI : https://evoqins.com
 *   Description : Google Play Integrity API - server-side device attestation
 *   Version : v1.0
 */

import { NativeModules, Platform } from 'react-native';
import Config from 'react-native-config';
import axios from 'axios';

const { PlayIntegrityModule } = NativeModules;

/**
 * Generate a random nonce for integrity token request
 */
function generateNonce() {
    const array = new Array(32);
    for (let i = 0; i < 32; i++) {
        array[i] = Math.floor(Math.random() * 256);
    }
    return array.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Request Play Integrity token and verify it on the backend.
 * Returns { is_verified: true/false, message: string }
 */
export async function verifyPlayIntegrity() {
    if (Platform.OS !== 'android') {
        return { is_verified: true, message: 'Not applicable on iOS' };
    }

    try {
        // Step 1: Generate nonce
        const nonce = generateNonce();

        // Step 2: Request integrity token from Google Play
        const integrityToken = await PlayIntegrityModule.requestIntegrityToken(nonce);

        // Step 3: Send token to backend for server-side verification
        const API_URL = Config.API_URL_AUTH + 'general/verify-play-integrity';

        console.log('Requesting Play Integrity verification with nonce:', nonce);
        console.log('Received integrity token:', integrityToken);
        const response = await axios.post(API_URL, {
            integrity_token: integrityToken,
            nonce: nonce,
        }, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 15000,
        });

        if (response.data && response.data.status_code === 200) {
            return {
                is_verified: response.data.data?.is_verified ?? false,
                message: response.data.message || 'Verification complete',
            };
        }

        return { is_verified: false, message: response.data?.message || 'Verification failed' };
    } catch (error) {
        console.log('Play Integrity Error:', error?.message);
        return { is_verified: false, message: error?.message || 'Integrity check failed' };
    }
}
