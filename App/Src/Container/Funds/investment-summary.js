/*
    File: investment-summary.js
    Description:  investment summary screen
    Author URL: https://evoqins.com
    Integration: @react-navigation/native,react-native-toast-message,react-redux, react-native-linear-gradient
    Version:V1.1
*/

import React, { useState, useEffect, useRef, Fragment, createRef } from 'react';
import { View, FlatList, Image, Text, KeyboardAvoidingView, ScrollView, ActivityIndicator, Keyboard, Platform, Alert, NativeModules } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useIsFocused } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader, CustomTabV2 } from "../../Components/Header";
import { Statusbar } from '../../Components/Banner';
import { RadioGroup, AmountTextInput, SectionTitle, CustomInputV2 } from '../../Components/FormElement';
import { AmountChip, Chip } from '../../Components/Chip';
import { PrimaryButton } from '../../Components/Button';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { SIPDatesModal, OrderStatusModal, VerifyOTPModal, UpiPaymentLoaderModal } from '../../Components/Modal';
import { _get2FAOtp, _setGoal } from '../../../Helper/api';
import { _getSignupProgress, _maskNumber } from '../../../Helper';
import { IFSHIndicator } from '../../Components/Activity-Indicator';

// tab bar data 
const TAB_DATA = [
    { id: 0, label: 'SIP' },
    { id: 1, label: 'Lumpsum' },
];

// tab bar data for reinvestment for goal and basket
const REINVEST_TAB_DATA = [
    { id: 1, label: 'Lumpsum' },
];

const BASKET_SIP = [
    { id: 0, label: 'SIP' },
];

// radio button data
const RADIO_DATA = [{
    id: 1,
    label: 'Yes'
}, {
    id: 2,
    label: 'No'
}];

const MANDATES_DATA = [
    {
        id: 1,
        icon: require('../../../Assets/images/upi.png'),
        name: 'UPI Autopay',
        caption: 'Fast,instant approval via UPI apps'
    },
    {
        id: 2,
        icon: require('../../../Assets/images/arrow-swap.png'),
        name: 'Bank eNACH',
        caption: 'Approve using your bank login'
    },
];

// information data
const INFORMATION_DATA = [
    {
        id: 1,
        description: "For first SIP order, a mandate will be created automate monthly recurring transactions."
    },
    //  {
    //     id: 2,
    //     description: "The mandate is for Rs. 1 lakhs, which will be used for future rebalancing and other SIP."
    // }, 
    {
        id: 2,
        description: "We won't deduct any extra money other than the SIP order amount using the mandate."
    }, {
        id: 3,
        description: "Once the mandate has been created, you can proceed with the first installment."
    },
];

const UPI_APPS = [
    {
        name: 'Gpay',
        icon: require('../../../Assets/images/g-pay.png'),
    },
    {
        name: 'Paytm',
        icon: require('../../../Assets/images/paytm.png'),
    },
    {
        name: 'Phonepe',
        icon: require('../../../Assets/images/phonepe.png'),
    },
]

