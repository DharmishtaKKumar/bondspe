/*
 *   File : play-integrity.js
 *   Author URI : https://evoqins.com
 *   Description : Google Play Integrity API - server-side device attestation
 *   Version : v1.0
 */

import { NativeModules, Platform } from 'react-native';

import Service from './service';

const { PlayIntegrityModule } = NativeModules;

/**
 * Generate a random nonce, base64url-encoded (no padding) as required by
 * the Play Integrity Standard API's setNonce().
 */
function generateNonce() {
    const bytes = new Array(32);
    for (let i = 0; i < 32; i++) {
        bytes[i] = Math.floor(Math.random() * 256);
    }
    const binary = bytes.map(b => String.fromCharCode(b)).join('');
    const base64 = global.btoa ? global.btoa(binary) : _base64Encode(binary);
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// manual base64 fallback for environments without global.btoa
function _base64Encode(binary) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let output = '';
    for (let i = 0; i < binary.length; i += 3) {
        const b1 = binary.charCodeAt(i);
        const b2 = i + 1 < binary.length ? binary.charCodeAt(i + 1) : NaN;
        const b3 = i + 2 < binary.length ? binary.charCodeAt(i + 2) : NaN;
        output += chars[b1 >> 2];
        output += chars[((b1 & 3) << 4) | (isNaN(b2) ? 0 : b2 >> 4)];
        output += isNaN(b2) ? '=' : chars[((b2 & 15) << 2) | (isNaN(b3) ? 0 : b3 >> 6)];
        output += isNaN(b3) ? '=' : chars[b3 & 63];
    }
    return output;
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

        // Step 2: Request integrity token from Google Play, using the same nonce
        const integrityToken = await PlayIntegrityModule.requestIntegrityToken(nonce);

        // Step 3: Send token + the same nonce to backend for server-side verification
        // POST /api/v2/customer/verify-play-integrity
        const response = await Service(false, 'general/verify-play-integrity', {
            integrity_token: integrityToken,
            nonce: nonce,
        }, undefined, true);
        console.log('Play Integrity verification response:', response, 'nonce:', nonce, 'integrity_token:', integrityToken);
        if (response.status_code === 200) {
            return {
                is_verified: response.data?.is_verified ?? false,
                message: response.message || 'Verification complete',
            };
        }

        return { is_verified: false, message: response.message || 'Verification failed' };
    } catch (error) {
        return { is_verified: false, message: error?.message || 'Integrity check failed' };
    }
}
