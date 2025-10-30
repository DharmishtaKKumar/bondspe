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
import ReviewDetails from "./review-details";
import AuthPersonalDetails from "./auth-personal-details";
import AuthNomineeDetails from "./auth-nominee-details";
import StartInvestment from "./start-investment";
import SelectBankAuth from "./select-bank-auth";
import AddBankAuth from "./add-bank-auth";
import AuthAttachDocuments from "./auth-attach-documents";
import AuthESignDocuments from "./auth-e-sign-documents";
import InitialInvestOptions from "./initial-invest-options";
import AuthBankDetails from "./auth-bank-details";
import MandatoryInvestmentInfo from "./mandatory-investment-info";

export { Introduction, signup, verifyOtp, configurePin, login, unlock, forgotPin, VerifySignupOTP, ConfirmPAN,
    ReviewDetails, AuthPersonalDetails, AuthNomineeDetails, StartInvestment, SelectBankAuth, AddBankAuth,
    AuthAttachDocuments, AuthESignDocuments, InitialInvestOptions, AuthBankDetails, MandatoryInvestmentInfo }