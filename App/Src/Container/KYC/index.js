
/* File : index.js
 * Description : index file for the KYC
 *  Author URI : https://evoqins.com
 * Integrations :
 * Version : v1.1
*/

import VerifyPan from "./verify-pan";
import KycSummary from "./kyc-summary";
import PersonalDetails from "./personal-details";
import Address from "./address";
import BankDetails from "./bank-detail";
import NomineeDetail from "./nominee-detail";
import IpvScreen from "./ipv";
import FetchAadhaar from "./fetch-aadhaar";
import FatcaUpdates from "./fatca-updates";

export { VerifyPan, KycSummary, PersonalDetails, Address, BankDetails, NomineeDetail, IpvScreen, FetchAadhaar, FatcaUpdates }
