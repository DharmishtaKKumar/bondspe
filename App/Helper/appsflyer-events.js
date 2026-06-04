/* File : appsflyer-events.js
 * Description : Central catalogue of AppsFlyer marketing/funnel event names.
 *              Keep all event-name strings here so analytics stay consistent and typo-free.
 * Author URI : https://evoqins.com
 * Version : v1.0
 */

export const AF_EVENTS = {

    // 1. ATT / AEM tracking (iOS)
    ATT_PROMPT_SHOWN: 'att_prompt_shown',
    ATT_TRACKING_ALLOWED: 'att_tracking_allowed',
    ATT_TRACKING_DENIED: 'att_tracking_denied',

    // 2. Login / Authentication funnel
    LOGIN_SCREEN_VIEWED: 'login_screen_viewed',
    LOGIN_STARTED: 'login_started',
    LOGIN_MOBILE_NUMBER_ENTERED: 'mobile_number_entered',
    LOGIN_OTP_REQUESTED: 'otp_requested',
    LOGIN_OTP_VERIFIED: 'otp_verified',
    LOGIN_SUCCESS: 'login_success',
    LOGIN_FAILED: 'login_failed',
    LOGIN_EXISTING_USER_DETECTED: 'existing_user_detected',
    LOGIN_SIGNUP_CTA_CLICKED: 'signup_cta_clicked',
    LOGIN_CTA_CLICKED: 'login_cta_clicked',

    // 3. Sign-up screen
    SIGNUP_DETAILS_VIEWED: 'screen_signup_details_viewed',
    SIGNUP_NRI_SELECTION_CLICKED: 'nri_selection_clicked',
    SIGNUP_MOBILE_NUMBER_ENTERED: 'mobile_number_entered',
    SIGNUP_EMAIL_ENTERED: 'email_entered',
    SIGNUP_GET_OTP_CLICKED: 'get_otp_clicked',
    SIGNUP_OTP_SENT: 'otp_sent',
    SIGNUP_OTP_SEND_FAILED: 'otp_send_failed',
    SIGNUP_SIGNIN_CLICKED: 'signin_clicked',
    SIGNUP_GOOGLE_CLICKED: 'google_signup_clicked',
    SIGNUP_GOOGLE_SUCCESS: 'google_signup_success',
    SIGNUP_APPLE_CLICKED: 'apple_signup_clicked',
    SIGNUP_APPLE_SUCCESS: 'apple_signup_success',

    // 4. OTP verification screen
    OTP_SCREEN_VIEWED: 'screen_otp_verification_viewed',
    OTP_RESEND_CLICKED: 'otp_resend_clicked',
    OTP_VERIFICATION_SUBMITTED: 'otp_verification_submitted',
    OTP_VERIFICATION_SUCCESS: 'otp_verification_success',
    OTP_VERIFICATION_FAILED: 'otp_verification_failed',
    OTP_EDIT_CONTACT_CLICKED: 'edit_contact_details_clicked',
    OTP_TERMS_CLICKED: 'terms_and_conditions_clicked',

    // 5. PAN verification screen
    PAN_SCREEN_VIEWED: 'screen_pan_verification_viewed',
    PAN_SUBMITTED: 'pan_submitted',
    PAN_VERIFICATION_SUCCESS: 'pan_verification_success',
    PAN_VERIFICATION_FAILED: 'pan_verification_failed',

    // 6. Personal details
    PERSONAL_DETAILS_VIEWED: 'screen_personal_details_viewed',
    PERSONAL_DETAILS_SUBMITTED: 'personal_details_submitted',
    PERSONAL_DETAILS_COMPLETED: 'personal_details_completed',
    PERSONAL_DETAILS_FAILED: 'personal_details_failed',

    // 7. Add bank account
    BANK_DETAILS_VIEWED: 'screen_bank_details_viewed',
    BANK_DETAILS_SUBMITTED: 'bank_details_submitted',
    BANK_DETAILS_COMPLETED: 'bank_details_completed',
    BANK_DETAILS_FAILED: 'bank_details_failed',
    BANK_FIND_IFSC_CLICKED: 'find_ifsc_clicked',

    // 8. Nominee details
    NOMINEE_DETAILS_VIEWED: 'screen_nominee_details_viewed',
    NOMINEE_SELECTION_CHANGED: 'nominee_selection_changed',
    NOMINEE_SUBMITTED: 'nominee_submitted',
    NOMINEE_COMPLETED: 'nominee_completed',
    NOMINEE_FAILED: 'nominee_failed',

    // 9. Security PIN
    PIN_CREATION_VIEWED: 'screen_pin_creation_viewed',
    PIN_CREATION_SUBMITTED: 'pin_creation_submitted',
    PIN_CREATION_COMPLETED: 'pin_creation_completed',
    PIN_CREATION_FAILED: 'pin_creation_failed',
    ONBOARDING_COMPLETED: 'onboarding_completed',

    // 10. Initial investment screen
    SIP_ACTIVATION_VIEWED: 'screen_sip_activation_viewed',
    INVEST_NOW_CLICKED: 'invest_now_clicked',

    // 11. Invest now clicked
    INVESTMENT_ACTIVATION_VIEWED: 'screen_investment_activation_viewed',
    MANDATORY_INVEST_INFO_CLICKED: 'mandatory_invest_info_clicked',
    MANDATORY_INVEST_INFO_CLOSED: 'mandatory_invest_info_closed',
    FUND_SELECTED: 'fund_selected',
    INVESTMENT_INITIATED: 'investment_initiated',
    EXPLORE_MORE_FUNDS_CLICKED: 'explore_more_funds_clicked',

    // 12. Start investment / mandate creation
    INVESTMENT_SETUP_VIEWED: 'screen_investment_setup_viewed',
    SIP_SELECTED: 'sip_selected',
    LUMPSUM_SELECTED: 'lumpsum_selected',
    MANDATE_TYPE_SELECTED: 'mandate_type_selected',
    CREATE_MANDATE_CLICKED: 'create_mandate_clicked',
};