export default function InvestmentSummary(props) {

    // useSelector variable
    const CUSTOMER_PHONE_NUMBER = useSelector((state) => state.Reducer.USER_DATA?.phone != undefined ? state.Reducer.USER_DATA?.phone : null);

    // useRef variable
    const sipRef = useRef();
    const lumpsumRef = useRef();
    const UPIIdRef = useRef();
    // const otpRequestRef = useRef(false);
    const otpRef = createRef();

    // navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // UPI intent from native module
    const { UpiIntent } = NativeModules;

    // useState variable
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);

    const [type, setType] = useState(props.route.params.type);
    const [selectedTab, setSelectedTab] = useState(props.route.params?.selected_tab ? props.route.params.selected_tab : 0);
    const [sip, setSip] = useState(props.route.params.sip ? String(props.route.params.sip) : '');
    const [sipStep, setSipStep] = useState(props.route.params.sip_step ? String(props.route.params.sip_step) : '');
    const [lumpsum, setLumpsum] = useState(props.route.params.lumpsum ? String(props.route.params.lumpsum) : '');
    const [focusId, setFocusId] = useState('');
    const [sipError, setSipError] = useState('');
    const [lumpsumError, setLumpsumError] = useState('');
    const [selectedItem, setSelectedItem] = useState(1);
    const [sipDatesAllowed, setSipDatesAllowed] = useState([]);
    const [sipDate, setSipDate] = useState(1);
    const [minInvest, setMinInvest] = useState(null);
    const [suffixes, setSuffixes] = useState('');
    const [mandate, setMandate] = useState(false);
    const [investOtp, setInvestOtp] = useState('');
    const [focus, setFocus] = useState(false);
    const [second, setSecond] = useState(0);
    const [tenure, setTenure] = useState(props.route.params.tenure ? props.route.params.tenure : 1);
    const [resend, setResend] = useState(null);
    const [sipCalendarVisible, setSipCalendarVisible] = useState(false);
    const [paymentMethodList, setPaymentMethodList] = useState([]);
    const [payingViaBank, setPayingViaBank] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState(1);
    const [minLumpsumValue, setMinLumpsumValue] = useState('0');
    const [minSipValue, setMinSipValue] = useState('0');

    const [summaryData, setSummaryData] = useState('');
    const [fundId, setFundId] = useState(props.route.params.mf_id ? props.route.params.mf_id : null);
    const [basketId, setBasketId] = useState(props.route.params.basket_id ? props.route.params.basket_id : null);
    const [goalId, setGoalId] = useState(props.route.params.goal_id ? props.route.params.goal_id : null);
    const [usePhoneNumber, setUserPhoneNumber] = useState(CUSTOMER_PHONE_NUMBER);
    const [isReInvest, setIsReInvestStatus] = useState(props.route.params.is_invest_more == true ? 'REINVEST' : null);
    const [showOrderSuccessModal, setOrderSuccessModalStatus] = useState(false);
    const [showOtpModal, setShowOtpModal] = useState(false);
    const [selectedMandateId, setSelectedMandateId] = useState(1);
    const [isUPIEnabled, setIsUPIEnabled] = useState(false);
    const [UPIId, setUPIId] = useState('');
    const [UPIData, setUPIData] = useState([]);
    const [selectedUPIApp, setSelectedUPIApp] = useState(null);
    const [showUPIPaymentLoader, setShowUPIPaymentLoader] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState(null);
    const [upiPaymentFailedReason, setUpiPaymentFailedReason] = useState('');
    const [paymentId, setPaymentId] = useState('');

    // ONDC v3 - 2-step invest: ids returned by step 1 (mf/confirm-invest), passed into step 2 (mf/invest-new)
    const [orderId, setOrderId] = useState(null);
    const [fundInvestmentId, setFundInvestmentId] = useState(null);

    // Callback  - initial_callback on screen_focused
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            _initialSetup();
        });

        return subscribe;
    }, [isFocused]);

    // initial set data
    useEffect(() => {
        if (type === 'MF') {
            setSip(props.route.params.sip ? String(props.route.params.sip) : '');
            setLumpsum(props.route.params.lumpsum ? String(props.route.params.lumpsum) : '');
        }
    }, [props.route.params.sip, props.route.params.lumpsum]);

    //initially getting sip and lumpsum val for basket
    useEffect(() => {
        if (type == 'Basket' && summaryData.lumpsum_enabled == false) {
            setSelectedTab(0);
            setSip(summaryData.min_investment?.min_invest_sip ? summaryData.min_investment?.min_invest_sip : '');

        } else if (type == 'Basket' && summaryData.sip_enabled == false) {
            setSelectedTab(1);
            // setSip(mandate == false ? 0 : summaryData.min_investment?.min_invest_sip);
            setLumpsum(summaryData.min_investment?.min_invest ? summaryData.min_investment?.min_invest : '')

        } else if (type == 'Basket' && summaryData.sip_enabled == true && summaryData.lumpsum_enabled == true) {
            // setSelectedTab(0);
            setSip(summaryData.min_investment?.min_invest_sip ? summaryData.min_investment?.min_invest_sip : '');
            setLumpsum(summaryData.min_investment?.min_invest ? summaryData.min_investment?.min_invest : '')
        }
        // else if (type != 'Basket') {
        //     if (mandate == false) {
        //         setSip(0);
        //     } else {
        //         setSip(summaryData.min_investment?.min_invest_sip ? summaryData.min_investment?.min_invest_sip : '');
        //     }
        //     // setSip(summaryData.min_investment?.min_invest_sip ? summaryData.min_investment?.min_invest_sip : '');
        //     // setSip(mandate == false ? 0 : summaryData.min_investment?.min_invest_sip);
        //     setLumpsum(summaryData.min_investment?.min_invest ? summaryData.min_investment?.min_invest : '')
        // }
    }, [selectedTab, summaryData.min_investment?.min_invest_sip, summaryData.min_investment?.min_invest, summaryData]);

    //initially getting sip and lumpsum val for goal
    useEffect(() => {
        if (type == 'Goal') {
            if (mandate == false) {
                setSip(0);
            } else {
                setSip(summaryData?.sip?.amount ? summaryData.sip.amount : '');
            }
            setLumpsum(summaryData?.lumpsum?.amount ? summaryData.lumpsum.amount : '')
        }
    }, [selectedTab, summaryData.min_investment?.sip, summaryData.min_investment?.lumpsum, summaryData]);

    //initially getting sip and lumpsum val for fund
    useEffect(() => {
        if (type == 'MF') {
            if (mandate == false) {
                setSip(0);
            } else {
                setSip(summaryData?.min_investment?.sip ? summaryData.min_investment?.sip : '');
            }
            setLumpsum(summaryData?.min_investment?.lumpsum ? summaryData.min_investment.lumpsum : '')
        }
    }, [selectedTab, summaryData.min_investment?.sip, summaryData.min_investment?.lumpsum, summaryData]);

    useEffect(() => {
        let index = paymentMethodList?.findIndex((item) => item?.id == 2)
        if (index != -1) {
            setIsUPIEnabled(true);
        }
    }, [paymentMethodList]);

    // set suffixes date
    useEffect(() => {
        _setSuffixesDate();
    }, [sipDate]);

    // clear sip error
    useEffect(() => {
        setSipError('');
    }, [sip, selectedTab]);

    // clear lumpsum error
    useEffect(() => {
        setLumpsumError('');
    }, [lumpsum, selectedTab]);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        } else {
            setResend('');
        }
    }, [second]);

    useEffect(() => {
        if (investOtp != '') {
            _handleInvestSip(investOtp);
        }
    }, [investOtp]);

    // clear otp error
    // useEffect(() => {
    //     setOtpError('');
    // }, [otp]);

    useEffect(() => {
        if (UPIId?.length != 0) {
            setSelectedUPIApp(null);
        }
    }, [UPIId]);

    const _initialSetup = async () => {
        setPageLoadingStatus(true);
        await _getUPIApps();
        if (type === 'MF') {
            _getMFSummary(fundId);
        } else if (type === 'Goal') {
            _getGoalSummary(goalId);
        } else if (type === 'Basket') {
            _getBasketSummary(basketId);
        } else {
            setPageLoadingStatus(false);
        }

        // set lumpsum as selected tab
        if ((props.route?.params?.is_invest_more === true) && (type === 'Basket' || type === 'Goal')) {
            setSelectedTab(1);
        };
    }

    const _getUPIApps = async () => {
        try {
            const installed_apps = await UpiIntent.getInstalledUpiApps();
            console.log('installed_apps |', installed_apps);

            if (Platform.OS === 'android') {
                let apps_array = JSON.parse(installed_apps);

                let upi_app_labels = {
                    "net.one97.paytm": "Paytm",
                    "com.google.android.apps.nbu.paisa.user": "Google Pay",
                    "com.phonepe.app": "PhonePe",
                };

                let mapped_apps = apps_array.map((pkg) => ({
                    name: upi_app_labels[pkg] || "Unknown UPI App",
                    package: pkg,
                    icon: pkg == 'net.one97.paytm' ? require('../../../Assets/images/paytm.png') : pkg == 'com.google.android.apps.nbu.paisa.user' ? require('../../../Assets/images/g-pay.png') : pkg == 'com.phonepe.app' ? require('../../../Assets/images/phonepe.png') : null
                }));
                mapped_apps = mapped_apps?.filter((item) => item?.name != 'Unknown UPI App');

                setUPIData(mapped_apps);
            } else {

                let upi_app_labels = {
                    "paytmmp": "Paytm",
                    "gpay": "Gpay",
                    "phonepe": "PhonePe",
                };
                let mapped_apps = installed_apps.map((pkg) => ({
                    name: upi_app_labels[pkg] || pkg,
                    package: pkg,
                    icon: pkg == 'paytmmp' ? require('../../../Assets/images/paytm.png') : pkg == 'gpay' ? require('../../../Assets/images/g-pay.png') : pkg == 'phonepe' ? require('../../../Assets/images/phonepe.png') : null,
                }));
                mapped_apps = mapped_apps?.filter((item) => item?.name != 'Unknown UPI App' && item?.icon != null);
                console.log('mapped_apps |', mapped_apps);
                setUPIData(mapped_apps);
            }
        } catch (e) {
            console.warn("Error fetching UPI apps:", e);
        }
    }

    const _handleUpi = (pkg, type) => {
        setUPIId('');
        setSelectedUPIApp(pkg);
        Keyboard.dismiss();
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle order success modal
    function _handelSuccessModal(type) {
        if (type == 1) {
            navigation.popToTop();
            if (paymentStatus == null) {
                navigation.navigate('manageSip');   // navigate to sip-listing
            } else {
                navigation.navigate('orders')
            }

        } else {
            navigation.popToTop();
            navigation.navigate('home');
        }
        setOrderSuccessModalStatus(false);
    };

    // handle select tab 
    function _handleSelectTab(id) {
        Keyboard.dismiss();
        setSelectedTab(id);
        // if (type === 'MF') {
        //     setSip(props.route.params.sip ? String(props.route.params.sip) : '');
        //     setLumpsum(props.route.params.lumpsum ? String(props.route.params.lumpsum) : '');
        // } else if (type === 'Goal') {
        //     // setSip(summaryData.sip.amount);
        //     // if (summaryData.lumpsum != null) {
        //     //     setLumpsum(summaryData.lumpsum.amount);
        //     // }
        // }
    }

    // handle amount selection
    function _handleAmount(amount) {
        Keyboard.dismiss();
        if (selectedTab == 0) {
            setSip(amount.toString());
        } else {
            setLumpsum(amount.toString());
        }
    }

    // handle radio selected item
    function _handleSelectItem(id) {
        setSelectedItem(id)
    }

    const _handleOnFailedUpi = (message) => {
        console.log('failed message |', message);

        setShowUPIPaymentLoader(false);
        setUpiPaymentFailedReason(message);
        setPaymentStatus(false);
        setTimeout(() => {
            setOrderSuccessModalStatus(true);
        }, (Platform.OS === "ios") ? 600 : 200);
    }

    // handle upi success
    const _handleOnSuccessUpi = () => {
        setShowUPIPaymentLoader(false);
        setPaymentStatus(true);
        setTimeout(() => {
            setOrderSuccessModalStatus(true);
        }, (Platform.OS === "ios") ? 600 : 0);
    }

    // handle mandate
    function _handleMandate() {
        let is_valid = validateField();
        if (is_valid) {
            if (selectedTab == 0 && !mandate) {
                setApiLoading(true);
                _checkMandate();
            } else {
                // ONDC v3 - step 1: create order (MF) / preview (Goal) then open OTP modal
                setApiLoading(true);
                _confirmInvest();
            }
        }
    };

    // function to set the suffixes after the date
    const _setSuffixesDate = () => {
        if (sipDate == 1 || sipDate == 21) {
            setSuffixes('st');
        } else if (sipDate == 2 || sipDate == 22) {
            setSuffixes('nd');
        } else if (sipDate == 3 || sipDate == 23) {
            setSuffixes('rd');
        } else {
            setSuffixes('th');
        }
    }


    // handling sip date picker
    function _handleDatePicker(date) {
        setSipDate(date.toString());
        setSipCalendarVisible(false);
    }

    // handle sip calender
    function _handleSipCalender() {
        setSipCalendarVisible(true);

    }


    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status == true) {
            setOtp(data);
        } else {
            setOtp('');
        }
    }

    // handle resend otp
    // function _handleResendOtp() {
    //     _requestOtp();
    // }

    // handle radio button for payment type
    const _handlePaymentMethod = (item) => {
        setPaymentMethod(item.id);
    };


    const _handleCloseOtpModal = (status) => {
        setShowOtpModal(false);
    }

    // handle nav to support from upi modal
    const _handleNavToSupport = () => {
        setShowUPIPaymentLoader(false);
        navigation.navigate('support');
    };

    function _handleInvestOtpModal(otp) {
        setInvestOtp('');
        setTimeout(() => {
            setInvestOtp(otp);
        }, 0);
        // if (selectedItem == 1) {
        // setShowOtpModal(false);
        // } else {
        //     setShowOtpModal(false);
        //     setOrderSuccessModalStatus(true);
        // }

    }


    // function - handle invest sip 
    function _handleInvestSip() {
        const is_valid = validateField();
        if (is_valid == true) {
            setApiLoading(true);
            if (type === 'MF') {
                _investInMF();
            } else if (type === 'Basket') {
                _investInBasket();
            } else {
                if (isReInvest == null) {
                    _setGoalInvestment();  // save goal
                } else {
                    _investInGoal() // invest goal api => INVEST-MORE
                }
            }
        }
    }


    // validate field
    const validateField = () => {
        let min_lumpsum = summaryData.min_investment?.min_invest;  //min lumpsum val to check in goal and basket
        let min_sip = summaryData.min_investment?.min_invest_sip; //min sip val to check in goal and basket

        let min_lumpsum_fund = summaryData?.min_investment?.lumpsum; //min lumpsum val to check in fund
        let min_sip_fund = summaryData?.min_investment?.sip; //min sip val to check in goal and fund

        // setting validation condition for basket and goal investment
        if (type == 'Basket') {

            if (selectedTab == 0 && Number(sip) == 0) {
                Toast.show({ type: 'failure', text1: "Sip amount is required" });
                return false;
            } else if (selectedTab == 0 && Number(sip) < Number(min_sip)) {
                setSipError(`Minimum SIP amount of ₹ ${min_sip} required`);
                return false;

            } else if (selectedTab == 1 && Number(lumpsum) == 0) {
                Toast.show({ type: 'failure', text1: "Lumpsum amount is required" });
                return false;
            } else if (selectedTab == 1 && Number(lumpsum) < Number(min_lumpsum)) {
                setLumpsumError(`Minimum Lumpsum amount of ₹ ${min_lumpsum} required`);
                return false;

            }
        } else if (type == 'Goal') {
            if (selectedTab == 0) {
                if (Number(sip) == 0) {
                    setSipError('Please provide the SIP amount to proceed');
                    return false;
                }
                if (Number(sip) < Number(min_sip)) {
                    setSipError(`Minimum SIP amount of ₹ ${min_sip} required`);
                    return false;
                }
            } else {
                if (Number(lumpsum) == 0) {
                    setLumpsumError('Please provide the lumpsum amount to proceed.');
                    return false;
                }
                if (Number(lumpsum) < Number(min_lumpsum)) {
                    setLumpsumError(`Minimum Lumpsum amount of ₹ ${min_lumpsum} required`);
                    return false;
                }
            }
        } else {
            if (selectedTab == 0) {
                if (Number(sip) == 0) {
                    setSipError('Please provide the SIP amount to proceed');
                    return false;
                }
                if (Number(sip) < Number(min_sip_fund)) {
                    setSipError(`Minimum SIP amount of ₹ ${min_sip_fund} required`);
                    return false;
                }
            } else {
                if (Number(lumpsum) == 0) {
                    setLumpsumError('Please provide the lumpsum amount to proceed.');
                    return false;
                }
                if (Number(lumpsum) < Number(min_lumpsum_fund)) {
                    setLumpsumError(`Minimum Lumpsum amount of ₹ ${min_lumpsum_fund} required`);
                    return false;
                }
            }
        }

        if (paymentMethod == 2 && selectedItem == 1 && (mandate === true)) { // mandate == false => create mandate
            if (UPIId == '') {
                if (selectedUPIApp == null) {
                    Keyboard.dismiss();
                    Toast.show({ type: 'failure', text1: 'Please select a UPI app or Enter a valid UPI Id' });
                    return false;
                }
            } else {
                let upi_regex = /^[a-zA-Z0-9]+([._-][a-zA-Z0-9]+)*@[a-zA-Z]{2,}$/;
                if (!upi_regex.test(UPIId?.trim())) {
                    Keyboard.dismiss();
                    Toast.show({ type: 'failure', text1: 'Please Enter a valid UPI Id' });
                    return false;
                }
            }
        }

        // if (selectedTab == 0 && mandate == true || selectedTab == 1) {
        //     if (otp.length == 0) {
        //         setOtpError('Please enter the OTP');
        //         setFocus(true);
        //         return false;
        //     } else if (otp.length < 3) {
        //         setOtpError('Please enter a valid OTP');
        //         setFocus(true);
        //         return false;
        //     }
        // }
        return true;
    }

    // API - launch UPI app
    const _launchUpiApp = async (uri) => {
        // const upiUri = 'upi://pay?pa=mohanvipin1@ybl&pn=Test%20User&mc=0000&tid=txn123456&tr=ref123456&tn=Test%20Payment&am=1&cu=INR';
        const upiUri = uri;
        console.log('UPI URI to launch:', upiUri);
        try {
            const response = await UpiIntent.launchApp(upiUri, selectedUPIApp);
            console.log('launchApp UPI Response:', response);
            if (response === "no_response") {
                setShowUPIPaymentLoader(false);
                setUpiPaymentFailedReason('');
                setPaymentStatus(false);
                setTimeout(() => {
                    setOrderSuccessModalStatus(true);
                }, (Platform.OS === "ios") ? 600 : 0);
            }
        } catch (e) {
            console.warn('Error launching UPI:', e);
        }
    }

    // API : Get Goal summary data
    async function _getGoalSummary(id) {
        let is_get = false;
        let api = 'goal/summary';
        let params = {
            type: isReInvest
        }

        if (type == 'Goal') {
            params.goal_id = id
        };

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                let data = response.data;
                setSummaryData(data);
                setMandate(data.mandate_status); // getting the mandate status for SIP
                setPaymentMethodList(data.payment_types);
                setPaymentMethod(data.payment_types[0].id); // default item in the payment method
                setPayingViaBank(data?.bank_detail ?? null);

                if (selectedTab == 0) {
                    setSip(data.sip != null && data.sip.amount);
                } else {
                    setLumpsum(data.lumpsum != null && data.lumpsum.amount);
                }

                setMinLumpsumValue(data.min_investment?.min_invest);
                setMinSipValue(data.min_investment?.min_invest_sip);

                // convert SIP to array of strings
                let sip_date = data.sip_dates;
                let sip_date_array = sip_date.split(",").map(Number);
                setSipDatesAllowed(sip_date_array);

                let today = new Date();
                let tomorrow = today.getDate() + 1;
                setSipDate(5);
                // if (sip_date_array.includes(tomorrow)) {
                //     setSipDate(tomorrow);
                // } else {
                //     let next_sip_date_index = sip_date_array.findIndex(date => date > tomorrow);
                //     if (next_sip_date_index != -1) {
                //         setSipDate(sip_date_array[next_sip_date_index]);
                //     } else {
                //         setSipDate(sip_date_array[0]);
                //     }
                // }
            }
            setPageLoadingStatus(false);
        } catch (error) {
            setPageLoadingStatus(false);
        }
    };

    // API : Get Basket summary data
    async function _getBasketSummary(id) {
        let is_get = false;
        let api = 'baskets/summary';
        let params = {
            basket_id: id,
            type: isReInvest

        };

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                let data = response.data;
                setSummaryData(data);
                setMandate(data.mandate_status); // getting the mandate status for SIP
                setPaymentMethodList(data.payment_types);
                setPaymentMethod(data.payment_types[0].id); // default item in the payment method
                setPayingViaBank(data?.bank_detail ?? null);

                setSip(data.min_investment.min_invest_sip); // setting min value as SIP and Lumpsum
                setLumpsum(data.min_investment.min_invest);
                setMinLumpsumValue(data.min_investment?.min_invest);
                setMinSipValue(data.min_investment?.min_invest_sip);

                // convert SIP to array of strings
                let sip_date = data.sip_dates;
                let sip_date_array = sip_date.split(",").map(Number);
                setSipDatesAllowed(sip_date_array);

                let today = new Date();
                let tomorrow = today.getDate() + 1;
                setSipDate(5);
                // if (sip_date_array.includes(tomorrow)) {
                //     setSipDate(tomorrow);
                // } else {
                //     let next_sip_date_index = sip_date_array.findIndex(date => date > tomorrow);
                //     if (next_sip_date_index != -1) {
                //         setSipDate(sip_date_array[next_sip_date_index]);
                //     } else {
                //         setSipDate(sip_date_array[0]);
                //     }
                // }
            }
            setPageLoadingStatus(false);
        } catch (error) {
            setPageLoadingStatus(false);
        }
    };

    // API : Get Fund summary data
    async function _getMFSummary(id) {
        let is_get = false;
        let api = 'mf/summary';
        let params = {
            mf_id: id,
            type: isReInvest          // 'REINVEST' For reinvest : 'null'  
        }
        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                let data = response.data;
                setSummaryData(data);
                setMandate(data.mandate_status); // getting the mandate status for SIP
                setPaymentMethodList(data.payment_types);
                setPaymentMethod(data.payment_types[0].id); // default item in the payment method
                setPayingViaBank(data?.bank_detail ?? null);

                if (props.route.params.sip == undefined) {
                    setSip(data.min_investment.sip);
                } else {
                    setSip(sip);
                }

                if (props.route.params.lumpsum == undefined) {
                    setLumpsum(data.min_investment.lumpsum);
                } else {
                    setLumpsum(lumpsum);
                }

                setMinInvest(data?.min_investment);
                setMinLumpsumValue(data?.min_investment?.lumpsum);

                setMinSipValue(data?.min_investment?.sip);
                // setSipDatesAllowed(sip_date_array);

                // convert SIP to array of strings
                let sip_date = data.sip_dates;
                if (sip_date) {
                    let sip_date_array = sip_date.split(",").map(Number);
                    setSipDatesAllowed(sip_date_array);
                }
                // sip_date_array = [4, 5, 6, 7, 8, 9, 10];

                let today = new Date();
                let tomorrow = today.getDate() + 1;
                setSipDate(5);
                // if (sip_date_array.includes(tomorrow)) {
                //     setSipDate(tomorrow);
                // } else {
                //     let next_sip_date_index = sip_date_array.findIndex(date => date > tomorrow);
                //     if (next_sip_date_index != -1) {
                //         setSipDate(sip_date_array[next_sip_date_index]);
                //     } else {
                //         setSipDate(sip_date_array[0]);
                //     }
                // }

                // setMinInvest(data.min_investment);
                // setMinLumpsumValue(data.min_investment.lumpsum);
                // setMinSipValue(data.min_investment.sip);
                // setSipDatesAllowed(sip_date_array);
                setPageLoadingStatus(false);

            }
            setPageLoadingStatus(false);
        } catch (error) {
            setPageLoadingStatus(false);
        }
    };

    // API - check mandate-url
    async function _checkMandate() {
        let get = false;
        let api = 'mandate/check';
        let params = {
            create: true,
            Platform: 'mobile',
            mandate_type: selectedMandateId == 1 ? 'UPI' : 'E_MANDATE'
        };

        try {
            let response = await Service(get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response), JSON.stringify(params));
            
            if (response.status_code == 200) {
                if (response.data.mandate_url != null) {
                    navigation.navigate(props.route?.params?.authFlow ? 'webviewAuth' : "webview", {
                        type: 2,
                        url: response.data.mandate_url,
                        title: 'Create Bank Mandate for SIP',
                        navigateId: props.route?.params?.authFlow ? 'investmentSummaryAuth' : "investmentSummary",
                        isGoback: false,
                        isAuthflow: props.route?.params?.authFlow ?? false,
                        data: props.route?.params?.authFlow == true ? props.route?.params?.data : undefined,
                    });
                    setApiLoading(false);
                }
            } else {
                setApiLoading(false);
                Toast.show({ type: 'failure', text1: response.message });
                // 401 or 400
            }

        } catch (err) {

            setApiLoading(false);
        }
    };

    // API - get otp
    async function _requestOtp() {
        try {
            let response = await _get2FAOtp(type);

            if (response.status_code == 200) {
                otpRequestRef.current = true;
                setSecond(30);
                Toast.show({ type: 'success', text1: 'OTP send successfully on your device' });
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setTimeout(() => {
                setApiLoading(false);
            }, 500);
        } catch (err) {
            setApiLoading(false);
        }
    };


    // ONDC v3 - step 1 dispatcher. Creates the order + sends OTP, then opens the OTP modal.
    function _confirmInvest() {
        if (type === 'MF') {
            _confirmInvestMF();        // mf/confirm-invest -> order_id + fund_investment_id + sends OTP
        } else if (type === 'Basket') {
            _confirmInvestBasket();    // baskets/invest -> order_id + sends OTP
        } else {
            _confirmInvestGoal();      // goal/invest -> order_id + sends OTP
        }
    };

    // ONDC v3 - MF invest step 1: create FP ONDC order + send 2FA OTP. No payment URL here.
    async function _confirmInvestMF() {
        let lumpsum_amount = lumpsum ? { amount: lumpsum } : null;
        let sip_amount = sip ? {
            amount: sip,
            date: sipDate,
            tenure: tenure,
            step_sip: sipStep,
            get_first_installment: selectedItem === 1
        } : null;

        let get = false;
        let api = 'mf/confirm-invest';
        let params = {
            mf_id: fundId,
            platform: 'mobile',
            otp_type: 'MF',   // OTP flow type: "Goal" | "MF" | "Edit SIP" | "Nominee" | "Switch" | "Cancel SIP"
            type: isReInvest,  // null => initial investment || REINVEST => reinvest (lumpsum only)
        };

        if (selectedTab == 1) {
            params.lumpsum = lumpsum_amount;
        } else {
            params.sip = sip_amount;
        }

        try {
            let response = await Service(get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                setOrderId(response.data?.order_id ?? null);
                setFundInvestmentId(response.data?.fund_investment_id ?? null);
                setShowOtpModal(true);   // OTP already sent by confirm-invest; modal won't re-request
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (err) {
            setApiLoading(false);
        }
    };

    // ONDC v3 - Goal invest step 1: create order + send OTP. No payment URL here.
    async function _confirmInvestGoal() {
        let lumpsum_amount = lumpsum ? { amount: lumpsum } : null;
        let sip_amount = sip ? {
            amount: sip,
            date: sipDate,
            get_first_installment: (selectedItem === 1)
        } : null;

        let get = false;
        let api = 'goal/invest';
        let params = {
            goal_id: goalId,
            payment_type: (paymentMethod == 1) ? "NETBANKING" : "UPI",
            otp_type: 'Goal',
            lumpsum: lumpsum_amount,
            type: isReInvest,
            platform: 'mobile'
        };

        if (isReInvest == null) {   // include SIP only for initial investment
            params.sip = sip_amount;
        }

        try {
            let response = await Service(get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                setOrderId(response.data?.order_id ?? null);   // pass to goal/confirm-invest (step 2)
                setShowOtpModal(true);   // OTP already sent by goal/invest; modal won't re-request
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (error) {
            setApiLoading(false);
        }
    };

    // API - set goal
    async function _setGoalInvestment() {

        let lumpsum_amount = { amount: lumpsum ? lumpsum : null };
        let sip_amount = { amount: sip ? sip : null, date: sipDate };
        params = {
            general_data: {
                image: summaryData.icon,
                is_inflation_enabled: (summaryData.inflation === 6) ? true : false,
                name: summaryData.goal,
                tenure: tenure
            },
            goal_id: goalId,
            target_value: summaryData.target,
            lumpsum: lumpsum_amount,
            sip: sip_amount,
        }

        try {
            let response = await _setGoal(params);

            if (response.status_code == 200) {
                _investInGoal() // calling invest goal api
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }

        } catch (error) {
            Toast.show({ type: 'failure', text1: error })
            setApiLoading(false);
        }
    };

    // API - set goal
    async function _investInGoal() {
        let lumpsum_amount = lumpsum ? { amount: lumpsum } : null;
        let sip_amount = sip ? {
            amount: sip,
            date: sipDate,
            get_first_installment: (selectedItem === 1)
        } : null;
        let get = false;
        let api = 'goal/confirm-invest';   // ONDC v3 - step 2: validate OTP + place orders + payment URL
        let params = {
            goal_id: goalId,
            payment_type: (paymentMethod == 1) ? "NETBANKING" : "UPI",
            otp: investOtp,
            order_id: orderId,   // from step 1 (goal/invest)
            lumpsum: lumpsum_amount,
            type: isReInvest,// null => For initial investment  || REINVEST => For reinvesting (Only for lumpsum)
            platform: 'mobile'
        }

        if (paymentMethod == 1) {
            params.upi_method = null;
            params.upi_id = null;
        } else {
            params.upi_method = (selectedUPIApp != null) ? 'uri' : 'collect';
            params.upi_id = (selectedUPIApp != null) ? null : UPIId;
        }

        if (isReInvest == null) {   // including SIP for Normal Investment
            params.sip = sip_amount
        }

        try {
            let response = await Service(get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                setPaymentId(response.data?.payment_id);
                const upi_uri = response.data?.upi_data?.uri;
                if (response.data?.invested === true || (selectedTab == 0 && selectedItem === 2)) {
                    // SIP with no first installment - no payment needed
                    setShowOtpModal(false);
                    setOrderSuccessModalStatus(true);
                } else if (paymentMethod == 2 && params.upi_method === 'uri' && upi_uri) {
                    setShowOtpModal(false);
                    setShowUPIPaymentLoader(true);
                    if (selectedUPIApp != null) _launchUpiApp(upi_uri);
                } else if (paymentMethod == 2 && params.upi_method === 'collect') {
                    setShowOtpModal(false);
                    setShowUPIPaymentLoader(true);
                } else if (response.data?.payment_url != null && response.data?.payment_url != 'dummy-url') {
                    setShowOtpModal(false);
                    navigation.navigate("webview", {
                        type: 1,
                        url: response.data.payment_url,
                        title: 'Payment',
                        goalId: response.data.order_id,
                    });
                } else {
                    Toast.show({ type: 'failure', text1: 'Something went wrong' });
                }
                setApiLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }

        } catch (error) {
            Toast.show({ type: 'failure', text1: error })
            setApiLoading(false);
        }
    };

    // Function - launching UPI apps
    const _launchUPI = () => {
        //
    }

    // API - submit fund investment
    async function _investInMF() {
        let lumpsum_amount = lumpsum ? { amount: lumpsum } : null;
        let sip_amount = sip ? {
            amount: sip,
            date: sipDate,
            tenure: tenure,
            step_sip: sipStep,
            get_first_installment: selectedItem === 1
        } : null;

        let get = false;
        let api = 'mf/invest-new';   // ONDC v3 - step 2: validate OTP + place order + payment URL
        let params = {
            payment_type: (paymentMethod == 1) ? "NETBANKING" : "UPI",
            otp: investOtp,
            mf_id: fundId,
            order_id: orderId,                       // from step 1 (mf/confirm-invest)
            fund_investment_id: fundInvestmentId,    // from step 1 (mf/confirm-invest)
            type: isReInvest,  // null => For initial investment  || REINVEST => For reinvesting (Only for lumpsum)
            platform: 'mobile'
        }

        if (paymentMethod == 1) {
            params.upi_method = null;
            params.upi_id = null;
        } else {
            params.upi_method = (selectedUPIApp != null) ? 'uri' : 'collect';
            params.upi_id = (selectedUPIApp != null) ? null : UPIId;
        }

        if (selectedTab == 1) {
            params.lumpsum = lumpsum_amount
        } else {
            params.sip = sip_amount
        }
        try {
            let response = await Service(get, api, params, undefined, 'v3');
            console.log(api, 'response |===========> ', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                setPaymentId(response.data?.payment_id);
                const upi_uri = response.data?.upi_data?.uri;
                if (response.data?.invested === true || (selectedTab == 0 && selectedItem === 2)) {
                    // SIP with no first installment - no payment needed
                    setShowOtpModal(false);
                    setOrderSuccessModalStatus(true);
                } else if (paymentMethod == 2 && params.upi_method === 'uri' && upi_uri) {
                    setShowOtpModal(false);
                    setShowUPIPaymentLoader(true);
                    if (selectedUPIApp != null) _launchUpiApp(upi_uri);
                } else if (paymentMethod == 2 && params.upi_method === 'collect') {
                    setShowOtpModal(false);
                    setShowUPIPaymentLoader(true);
                } else if (response.data?.payment_url != null && response.data?.payment_url != 'dummy-url') {
                    setShowOtpModal(false);
                    navigation.navigate(props.route?.params?.authFlow ? 'webviewAuth' : "webview", {
                        type: 1,
                        url: response.data.payment_url,
                        title: 'Payment',
                        goalId: response.data.order_id,
                        isAuthflow: props.route?.params?.authFlow ?? false
                    });
                } else {
                    Toast.show({ type: 'failure', text1: 'Something went wrong' });
                }
                setApiLoading(false);
            } else {
                setApiLoading(false);
                Toast.show({ type: 'failure', text1: response.message });
                // 401 or 400
            }

        } catch (err) {
            setApiLoading(false);
        }
    };

    // ONDC v3 - Basket invest step 1: create order + send OTP. No payment URL here.
    async function _confirmInvestBasket() {
        // in baskets either sip or lumpsum are invested at a time, not together
        let lumpsum_amount = (lumpsum && selectedTab == 1) ? { amount: lumpsum } : null;
        let sip_amount = (sip && selectedTab == 0) ? {
            amount: sip,
            date: sipDate,
            get_first_installment: selectedItem === 1
        } : null;

        let get = false;
        let api = 'baskets/invest';
        let params = {
            goal_id: basketId,
            payment_type: (paymentMethod == 1) ? "NETBANKING" : "UPI",
            lumpsum: lumpsum_amount,
            type: isReInvest,
            platform: 'mobile'
        };

        if (isReInvest == null) {   // include SIP only for initial investment
            params.sip = sip_amount;
        }

        try {
            let response = await Service(get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response), JSON.stringify(params));

            if (response.status_code == 200) {
                setOrderId(response.data?.order_id ?? null);   // pass to baskets/confirm-invest (step 2)
                setShowOtpModal(true);   // OTP already sent by baskets/invest; modal won't re-request
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            }
            setApiLoading(false);
        } catch (err) {
            setApiLoading(false);
        }
    };

    // ONDC v3 - Basket invest step 2: validate OTP + place orders + payment URL
    async function _investInBasket() {
        // in baskets either sip or lumpsum are invested at a time, not together

        let lumpsum_amount = (lumpsum && selectedTab == 1) ? { amount: lumpsum } : null;
        let sip_amount = (sip && selectedTab == 0) ? {
            amount: sip,
            date: sipDate,
            get_first_installment: selectedItem === 1
        } : null;

        let get = false;
        let api = 'baskets/confirm-invest';
        let params = {
            payment_type: (paymentMethod == 1) ? "NETBANKING" : "UPI",
            otp: investOtp,
            basket_id: basketId,
            order_id: orderId,   // from step 1 (baskets/invest)
            lumpsum: lumpsum_amount,
            sip: sip_amount,
            type: isReInvest,  // null => For initial investment  || REINVEST => For reinvesting (Only for lumpsum)
            platform: 'mobile'
        }

        if (paymentMethod == 1) {
            params.upi_method = null;
            params.upi_id = null;
        } else {
            params.upi_method = (selectedUPIApp != null) ? 'uri' : 'collect';
            params.upi_id = (selectedUPIApp != null) ? null : UPIId;
        }

        if (isReInvest == null) {   // including SIP for Normal Investment
            params.sip = sip_amount
        }

        try {
            let response = await Service(get, api, params, undefined, 'v3');
            console.log(api, 'response |', JSON.stringify(response), JSON.stringify(params), selectedTab, selectedItem);

            if (response.status_code == 200) {
                setPaymentId(response.data?.payment_id);
                const upi_uri = response.data?.upi_data?.uri;
                if (response.data?.invested === true || (selectedTab == 0 && selectedItem === 2)) {
                    // SIP with no first installment - no payment needed
                    setShowOtpModal(false);
                    setOrderSuccessModalStatus(true);
                } else if (paymentMethod == 2 && params.upi_method === 'uri' && upi_uri) {
                    setShowOtpModal(false);
                    setShowUPIPaymentLoader(true);
                    if (selectedUPIApp != null) _launchUpiApp(upi_uri);
                } else if (paymentMethod == 2 && params.upi_method === 'collect') {
                    setShowOtpModal(false);
                    setShowUPIPaymentLoader(true);
                } else if (response.data?.payment_url != null && response.data?.payment_url != 'dummy-url') {
                    setShowOtpModal(false);
                    navigation.navigate("webview", {
                        type: 1,
                        url: response.data.payment_url,
                        title: 'Payment',
                        goalId: response.data.order_id,
                    });
                } else {
                    Toast.show({ type: 'failure', text1: 'Something went wrong' });
                }
                setApiLoading(false);
            } else {
                setApiLoading(false);
                Toast.show({ type: 'failure', text1: response.message });
                // 401 or 400
            }

        } catch (err) {
            setApiLoading(false);
        }
    };

    // INLINE - COMPONENT payment type card
    function PaymentTypeCard(props) {
        let item = props.data;

        return (
            <View>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginHorizontal16, Styles.paddingVertical16, (props.lastItem) ? null : [Styles.borderBottomWidth1, Styles.borderColorLightGrey]]}
                    key={props.index}
                    onPress={() => _handlePaymentMethod(item)}>


                    {   // net banking
                        (item.slug == 'NETBANKING') &&
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.height44]}>
                            <View style={[Styles.backgroundColorSoftPeach, Styles.heightWidth44, Styles.center, Styles.borderRadius8]}>
                                <Image style={[Styles.heightWidth24]}
                                    resizeMode={'contain'}
                                    source={require('../../../Assets/images/net_banking.png')}
                                    defaultSource={require('../../../Assets/images/net_banking.png')} />
                            </View>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack, Styles.marginLeft8]}>
                                Net banking
                            </Text>
                        </View>
                    }

                    {   // UPI
                        (item.slug == 'UPI') &&
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.height44]}>
                            <View style={[Styles.backgroundColorSoftPeach, Styles.heightWidth44, Styles.center, Styles.borderRadius8]}>
                                <Image style={[Styles.heightWidth34]}
                                    resizeMode={'contain'}
                                    source={require('../../../Assets/images/upi_payment_icon.png')}
                                    defaultSource={require('../../../Assets/images/upi_payment_icon.png')} />
                            </View>
                            <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorBlack, Styles.marginLeft8]}>
                                UPI
                            </Text>
                        </View >

                    }
                    {/* selection icon */}
                    <Icon name={(paymentMethod == item.id) ? 'active-radio' : 'radio'}
                        color={(paymentMethod == item.id) ? COLORS.BLUE : COLORS.LITE_GREY}
                        size={CONSTANTS.Width24} />
                </TouchableOpacity>
            </View>


        )
    };

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={'Start investment'} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                {
                    (pageLoading) ?
                        <View style={[Styles.flexGrowOne, Styles.center]}>
                            {/* <ActivityIndicator color={COLORS.BLUE}
                                size={CONSTANTS.Width24} /> */}
                            <IFSHIndicator type={2} />
                        </View>
                        :
                        <Fragment>
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                showsVerticalScrollIndicator={false}>

                                {/* investment card */}
                                {
                                    (props.route.params?.authFlow == true) ? (
                                        <View style={[Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, Styles.marginBottom16, Styles.marginHorizontal16, { borderColor: '#BFD8FE', backgroundColor: '#EFF5FF' }]}>
                                            <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween]}>
                                                <View style={[Styles.rowCenter, Styles.paddingBottom8, Styles.borderBottomWidth1, { borderBottomColor: '#BFD8FE' }]}>
                                                    <Image source={{ uri: props.route.params?.data?.image }}
                                                        resizeMode={'contain'}
                                                        style={[Styles.heightWidth32]} />

                                                    <View style={[Styles.marginLeft8, { width: '82%' }]}>
                                                        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}
                                                            numberOfLines={1}
                                                            ellipsizeMode={'tail'}>
                                                            {props.route.params?.data?.scheme_name}
                                                        </Text>

                                                        <View style={[Styles.rowCenter]}>
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                {props.route.params?.data?.asset_category}
                                                            </Text>
                                                            <View style={[Styles.height2, Styles.borderRadius10, Styles.marginHorizontal4, { width: CONSTANTS.Width2, backgroundColor: '#93B5E9' }]} />
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                {props.route.params?.data?.option_name}
                                                            </Text>
                                                        </View>
                                                    </View>

                                                    <Icon name={'chevron-down'}
                                                        size={CONSTANTS.Width16}
                                                        color={COLORS.BLUE}
                                                        style={Styles.transForm270} />
                                                </View>
                                            </View>

                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop12]}>
                                                <View>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                        Last 3Y
                                                    </Text>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                        {props.route.params?.data?.returns?.returns_percentage_text}
                                                    </Text>
                                                </View>

                                                <View>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                        Min invest
                                                    </Text>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                        {selectedTab == 0 ? summaryData?.min_investment?.sip : summaryData?.min_investment?.lumpsum}
                                                    </Text>
                                                </View>

                                                <View>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize8, Styles.lineHeight12, Styles.marginBottom6, { color: '#151515' }]}>
                                                        Fund size
                                                    </Text>
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                        {props.route.params?.data?.fund_size}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                    ) : (
                                        <View style={[Styles.paddingTop4, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                            <View style={[Styles.backgroundColorSkyBlue, Styles.borderRadius16]}>
                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16, (type == 'Goal' || type === 'Basket') && Styles.paddingBottom16]}>

                                                    <View style={[Styles.heightWidth48, Styles.borderRadius10, Styles.backgroundColorWhite, Styles.center]}>
                                                        <Image source={{ uri: (type == 'MF') ? summaryData.image : (type == 'Goal') ? summaryData.icon : summaryData.icon }}
                                                            style={[Styles.heightWidth34]}
                                                            resizeMode='contain' />
                                                    </View>

                                                    <View style={[Styles.flexOne, Styles.paddingLeft14, Styles.paddingRight16]}>
                                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.alignItemsCenter]}>
                                                            {(type == 'MF') ? summaryData.name : (type == 'Goal') ? "Life Goal : " + summaryData.goal : summaryData.basket}
                                                        </Text>
                                                    </View>
                                                </View>

                                                {
                                                    (type == 'MF') &&
                                                    <View style={[Styles.row, Styles.paddingTop8, Styles.paddingBottom14, Styles.paddingLeft70]}>
                                                        {
                                                            (summaryData.option_name != null) &&
                                                            <View style={[Styles.marginRight8]}>
                                                                <Chip name={summaryData.option_name}
                                                                    disabled={true} />
                                                            </View>
                                                        }
                                                        {
                                                            (summaryData.scheme_category != null) &&
                                                            <View>
                                                                <Chip name={summaryData.scheme_category}
                                                                    disabled={true} />
                                                            </View>
                                                        }

                                                    </View>
                                                }

                                            </View>
                                        </View>
                                    )
                                }

                                {/* custom tab bar */}
                                <CustomTabV2 data={(type === 'Basket' && summaryData.lumpsum_enabled == false && (isReInvest == null || isReInvest != null)) ? BASKET_SIP : (type === 'Basket' && summaryData.sip_enabled == false && (isReInvest == null || isReInvest != null)) ? REINVEST_TAB_DATA : ((type == 'MF' && (isReInvest == null || isReInvest != null)) || (type == 'Goal' && isReInvest == null) || (type == 'Basket' && isReInvest == null)) ? TAB_DATA : REINVEST_TAB_DATA}
                                    selectedTab={selectedTab}
                                    onPress={_handleSelectTab} />

                                {/* sip card */}
                                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingBottom16, Styles.marginHorizontal16]}>

                                    {/* sip/lumpsum input */}
                                    <View style={[Styles.marginTop8, Styles.paddingHorizontal16]}>
                                        {
                                            (selectedTab == 0) ? // SIP
                                                <AmountTextInput id={'sip'}
                                                    isV2={true}
                                                    labelBGColor={COLORS.WHITE_SMOKE}
                                                    type={1}
                                                    label={'SIP amount'}
                                                    placeHolder={String(minSipValue)}
                                                    value={sip}
                                                    error={sipError}
                                                    focusId={focusId}
                                                    inputRef={sipRef}
                                                    keyboardType={'number-pad'}
                                                    maxLength={8}
                                                    returnKeyType={'done'}
                                                    onFocus={() => _onFocusAnimation('sip')}
                                                    onEndEditing={() => _onBlurAnimation()}
                                                    onChangeText={(value) => {
                                                        setSip(value);
                                                    }} />
                                                :   // lumpsum
                                                <AmountTextInput id={'lumpsum'}
                                                    type={1}
                                                    isV2={true}
                                                    labelBGColor={COLORS.WHITE_SMOKE}
                                                    label={'Lumpsum amount'}
                                                    placeHolder={String(minLumpsumValue)}
                                                    value={lumpsum}
                                                    error={lumpsumError}
                                                    focusId={focusId}
                                                    inputRef={lumpsumRef}
                                                    keyboardType={'number-pad'}
                                                    maxLength={8}
                                                    returnKeyType={'done'}
                                                    onFocus={() => _onFocusAnimation('lumpsum')}
                                                    onEndEditing={() => _onBlurAnimation()}
                                                    onChangeText={(value) => {
                                                        setLumpsum(value);
                                                    }} />
                                        }
                                    </View>

                                    {/* amount chip */}
                                    <AmountChip
                                        onSelectAmount={_handleAmount} />

                                    {/* sip calender */}
                                    {
                                        (selectedTab == 0) &&
                                        <View style={[Styles.alignItemsCenter]}>
                                            <TouchableOpacity
                                                activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={_handleSipCalender}
                                                style={[Styles.row, Styles.paddingHorizontal16, Styles.paddingVertical4, Styles.backgroundColorPeriwinkle, Styles.borderRadius24, Styles.center]}>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight24, Styles.colorBlack]}>
                                                    SIP date {sipDate}{suffixes} of every month
                                                </Text>
                                                <Icon name={'calendar'}
                                                    size={CONSTANTS.Width24}
                                                    color={COLORS.BLACK}
                                                    style={[Styles.marginLeft8]} />
                                            </TouchableOpacity>
                                        </View>

                                    }

                                    {/* radio group */}
                                    {(selectedTab == 0) &&
                                        <RadioGroup data={RADIO_DATA}
                                            label={"Would you like to proceed with the first instalment at this time?"}
                                            selectedItem={selectedItem}
                                            onSelectItem={_handleSelectItem} />
                                    }
                                </View>

                                {
                                    (selectedTab == 0 && mandate === false) && (
                                        <View style={[Styles.marginTop16]}>
                                            <SectionTitle title={'Manage Mandate'} />

                                            {
                                                MANDATES_DATA.map((item, index) => {
                                                    return (
                                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                            style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginHorizontal16, Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, { borderColor: '#BFD8FE' }, index == 0 && [Styles.marginBottom16]]}
                                                            onPress={() => setSelectedMandateId(item.id)}>
                                                            <View style={[Styles.rowCenter]}>
                                                                <View style={[Styles.heightWidth32, Styles.center, Styles.borderRadius8, { backgroundColor: '#EFF5FF' }]}>
                                                                    <Image source={item.icon}
                                                                        resizeMode={'contain'}
                                                                        style={[Styles.heightWidth24]} />
                                                                </View>

                                                                <View style={[Styles.marginLeft8]}>
                                                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginBottom4]}>
                                                                        {item.name}
                                                                    </Text>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                        {item.caption}
                                                                    </Text>
                                                                </View>
                                                            </View>

                                                            <Icon name={(item.id == selectedMandateId) ? 'active-radio' : 'radio'}
                                                                color={(item.id == selectedMandateId) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                                                size={CONSTANTS.Width18} />
                                                        </TouchableOpacity>
                                                    )
                                                })
                                            }
                                        </View>
                                    )
                                }

                                {
                                    (selectedTab == 1 || (selectedTab == 0 && selectedItem == 1)) &&
                                    <View>
                                        {/* payment type card */}
                                        {
                                            (mandate && selectedTab == 0 && paymentMethodList || selectedTab == 1 && paymentMethodList) &&
                                            <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                <SectionTitle title={'Payment methods'} />

                                                <View style={[Styles.paddingHorizontal16]}>
                                                    {
                                                        (isUPIEnabled) && (
                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                onPress={() => setPaymentMethod(2)}
                                                                style={[Styles.padding16, Styles.borderRadius16, Styles.borderWidth2, { borderColor: '#BFD8FE' }]}>
                                                                <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                                                    <View>
                                                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, { color: '#040035' }]}>
                                                                            Using UPI
                                                                        </Text>

                                                                        {
                                                                            (UPIData?.length > 0) && (
                                                                                <View style={[Styles.rowCenter, Styles.marginTop4]}>
                                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, { color: '#414141' }, Styles.marginRight4]}>
                                                                                        Pay using
                                                                                    </Text>

                                                                                    {
                                                                                        UPIData.map((item, index) => {
                                                                                            if (!item.icon) return null;
                                                                                            return (
                                                                                                <Image source={item.icon}
                                                                                                    key={index}
                                                                                                    resizeMode={'contain'}
                                                                                                    style={[Styles.heightWidth16]} />
                                                                                            )
                                                                                        })
                                                                                    }

                                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, { color: '#414141' }, Styles.marginLeft4]}>
                                                                                        +others
                                                                                    </Text>
                                                                                </View>
                                                                            )
                                                                        }
                                                                    </View>

                                                                    <Icon name={(paymentMethod == 2) ? 'active-radio' : 'radio'}
                                                                        color={(paymentMethod == 2) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                                                        size={CONSTANTS.Width18} />
                                                                </View>

                                                                {
                                                                    (paymentMethod == 2) && (
                                                                        <View style={[Styles.marginTop16]}>
                                                                            <View style={[Styles.rowCenter]}>
                                                                                {
                                                                                    UPIData.map((item, index) => {
                                                                                        if (!item.icon) return null;
                                                                                        let is_selected = item?.package == selectedUPIApp;
                                                                                        return (
                                                                                            <TouchableOpacity key={index}
                                                                                                disabled={is_selected}
                                                                                                style={[Styles.width89, Styles.height48, Styles.center, Styles.borderRadius12, Styles.borderWidth2, Styles.marginRight16, { borderColor: '#D7D7D7' }]}
                                                                                                onPress={() => _handleUpi(item?.package, 'uri')}>
                                                                                                <Image source={item.icon}
                                                                                                    resizeMode={'contain'}
                                                                                                    style={[Styles.heightWidth40]} />

                                                                                                <Icon name={(is_selected) ? 'active-radio' : 'radio'}
                                                                                                    color={(is_selected) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                                                                                    size={CONSTANTS.Width18}
                                                                                                    style={[Styles.position, Styles.right4, Styles.top4]} />
                                                                                            </TouchableOpacity>
                                                                                        )
                                                                                    })
                                                                                }
                                                                            </View>

                                                                            {
                                                                                UPIData?.length > 0 && (
                                                                                    <View style={[Styles.rowCenter, Styles.marginVertical8]}>
                                                                                        <LinearGradient colors={['#FFFFFF', '#E4E4FF']}
                                                                                            useAngle={true}
                                                                                            style={[Styles.marginRight11, Styles.flexOne, Styles.height2]} />

                                                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight21, Styles.colorDune]}>
                                                                                            Or
                                                                                        </Text>
                                                                                        <LinearGradient colors={['#E4E4FF', '#FFFFFF']}
                                                                                            useAngle={true}
                                                                                            style={[Styles.marginLeft12, Styles.flexOne, Styles.height2]} />
                                                                                    </View>
                                                                                )
                                                                            }

                                                                            <CustomInputV2 id={'upi'}
                                                                                label={`Enter UPI ID`}
                                                                                placeholder={''}
                                                                                value={UPIId}
                                                                                autoCapitalize='words'
                                                                                focusId={focusId}
                                                                                editable={true}
                                                                                inputRef={UPIIdRef}
                                                                                placeholderTextColor={COLORS.LAVENDER_GREY}
                                                                                returnKeyType={'done'}
                                                                                keyboardType={'default'}
                                                                                secureTextEntry={false}
                                                                                autoCompleteType={'off'}
                                                                                selectionColor={COLORS.GREY}
                                                                                hideError={true}
                                                                                onFocus={() => setFocusId('upi')}
                                                                                onEndEditing={() => setFocusId('')}
                                                                                onSubmitEditing={() => { UPIIdRef.current?.blur() }}
                                                                                onChangeText={value => {
                                                                                    setUPIId(value);
                                                                                }} />
                                                                        </View>
                                                                    )
                                                                }
                                                            </TouchableOpacity>
                                                        )
                                                    }

                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => setPaymentMethod(1)}
                                                        style={[Styles.padding16, Styles.rowCenter, Styles.spaceBetween, Styles.borderRadius16, Styles.borderWidth2, { borderColor: '#BFD8FE' }, Styles.marginTop16]}>
                                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, { color: '#040035' }]}>
                                                            Net banking
                                                        </Text>
                                                        <Icon name={(paymentMethod == 1) ? 'active-radio' : 'radio'}
                                                            color={(paymentMethod == 1) ? COLORS.BLUE : COLORS.LITE_LIGHT_GREY}
                                                            size={CONSTANTS.Width18} />
                                                    </TouchableOpacity>
                                                </View>

                                                {/* <View style={[Styles.marginHorizontal16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                                                    {paymentMethodList.map((item, index) => (
                                                        <PaymentTypeCard data={item}
                                                            index={index}
                                                            lastItem={paymentMethodList.length - 1 == index} />
                                                    ))}
                                                </View> */}
                                            </View>
                                        }

                                        {
                                            (payingViaBank != null) && (
                                                <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                                    <SectionTitle title={'Paying via'} />

                                                    <View style={[Styles.marginHorizontal16, Styles.padding12, Styles.borderRadius16, Styles.borderWidth2, { borderColor: '#BFD8FE' }]}>
                                                        <View style={[Styles.rowCenter]}>
                                                            {/* <Image source={require('../../../Assets/images/birla.png')}
                                                        resizeMode={'contain'}
                                                        style={[Styles.heightWidth32, Styles.borderRadius8]} /> */}

                                                            <View style={[]}>
                                                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginBottom4]}>
                                                                    {payingViaBank?.bank_name}
                                                                </Text>
                                                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, { color: '#151515' }]}>
                                                                    {_maskNumber(payingViaBank?.account_number)}
                                                                </Text>
                                                            </View>
                                                        </View>

                                                        <View style={[Styles.padding8, Styles.borderRadius8, Styles.row, Styles.alignItemsFlexStart, Styles.marginTop12, { backgroundColor: '#F8F9FF' }]}>
                                                            <Icon name={'info-circle'}
                                                                size={CONSTANTS.Width16}
                                                                color={'#151515'}
                                                                style={[Styles.marginRight4]} />

                                                            <Text style={[Styles.poppinsRegular, Styles.flexOne, Styles.fontSize8, Styles.lineHeight10, { color: '#000000' }]}>
                                                                To change your primary bank, open Menu → Manage Bank and add or select a new primary bank.
                                                            </Text>
                                                        </View>
                                                    </View>
                                                </View>
                                            )
                                        }
                                    </View>
                                }

                                {
                                    ((mandate == false && selectedTab == 0 || (selectedTab == 1))) &&
                                    <Fragment>
                                        {/* information card */}
                                        {
                                            (selectedTab == 0) &&
                                            <View style={[Styles.width328, Styles.backgroundColorButteryWhite, Styles.borderRadius16,
                                            Styles.marginHorizontal16, Styles.paddingTop16, Styles.paddingBottom8, Styles.paddingLeft16, Styles.marginTop24, Styles.marginBottom24]}>
                                                <View style={[Styles.row]}>
                                                    <Icon name={'info-circle'}
                                                        size={CONSTANTS.Width20}
                                                        color={COLORS.DARK_YELLOW} />
                                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight19, Styles.colorDarkYellow, Styles.marginBottom16, Styles.marginLeft8]}>
                                                        Information
                                                    </Text>
                                                </View>
                                                <View>
                                                    <FlatList data={INFORMATION_DATA}
                                                        bounces={false}
                                                        keyboardShouldPersistTaps={'always'}
                                                        showsVerticalScrollIndicator={false}
                                                        showsHorizontalScrollIndicator={false}
                                                        horizontal={false}
                                                        overScrollMode={'never'}
                                                        keyExtractor={(item, i) => `key-${i}`}
                                                        renderItem={({ item }) => {
                                                            return (
                                                                <View style={[Styles.row, Styles.width291, Styles.marginBottom8]}>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorLightBlack]}>
                                                                        {item.id}.
                                                                    </Text>
                                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorLightBlack, Styles.marginLeft2]}>
                                                                        {item.description}
                                                                    </Text>
                                                                </View>
                                                            )
                                                        }} />
                                                </View>
                                            </View>
                                        }
                                    </Fragment>
                                }
                            </ScrollView>

                            <View style={[Styles.paddingHorizontal16, Styles.marginBottom16, Styles.paddingTop8]}>
                                <PrimaryButton label={(mandate === false && selectedTab == 0) ? "Create Mandate"
                                    : (isReInvest == null && (type === 'Goal' || type === 'Basket')) ? "Request OTP"
                                        : (selectedTab == 1) ? "Invest lumpsum"
                                            : "Invest SIP"
                                }
                                    loading={apiLoading}
                                    onPress={() => _handleMandate()} />
                            </View>
                        </Fragment>
                }

                {/* sip calender modal */}
                {
                    (sipCalendarVisible) &&
                    <SIPDatesModal show={sipCalendarVisible}
                        datesAllowed={sipDatesAllowed}
                        defaultDate={sipDate}
                        isEdit={false}
                        onClose={() => setSipCalendarVisible(false)}
                        onSelectDate={_handleDatePicker} />
                }

                {/* payment status modal */}
                {
                    (showOrderSuccessModal) &&
                    <OrderStatusModal type={paymentStatus == null ? 6 : paymentStatus == true ? 1 : 2}
                        show={showOrderSuccessModal}
                        date={sipDate}
                        suffixe={suffixes}
                        isAuthflow={props.route.params?.isAuthflow ?? false}
                        message={(paymentStatus === false && upiPaymentFailedReason.trim().length > 0) && upiPaymentFailedReason}
                        onClose={_handelSuccessModal} />
                }

            </KeyboardAvoidingView >

            {
                (showOtpModal) &&
                <VerifyOTPModal show={showOtpModal}
                    type={type}
                    skipOtpRequest={true}
                    onResend={_confirmInvest}
                    isAuthflow={props.route?.params?.authFlow ?? false}
                    loadingStatus={apiLoading}
                    onClose={() => _handleCloseOtpModal(false)}
                    onPress={_handleInvestOtpModal}
                />
            }

            {
                (showUPIPaymentLoader) && (
                    <UpiPaymentLoaderModal visible={showUPIPaymentLoader}
                        paymentId={paymentId}
                        navToSupport={_handleNavToSupport}
                        onFailed={_handleOnFailedUpi}
                        onSuccess={() => _handleOnSuccessUpi()}
                        onClose={() => setShowUPIPaymentLoader(false)} />
                )
            }
        </SafeAreaView >
    )
}

