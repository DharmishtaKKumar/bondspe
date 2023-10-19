
/*
    File: fund-summary.js
    Description:  fund summary screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useEffect, useRef, Fragment } from 'react';
import { View, FlatList, SafeAreaView, Image, Text, KeyboardAvoidingView, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';

// manual import
import { Service } from '../../../Service';
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader, CustomTab } from "../../Components/Header";
import { Statusbar } from '../../Components/Banner';
import { RadioGroup, AmountTextInput, OTPInput, SectionTitle } from '../../Components/FormElement';
import { AmountChip, Chip } from '../../Components/Chip';
import { PrimaryButton } from '../../Components/Button';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { SIPDatesModal, OrderStatusModal } from '../../Components/Modal';

// tab bar data 
const TAB_DATA = [
    { id: 0, label: 'SIP' },
    { id: 1, label: 'Lumpsum' },
];

// radio button data
const RADIO_DATA = [
    {
        id: 1,
        label: 'Yes'
    },
    {
        id: 2,
        label: 'No'
    }
]

// information data

const INFORMATION_DATA = [
    {
        id: 1,
        description: "For first SIP order, a mandate will be created automate monthly recurring transactions."
    },
    {
        id: 2,
        description: "The mandate is for Rs. 5 lakhs, which will be used for future rebalancing and other SIP."
    },
    {
        id: 3,
        description: " We won't deduct any extra money other than the SIP order amount using the mandate."
    },
    {
        id: 4,
        description: "Once the mandate has been created, you can proceed with the first installment."
    },
]

const SIP_DATES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];



export default function FundSummary(props) {


    // useRef variable
    const sipRef = useRef();

    const navigation = useNavigation();
    const  isFocused= useIsFocused();

    // useState variable
    const [pageLoading, setPageLoadingStatus] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    
    const [selectedTab, setSelectedTab] = useState(0);
    const [sip, setSip] = useState(0);
    const [lumpsum, setLumpsum] = useState(0);
    const [focusId, setFocusId] = useState('');
    const [sipError, setSipError] = useState('');
    const [selectedItem, setSelectedItem] = useState(1);
    const [sipDatesAllowed, setSipDatesAllowed] = useState(SIP_DATES);
    const [sipDate, setSipDate] = useState(1);
    const [suffixes, setSuffixes] = useState('');
    const [sipCalendarVisible, setSipCalendarVisible] = useState(false);
    const [mandate, setMandate] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [invalidOtp, setInvalidOtp] = useState(false);
    const [second, setSecond] = useState(0);
    const [resend, setResend] = useState(null);
    const [showModal, setShoModal] = useState(false);

    const [summaryData, setSummaryData] = useState({});
    const [fundId, setFundId] = useState(props.route.params.mf_id);


    // Callback  - initial_callback on screen_focused
    useEffect(() => {
        const subscribe = navigation.addListener('focus', () => {
            setPageLoadingStatus(true);
            _getSummary(fundId);
        })
        return subscribe;
    }, [isFocused]);


    useEffect(() => {
        _setSuffixesDate();
    }, [sipDate]);

console.log("fundId || ", fundId);
    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };
    // handle select tab 
    function _handleSelectTab(id) {
        setSelectedTab(id);
        setSip(0);
        setLumpsum(0);
        if (id == 1) {
            setShoModal(true);
        }
    }

    // handle amount selection
    function _handleAmount(amount) {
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

    // handle mandate
    function _handleMandate() {
        setMandate(true);
    }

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
        console.log('sip data ::=>', date);
        setSipDate(date.toString());
        setSipCalendarVisible(false);
    }

    // handle sip calender

    function _handleSipCalender() {
        setSipCalendarVisible(true);
        console.log('sip calender working');

    }


    // handle update OTP
    const _handleUpdateOtp = (status, data) => {
        setOtpError('');
        if (status) {
            setOtp(data);
        }

    }

    // Set timer
    useEffect(() => {
        if (second > 0) {
            setTimeout(() => setSecond(second - 1), 1000);
        } else {
            setResend('');
        }
    }, [second]);

    // handle resend otp
    function _handleResendOtp() {
        setResend('RESEND');
        setSecond(30);
    }

    // handle order modal
    function _handelOrderModal() {
        setShoModal(false);
    };

    // get fund performance
    async function _getSummary(id) {
        setPageLoadingStatus(true);
        let is_get = false;
        let api = 'mf/summary';
        let params = {
            mf_id: fundId,
            type: null          // 'REINVEST' For reinvest : 'null'  
        }

        try {
            setPageLoadingStatus(true);
            let response = await Service(is_get, api, params);
            console.log('fund summary data ||||||',  JSON.stringify(response));
            if (response.status_code == 200) {
                let data= response.data;

                setSummaryData(data);
                setMandate(data.mandate_status);


            }

            setPageLoadingStatus(false);
        } catch (error) {
            setPageLoadingStatus(false);
            console.log('api error', error);
        }

    }

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                label={"Start investment"} />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>
                    {
                        (pageLoading) ? 
                            <View style={[Styles.flexGrowOne, Styles.center]}>
                                <ActivityIndicator color={COLORS.BLUE}
                                    size={CONSTANTS.Width24} />
                            </View>
                        :
                            <ScrollView bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                contentContainerStyle={Styles.flexGrowOne}
                                showsVerticalScrollIndicator={false}>

                                {/* fund card */}
                                <View style={[Styles.paddingTop4, Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                    <View style={[Styles.backgroundColorSkyBlue, Styles.borderRadius16]}>
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop16, Styles.paddingLeft16]}>

                                            {/* image */}
                                            <Image source={{uri: summaryData.image}}
                                                style={[Styles.heightWidth48, Styles.alignSelfFlexStart]}
                                                resizeMode='contain' />

                                            <View style={[Styles.paddingLeft14, Styles.flexOne]}>
                                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack, Styles.alignItemsCenter]}>
                                                    {summaryData.name}
                                                </Text>
                                            </View>
                                        </View>

                                        <View style={[Styles.row, Styles.paddingTop8, Styles.paddingBottom14, Styles.paddingLeft70]}>
                                            <Chip
                                                name={'Equity'}
                                                disabled={true} />
                                            <View style={[Styles.marginLeft8]}>
                                                <Chip
                                                    name={'Small cap'}
                                                    disabled={true} />
                                            </View>
                                        </View>
                                    </View>
                                </View>

                                {/* sip card */}
                                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingBottom16, Styles.marginHorizontal16]}>
                                    {/* custom tab bar */}
                                    <CustomTab data={TAB_DATA}
                                        selectedTab={selectedTab}
                                        onPress={_handleSelectTab} />

                                    <View style={[Styles.marginTop24, Styles.paddingHorizontal16]}>
                                        {/* sip input */}
                                        <AmountTextInput id={(selectedTab == 0) ? 'sip' : 'lumpsum'}
                                            type ={1}
                                            label={(selectedTab == 0) ? 'SIP amount' : 'Lumpsum amount'}
                                            placeHolder={'0'}
                                            value={(selectedTab == 0) ? sip : lumpsum}
                                            error={sipError}
                                            focusId={focusId}
                                            inputRef={sipRef}
                                            keyboardType={'number-pad'}
                                            maxLength={7}
                                            returnKeyType={'done'}
                                            onFocus={() => _onFocusAnimation((selectedTab == 0) ? 'sip' : 'lumpsum')}
                                            onEndEditing={() => _onBlurAnimation()}
                                            onChangeText={(value) => {
                                                if (selectedTab == 0) {
                                                    setSip(value);
                                                } else {
                                                    setLumpsum(value);
                                                }
                                            }} />
                                    </View>

                                    {/* amount chip */}
                                    <AmountChip
                                        onSelectAmount={_handleAmount} />

                                    {
                                        (selectedTab == 0) &&
                                        <View style={[Styles.alignItemsCenter]}>
                                            <TouchableOpacity
                                                activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={_handleSipCalender}
                                                style={[Styles.row, Styles.paddingHorizontal16, Styles.paddingVertical4, Styles.backgroundColorPeriwinkle, Styles.borderRadius24, Styles.center]}>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                    SIP date {sipDate}{suffixes} of every month
                                                </Text>
                                                <Icon name={'child-arrow'}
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
                                    (mandate || selectedTab == 1) ?
                                        <View style={[Styles.marginTop16, Styles.marginBottom16]}>
                                            <SectionTitle title={'Purchase confirmation OTP'} />
                                            <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingBottom16, Styles.marginHorizontal16]}>
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight19, Styles.colorLightBlack, Styles.padding16]}>
                                                    An OTP has been sent to your registered mobile number.{' '}
                                                    <Text style={[Styles.poppinsSemiBold, Styles.colorBlue]}>
                                                        +91 7558 667 667
                                                    </Text>
                                                </Text>
                                                <OTPInput
                                                    label={"Enter your OTP *"}
                                                    error={otpError}
                                                    pinInvalid={invalidOtp}
                                                    onChangeOTP={_handleUpdateOtp} />

                                                {/* Resend otp timer */}
                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.marginBottom8]}>
                                                    {
                                                        (second > 0) ?
                                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack]}>
                                                                Time remaining {second} {(second > 1) ? 'seconds' : 'second'}
                                                            </Text>
                                                            :
                                                            <View />
                                                    }
                                                    <TouchableOpacity onPress={_handleResendOtp} activeOpacity={CONSTANTS.activeOpacity}>
                                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue, Styles.underLine]}>
                                                            Re-send OTP
                                                        </Text>
                                                    </TouchableOpacity>
                                                </View>

                                                <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.paddingHorizontal16, Styles.colorLiteLightGrey]}>
                                                    *In accordance with regulatory, 2FA verification is required in order to create an order.
                                                </Text>
                                            </View>
                                            {
                                                (selectedTab == 0) &&
                                                <View style={[Styles.row, Styles.marginHorizontal16, Styles.paddingHorizontal16, Styles.paddingVertical8, Styles.borderRadius16, Styles.backgroundColorYellowWishGreen, Styles.marginTop16]}>
                                                    <Icon name={"verify"}
                                                        size={CONSTANTS.Width21}
                                                        color={COLORS.DARK_MINT_GREEN} />
                                                    <Text style={[Styles.flexOne, Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkMintGreen, Styles.paddingLeft8,]}>
                                                        Your mandate has been successfully created. Now, you can proceed with the {`\n`}first instalment
                                                    </Text>
                                                </View>
                                            }

                                        </View>

                                        :
                                        <Fragment>
                                            {/* information card */}
                                            <View style={[Styles.width328, Styles.backgroundColorButteryWhite, Styles.borderRadius16,
                                            Styles.marginHorizontal16, Styles.paddingTop16, Styles.paddingBottom8, Styles.paddingLeft16, Styles.marginTop24]}>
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
                                        </Fragment>
                                }

                                {/* mandate button or invest now button */}

                                < View style={[Styles.paddingHorizontal16, Styles.marginVertical32]}>
                                    <PrimaryButton label={(mandate == false) ? "Create mandate" : selectedTab == 1 ? "Invest lumpsum" : "Invest SIP"}
                                        // label={(mandate || selectedTab == 1) ? "Invest now" : "Create mandate"}
                                        loading={apiLoading}
                                        // isDisabled={((selectedTab == 0 && sip <= 0) || (selectedTab == 1 && lumpsum <= 0))}
                                        onPress={() => _handleMandate()} />
                                </View>


                            </ScrollView>
                    }

                {/* sip calender modal */}
                <SIPDatesModal show={sipCalendarVisible}
                    data={SIP_DATES}
                    datesAllowed={sipDatesAllowed}
                    defaultDate={sipDate}
                    onClose={() => setSipCalendarVisible(false)}
                    onSelectDate={_handleDatePicker} />

                {/* order status modal */}
                {
                    (showModal) &&
                    <OrderStatusModal
                        type={1}
                        show={showModal}
                        onClose={_handelOrderModal} />
                }

            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}

