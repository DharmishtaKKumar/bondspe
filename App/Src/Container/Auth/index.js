/* File : index.js
 * Description : index file for the auth
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import Introduction from "./introduction";
import signup from "./signup";
import verifyOtp from "./verify-otp";
import configurePin from "./configure-pin";
import login from "./login";
import unlock from "./unlock";
import forgotPin from "./forgot-pin";
import VerifySignupOTP from "./verify-signup-otp";
import ConfirmPAN from "./confirm-pan";
import FetchDigiDetails from "./fetch-digi-details";
import AuthPersonalDetails from "./auth-personal-details";

export { Introduction, signup, verifyOtp, configurePin, login, unlock, forgotPin, VerifySignupOTP, ConfirmPAN,
    FetchDigiDetails, AuthPersonalDetails }