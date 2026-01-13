/* 
    File: calculator.js
    Description: card component for calculator
    Author URI : https://evoqins.com
    Integration: @react-navigation/native
    Version: V1.1
*/

import React, { useRef, useState, useEffect, Fragment, memo } from "react";
import { View, Text, TextInput, Image } from "react-native";
import { useNavigation } from '@react-navigation/native';

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { AmountTextInput, CustomerSlider, SectionTitle } from "../FormElement";
import { CustomTab, CustomTabV2 } from "../Header";
import { PrimaryButton } from "../Button";
import { _amountInWords, _formatToRupees } from "../../../Helper/converter";
import Toast from "react-native-toast-message";

// tab bar data 
const TAB_DATA = [
    { id: 0, label: 'SIP' },
    { id: 1, label: 'Lumpsum' },
];

export default memo(Calculator);
function Calculator(props) {

    // navigation variable
    const navigation = useNavigation();

    // useRef variables
    const selectTabRef = useRef(0);

    // useState variables
    const [focusId, setFocusId] = useState('');
    const [sip, setSip] = useState('');
    const [sipTenure, setSipTenure] = useState(15);
    const [lumpsum, setLumpsum] = useState('');
    const [lumpsumTenure, setLumpsumTenure] = useState(15);
    const [sipReturnRate, setSipReturnRate] = useState(14.5);
    const [returnsPercentage, setReturnsPercentage] = useState(props.returnsPercent);
    const [returnYr, setReturnYr] = useState(props.returnYrData);
    const [lumpsumReturnRate, setLumpsumReturnRate] = useState(14.5);
    const [stepSip, setStepSip] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);
    const [totalReturn, setTotalReturn] = useState(0);
    const [investAmountPercent, setInvestAmountPercent] = useState(0);
    const [selectedTab, setSelectedTab] = useState(0);
    const [indexFund, setIndexFund] = useState(0);
    const [otherFund, setOtherFund] = useState(0);
    const [sipError, sipSetError] = useState('');
    const [lumpsumError, SetLumpsumError] = useState('');
    const [graphHeights, setGraphHeights] = useState({});
    const [returnRateString, setReturnRateString] = useState('14.5');
    const [tenureString, setTenureString] = useState('');
    const [amountString, setAmountString] = useState('');

    useEffect(() => {
        console.log('lumpsum value changed', lumpsum, lumpsum > 10000000);
        if (lumpsum > 10000000) {
            setLumpsum(10000000);
            setAmountString(_formatToRupees(10000000));
           Toast.show({type: 'failure', text1: 'Maximum investable amount is ₹1,00,00,000' })
        }
    }, [lumpsum]);

     useEffect(() => {
        if (sip > 10000000) {
            setSip(10000000);
            setAmountString(_formatToRupees(10000000));
           Toast.show({type: 'failure', text1: 'Maximum investable amount is ₹1,00,00,000' })
        }
    }, [sip]);


    // initial sip and lumpsum calculation
    useEffect(() => {
        setSip(props.minSIP != undefined ? props.minSIP : 5000);
        setSipTenure(15);
        setLumpsum(props.minLumpsum != undefined ? props.minLumpsum : 25000);
        setLumpsumTenure(15);
        setTenureString(15);
        setAmountString(_formatToRupees(props.minSIP != undefined ? props.minSIP : 5000))
    }, []);

    useEffect(() => {
        if (sip != '' && lumpsum != '') {
            if (selectedTab == 0) {
                setAmountString(_formatToRupees(sip));
            } else {
                setAmountString(_formatToRupees(lumpsum));
            }
        }
    }, [selectedTab]);

    useEffect(() => {
        setReturnYr(props.returnYrData)
    }, [props.returnYrData]);

    useEffect(() => {
        if (props.error != null) {
            sipSetError(props.error);
        }
    }, [props.error]);

    useEffect(() => {
        if (props.errorLumpsum != null) {
            SetLumpsumError(props.errorLumpsum);
        }
    }, [props.errorLumpsum])

    // sip calculation
    useEffect(() => {
        let monthly_investment = sip; // Monthly investment amount
        let interest_rate = (props.type == 3 || props.type == 1) ? sipReturnRate : parseFloat(returnsPercentage); // Annual interest rate       // returns % for Index-fund: 14.5%
        let other_fund_interest_rate = 11.5; // other fund interest rate            // returns % for other funds: 11.5%
        let years = sipTenure; // Number of years
        let step_up_percent = stepSip; // Annual step-up rate
        let inflation_rate = 0; // Annual inflation rate

        if (selectedTab == 0) {
            _calculateSip(monthly_investment, interest_rate, years, step_up_percent, inflation_rate);
            _calculateSipOtherFund(monthly_investment, other_fund_interest_rate, years, step_up_percent, inflation_rate);
        }
    }, [sipTenure, sip, stepSip, selectedTab, sipReturnRate]);

    // lumpsum calculation
    useEffect(() => {
        // calculate lumpsum
        let principal_amount = lumpsum;
        let interest_rate = (props.type == 3 || props.type == 1) ? lumpsumReturnRate : parseFloat(returnsPercentage); // Annual interest rate
        let other_fund_interest_rate = 11.5; // other fund interest rate
        let years = lumpsumTenure; // Number of years
        if (selectedTab == 1) {
            _calculateLumpsum(principal_amount, interest_rate, years);
            _calculateLumpsumOtherFund(principal_amount, other_fund_interest_rate, years);
        }
    }, [lumpsumTenure, lumpsum, selectedTab, lumpsumReturnRate]);

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle selected tab
    function _handleSelectTab(id) {
        selectTabRef.current = id;

        if (props.onSwitchTab) {
            props.onSwitchTab(id);      // id={0} ==> SIP,  id={1} ==> LUMPSUM
        }
        setSelectedTab(id);
    }

    // calculate sip 
    // https://www.advisorkhoj.com/tools-and-calculators/sip-with-annual-increase
    function _calculateSip(monthly_investment, annual_interest_rate, years, stepup_rate, inflation_rate) {
        let future_value = 0;
        let monthly_rate = (annual_interest_rate / 12) / 100;
        let totalMonths = years * 12;

        for (let month = 1; month <= totalMonths; month++) {
            if ((month != 1) && (month - 1 % 12 == 0)) {
                monthly_investment = monthly_investment + (monthly_investment * stepup_rate / 100);
            }
            let adjusted_investment = monthly_investment * Math.pow(1 + stepup_rate / 100, Math.floor((month - 1) / 12));
            future_value += adjusted_investment;
            future_value *= (1 + monthly_rate);
            future_value /= (1 + inflation_rate / 100);

        }
        // calculate invested amount using annual step up
        let corpus = 0; // total invested amount
        let sip = monthly_investment; // SIP selected by customer
        let step_sip = stepup_rate; // step sip percentage
        let yearly_invested_sip = 0;
        for (let year = 1; year <= years; year++) {
            if (year != 1) {
                sip = sip + (sip * (step_sip / 100)); // updated sip value for selected year
            }

            yearly_invested_sip = sip * 12;
            corpus += yearly_invested_sip;
        }
        let total_investment = corpus;
        let total_return = future_value - total_investment;


        setIndexFund(future_value);
        setTotalAmount(total_investment.toFixed(2));
        setTotalReturn(total_return.toFixed(2));
        let invest_amount_percent = (total_investment / future_value) * 100;
        setInvestAmountPercent((invest_amount_percent == 'NaN') ? 100 : invest_amount_percent.toFixed(2));
    }

    // calculate Lumpsum 
    function _calculateLumpsum(principal_amount, annual_rate, years) {
        const rate = annual_rate / 100;
        // Calculate the future value
        const future_value = principal_amount * Math.pow(1 + rate, years);
        let total_return = future_value - principal_amount;

        setIndexFund(future_value.toFixed(2));
        setTotalAmount(principal_amount && principal_amount.toFixed(2));
        setTotalReturn(total_return.toFixed(2));
        let invest_amount_percent = (principal_amount / future_value) * 100;
        setInvestAmountPercent(invest_amount_percent.toFixed(2));
    }

    // calculate other fund 
    function _calculateSipOtherFund(monthly_investment, annual_interest_rate, years, stepup_rate, inflation_rate) {
        let future_value = 0;
        let monthly_rate = (annual_interest_rate / 12) / 100;
        let total_months = years * 12;

        for (let month = 1; month <= total_months; month++) {
            let adjusted_investment = monthly_investment * Math.pow(1 + stepup_rate / 100, Math.floor((month - 1) / 12));
            future_value += adjusted_investment;
            future_value *= (1 + monthly_rate);
            future_value /= (1 + inflation_rate / 100);
        }
        setOtherFund(future_value.toFixed(2));
    }

    // calculate other funds lumpsum
    function _calculateLumpsumOtherFund(principal_amount, annual_rate, years) {
        // Convert the annual rate to decimal
        const rate = annual_rate / 100;
        // Calculate the future value
        const future_value = principal_amount * Math.pow(1 + rate, years);
        setOtherFund(future_value.toFixed(2));
    }

    // handle annual step
    function _handleSlider(step, type, value) {
        if (type == 1) {
            if (props.type == 3) {
                if (selectedTab == 0) {
                    setSipReturnRate(step);
                } else {
                    setLumpsumReturnRate(step);
                }
                setReturnRateString(step);
            } else {
                setStepSip(step);
            }
        } else if (type == 2) {
            if (props.onchangeTenure) {
                props.onchangeTenure(step);
            }

            if (selectedTab == 0) {
                setSipTenure(step);
            } else {
                setLumpsumTenure(step);
            }
            setTenureString(step);
        } else {
            setStepSip(step);
            if (props.onChangeStepSip != undefined) {
                props.onChangeStepSip(step);
            }
        }
    }

    function _handleChangeValue(step, type, varies) {
        if (type == 1) {
            if (props.type == 3) {
                if (selectedTab == 0) {
                    setSipReturnRate(step);
                } else {
                    setLumpsumReturnRate(step);
                }
                setReturnRateString(step);
            } else {
                setStepSip(step);
            }
        } else if (type == 2) {
            if (props.onchangeTenure) {
                props.onchangeTenure(step);
            }

            if (selectedTab == 0) {
                setSipTenure(step);
            } else {
                setLumpsumTenure(step);
            }
            setTenureString(step);
        } else {
            setStepSip(step);
            if (props.onChangeStepSip != undefined) {
                props.onChangeStepSip(step);
            }
        }
    }

    // handle explore fund
    function _handleExploreFund() {
        navigation.navigate('explorefund');
    }

    function _handleSIP(value) {
        setSip(value);
        if (props.onChange != undefined) {
            props.onChange(value);
        }
    }

    function _handleLumpsum(value) {
        setLumpsum(value);
        if (props.onchangeLumpsum != undefined) {
            props.onchangeLumpsum(value);
        }
    }

    // helper function to find the graph height
    function _getGraphHeight(item_returns, max_returns) {
        let canvas_height = CONSTANTS.Width81;
        let calculated_height = (canvas_height) * item_returns / max_returns;
        if (calculated_height > canvas_height) {
            return calculated_height = canvas_height
        }
        return calculated_height;
    }

    return (
        <View>
            {/* spi/ lumpsum calculator */}
            {
                (props.type != 3 && props.hideHeading != true) &&
                <SectionTitle title={props.type == 1 ? 'SIP/Lumpsum calculator' : 'Return calculator'} />
            }

            <View style={[(props.type == 2) && [Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginHorizontal16]]} >

                {/* custom tab bar */}
                <CustomTabV2 data={TAB_DATA}
                    selectedTab={selectedTab}
                    type={2}
                    onPress={_handleSelectTab} />

                <View style={[Styles.paddingHorizontal16, Styles.marginTolp24]}>

                    {/* sip input */}
                    {
                        (props.type == 1) ? (
                            <Fragment>
                                <View style={[Styles.row, Styles.spaceBetween]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                        {(selectedTab == 0) ? 'Monthly investment amount' : 'Total investment amount'}
                                    </Text>

                                    <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.width89, Styles.height24, Styles.paddingHorizontal4, Styles.borderRadius4, { backgroundColor: '#F0F3FF' }]}>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorBlue]}>
                                            ₹
                                        </Text>
                                        <TextInput value={amountString?.toString()}
                                            selectionColor={COLORS.LAVENDER_GREY}
                                            placeholderTextColor={COLORS.LAVENDER_GREY}
                                            cursorColor={COLORS.PRIMARY_COLOR}
                                            style={[Styles.flexOne, Styles.borderRadius4, Styles.padding0, Styles.textAlignRight, Styles.poppinsRegular, Styles.fontSize12, Styles.colorBlue]}
                                            keyboardType={'decimal-pad'}
                                            returnKeyType={'done'}
                                            maxLength={11}
                                            onChangeText={(input) => {
                                                input = input?.replaceAll(',', '');
                                                setAmountString(_formatToRupees(input == '' ? 0 : input));
                                                console.log('input |', input,);

                                                if (input != NaN) {
                                                    let val = Number(input);
                                                   // if (val > 999999) val = 999999;
                                                    if (selectedTab == 0) {
                                                        setSip(val);
                                                    } else {
                                                        setLumpsum(val);
                                                    }
                                                }
                                            }} />
                                    </View>
                                </View>
                                <CustomerSlider showMinMaxLabel={props.type == 3}
                                    minSuffices={'%'}
                                    maxSuffices={'%'}
                                    min={0}
                                    max={10000000}
                                    values={[(selectedTab == 0) ? sip : lumpsum]}
                                    type={1}
                                    sliderLength={CONSTANTS.Width328}
                                    extraFrontLine={true}
                                    step={1000}
                                    onValuesChange={(value) => {
                                        if (selectedTab == 0) {
                                            setSip(value);
                                        } else {
                                            setLumpsum(value);
                                        }
                                        setAmountString(_formatToRupees(value));
                                    }}
                                    onValueVaries={(varies) => {
                                        if (selectedTab == 0) {
                                            setSip(varies);
                                        } else {
                                            setLumpsum(varies);
                                        }
                                        setAmountString(_formatToRupees(varies));
                                    }}
                                />
                            </Fragment>
                        ) : (
                            <AmountTextInput id={(selectedTab == 0) ? 'sip' : 'lumpsum'}
                                type={1}
                                label={(selectedTab == 0) ? 'Monthly investment amount' : 'Total investment amount'}
                                placeHolder={props.placeholder ? String(props.placeholder) : '50,000'}
                                value={(selectedTab == 0) ? sip : lumpsum}
                                focusId={focusId}
                                error={(selectedTab == 0) ? sipError : lumpsumError}
                                inputRef={selectedTab == 0 ? props.sipRef : props.lumpsumRef}
                                keyboardType={'number-pad'}
                                maxLength={8}
                                returnKeyType={'done'}
                                onFocus={() => _onFocusAnimation((selectedTab == 0) ? 'sip' : 'lumpsum')}
                                onEndEditing={() => _onBlurAnimation()}
                                onChangeText={(value) => {
                                    if (selectedTab == 0) {
                                        _handleSIP(value)
                                    } else {
                                        _handleLumpsum(value);
                                    }
                                }} />
                        )
                    }

                    {/* annual step up slider */}
                    <Fragment>
                        {(props.type == 1 || props.type == 3) ?
                            //expected return rate calculator 
                            <Fragment>
                                <View style={[Styles.row, Styles.spaceBetween]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                        Expected return rate(p.a)
                                    </Text>

                                    {
                                        (props.type == 1) ? (
                                            <View style={[Styles.rowCenter, Styles.justifyFlexEnd, Styles.width89, Styles.height24, Styles.borderRadius4, Styles.paddingHorizontal4, { backgroundColor: '#F0F3FF' }]}>
                                                <TextInput value={returnRateString?.toString()}
                                                    selectionColor={COLORS.LAVENDER_GREY}
                                                    placeholderTextColor={COLORS.LAVENDER_GREY}
                                                    cursorColor={COLORS.PRIMARY_COLOR}
                                                    style={[Styles.flexOne, Styles.borderRadius4, Styles.padding0, Styles.textAlignRight, Styles.poppinsRegular, Styles.fontSize12, Styles.colorBlue]}
                                                    keyboardType={'decimal-pad'}
                                                    returnKeyType={'done'}
                                                    maxLength={4}
                                                    onChangeText={(input) => {
                                                        setReturnRateString(input == '' ? 0 : input);
                                                        if (input != NaN) {
                                                            let val = Number(input);
                                                            if (val > 30) val = 30;
                                                            if (selectedTab == 0) {
                                                                setSipReturnRate(val);
                                                            } else {
                                                                setLumpsumReturnRate(val);
                                                            }
                                                        }
                                                    }} />
                                                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorBlue]}>
                                                    {' '}%
                                                </Text>
                                            </View>
                                        ) : (
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                {(selectedTab == 0) ? sipReturnRate : lumpsumReturnRate}%
                                            </Text>
                                        )
                                    }
                                </View>
                                <CustomerSlider showMinMaxLabel={props.type == 3}
                                    minSuffices={'%'}
                                    maxSuffices={'%'}
                                    min={0}
                                    max={30}
                                    values={[(selectedTab == 0) ? sipReturnRate : lumpsumReturnRate]}
                                    type={1}
                                    sliderLength={CONSTANTS.Width328}
                                    extraFrontLine={true}
                                    step={0.5}
                                    onValuesChange={(value) => {
                                        if (selectedTab == 0) {
                                            setSipReturnRate(value);
                                        } else {
                                            setLumpsumReturnRate(value);
                                        }
                                        setReturnRateString(value);
                                    }}
                                    onValueVaries={(varies) => {
                                        if (selectedTab == 0) {
                                            setSipReturnRate(varies);
                                        } else {
                                            setLumpsumReturnRate(varies);
                                        }
                                        setReturnRateString(varies);
                                    }}
                                />
                            </Fragment>
                            :
                            <Fragment>
                                {/* calculator component inside the fund details */}
                                {
                                    (selectedTab == 0) &&
                                    <Fragment>
                                        <View style={[Styles.row, Styles.spaceBetween]}>
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                                Annual step up(%)
                                            </Text>
                                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                                {stepSip}%
                                            </Text>
                                        </View>
                                        <CustomerSlider
                                            showMinMaxLabel={true}
                                            minSuffices={'%'}
                                            maxSuffices={'%'}
                                            min={0}
                                            max={50}
                                            values={[stepSip]}
                                            type={1}
                                            sliderLength={CONSTANTS.Width298}
                                            extraFrontLine={true}
                                            step={0.5}
                                            onValuesChange={(value) => {
                                                (props.type == 1) ?
                                                    _handleSlider(value, 3)
                                                    :
                                                    _handleSlider(value, 1)
                                            }}
                                            onValueVaries={(varies) => {
                                                (props.type == 1) ?
                                                    _handleChangeValue(varies, 3)
                                                    :
                                                    _handleChangeValue(varies, 1)
                                            }} />
                                    </Fragment>

                                }
                            </Fragment>
                        }
                    </Fragment>

                    {/* tenure slider*/}
                    <Fragment>
                        <View style={[Styles.row, Styles.spaceBetween, (selectedTab == 0 || props.type == 3 || props.type == 1) && Styles.marginTop16]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                {(props.type == 1 || props.type == 3) ? 'Time period' : 'Tenure'}
                            </Text>

                            {
                                (props.type == 1) ? (
                                    <View style={[Styles.rowCenter, Styles.justifyFlexEnd, Styles.width89, Styles.height24, Styles.borderRadius4, Styles.paddingHorizontal4, { backgroundColor: '#F0F3FF' }]}>
                                        <TextInput value={tenureString?.toString()}
                                            selectionColor={COLORS.LAVENDER_GREY}
                                            placeholderTextColor={COLORS.LAVENDER_GREY}
                                            cursorColor={COLORS.PRIMARY_COLOR}
                                            style={[Styles.flexOne, Styles.borderRadius4, Styles.padding0, Styles.textAlignRight, Styles.poppinsRegular, Styles.fontSize12, Styles.colorBlue]}
                                            keyboardType={'decimal-pad'}
                                            returnKeyType={'done'}
                                            maxLength={2}
                                            onChangeText={(input) => {
                                                setTenureString(input == '' ? 0 : input);
                                                if (input != NaN) {
                                                    let val = Number(input);
                                                    if (val > 40) val = 40;
                                                    if (selectedTab == 0) {
                                                        setSipTenure(val);
                                                    } else {
                                                        setLumpsumTenure(val);
                                                    }
                                                }
                                            }} />
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorBlue]}>
                                            {selectedTab == 0 ? sipTenure == 1 ? ' Yr' : ' Yrs' : lumpsumTenure == 1 ? ' Yr' : ' Yrs'}
                                        </Text>
                                    </View>
                                ) : (
                                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                        {(selectedTab == 0) ? ((sipTenure == 1) ? sipTenure + ' Y' : sipTenure + ' Yrs') : ((lumpsumTenure == 1) ? lumpsumTenure + ' Y' : lumpsumTenure + ' Yrs')}
                                    </Text>
                                )
                            }
                        </View>
                        <CustomerSlider
                            showMinMaxLabel={props.type != 1}
                            minSuffices={' Yr'}
                            maxSuffices={' Yrs'}
                            min={1}
                            max={40}
                            values={(selectedTab == 0) ? [sipTenure] : [lumpsumTenure]}
                            type={2}
                            sliderLength={((props.type == 1 || props.type == 3)) ? CONSTANTS.Width328 : CONSTANTS.Width298}
                            extraFrontLine={(props.type == (3) || (props.type == 2) || (props.type == 1)) && true}
                            // extraBackLine={(props.type != 3) && true}
                            step={1}
                            onValuesChange={(value) => _handleSlider(value, 2)}
                            onValueVaries={(varies) => _handleChangeValue(varies, 2)} />
                    </Fragment>

                    {/* step up SIP*/}
                    {
                        //selectedTab == 0 && props.type == 3 => calculator inside the drawer and calculating if it has sip
                        (selectedTab == 0 && props.type == 3) &&
                        <Fragment>
                            <View style={[Styles.row, Styles.spaceBetween, (selectedTab == 0) && Styles.marginTop16]}>
                                <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                    Step up SIP(%)
                                </Text>
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlue]}>
                                    {stepSip}%
                                </Text>
                            </View>
                            <CustomerSlider
                                showMinMaxLabel={true}
                                minSuffices={' %'}
                                maxSuffices={' %'}
                                min={0}
                                max={50}
                                values={[stepSip]}
                                type={2}
                                sliderLength={CONSTANTS.Width328}
                                extraFrontLine={true}
                                step={1}
                                onValuesChange={(value) => _handleSlider(value, 3)}
                                onValueVaries={(varies) => _handleChangeValue(varies, 3)} />
                        </Fragment>
                    }

                    {
                        // calculator details for fund detail file
                        (props.type == 2) &&
                        <Fragment>
                            <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.poppinsRegular, Styles.colorLiteLightGrey, Styles.marginTop8]}>
                                {/* *Estimated return is calculated based on the funds {returnYr.period} returns: {returnYr.fund}%. */}
                            </Text>
                        </Fragment>
                    }

                    {
                        props.type != 1 && (
                            <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginTop16, Styles.marginVertical16]}>
                                <View>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                        Invested amount
                                    </Text>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack, Styles.marginTop16]}>
                                        Est. returns
                                    </Text>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.marginTop16]}>
                                        Total value
                                    </Text>
                                </View>
                                <View>
                                    <Text style={[Styles.interMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>₹
                                        <Text style={[Styles.poppinsMedium,]}>
                                            {_formatToRupees(totalAmount)}
                                        </Text>
                                    </Text>
                                    <Text style={[Styles.interMedium, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack, Styles.marginTop16]}>
                                        ₹
                                        <Text style={[Styles.poppinsMedium,]}>
                                            {_formatToRupees(totalReturn)}
                                        </Text>
                                    </Text>
                                    <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight18, Styles.colorBlue, Styles.marginTop16]}>
                                        ₹
                                        <Text style={[Styles.poppinsMedium,]}>
                                            {_formatToRupees(indexFund)}
                                        </Text>
                                    </Text>
                                </View>
                            </View>
                        )
                    }
                </View>

                {
                    // calculator details for the home screen
                    (props.type == 1) &&
                    <View style={[Styles.paddingHorizontal16]}>
                        <Text style={[Styles.interMedium, Styles.fontSize16, { color: '#1D1B20' }, Styles.lineHeight24, Styles.marginTop16]}>
                            Returns comparison
                        </Text>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.marginTop2, { color: '#151515' }]}>
                            *The estimated returns are based on the historical performance of the mutual funds.
                        </Text>

                        {/* return caparison chart */}

                        <View style={[Styles.marginTop20, Styles.paddingHorizontal16]}>
                            <View style={[Styles.row, Styles.spaceAround, Styles.alignItemsFlexEnd, Styles.borderBottomWidth1, Styles.borderColorLightGrey]}>
                                <View style={[Styles.center]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#626262' }]}>
                                        ₹ <Text style={[Styles.poppinsMedium]}>{indexFund < 100000 ? _formatToRupees(indexFund) : _amountInWords(indexFund)}</Text>
                                    </Text>
                                    <View style={[Styles.Width80, Styles.height95, Styles.borderTopLeftRadius8, Styles.borderTopRightRadius8, Styles.marginTop8]}>
                                        <Image source={require('../../../Assets/images/ifsh-returns-bar.png')}
                                            resizeMode={'cover'}
                                            style={[Styles.Width80, Styles.height95, Styles.borderTopLeftRadius8, Styles.borderTopRightRadius8]} />
                                    </View>
                                </View>
                                <View style={[Styles.center]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#626262' }]}>
                                        ₹ <Text style={[Styles.poppinsMedium]}>{totalAmount < 100000 ? _formatToRupees(totalAmount) : _amountInWords(totalAmount)}</Text>
                                    </Text>

                                    <View style={[Styles.Width80, { height: (totalAmount != 0 && indexFund != 0) ? CONSTANTS.Width95 * (totalAmount / indexFund) : 10 }, Styles.borderTopLeftRadius8, Styles.borderTopRightRadius8, Styles.marginTop8]}>
                                        <Image source={require('../../../Assets/images/invested-bar.png')}
                                            resizeMode={'cover'}
                                            style={[Styles.Width80, { height: (totalAmount != 0 && indexFund != 0) ? CONSTANTS.Width95 * (totalAmount / indexFund) : 10 }, Styles.borderTopLeftRadius8, Styles.borderTopRightRadius8]} />
                                    </View>
                                </View>
                            </View>
                            <View style={[Styles.row, Styles.spaceAround, Styles.paddingLeft8, Styles.marginTop8]}>
                                <View style={[Styles.Wikdth59]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize8, { color: '#1D1D1B' }, Styles.textAlignCenter]}>
                                        Est. returns
                                    </Text>
                                </View>
                                <View style={[Styles.Widtjh59]}>
                                    <Text style={[Styles.poppinsMedium, Styles.fontSize8, { color: '#1D1D1B' }, Styles.textAlignCenter]}>
                                        Invested
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {/* <View style={[Styles.marginTop32, Styles.paddingHorizontal16, Styles.marginBottom16]}>
                            <PrimaryButton label={"Explore funds"}
                                isDisabled={false}
                                onPress={() => _handleExploreFund()} />
                        </View> */}
                    </View>
                }

                {
                    //calculator details for the calculator file
                    (props.type == 3) &&
                    <View style={[Styles.marginHorizontal16, Styles.backgroundColorSmokeWhite, Styles.padding16, Styles.borderRadius16]}>
                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                            Returns Breakdown
                        </Text>
                        <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLiteLightGrey, Styles.marginTop8]}>
                            *The estimated returns are determined by analyzing {'\n'}the historical returns of the mutual funds.
                        </Text>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.marginTop16]}>
                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                                0
                            </Text>
                            <Text style={[Styles.interRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLiteLightGrey]}>
                                ₹ <Text style={[Styles.poppinsRegular]}>{indexFund < 100000 ? _formatToRupees(indexFund) : _amountInWords(indexFund)}</Text>
                            </Text>
                        </View>

                        {/* <View style={[Styles.height40, Styles.fullWidth, Styles.borderRadius12, Styles.backgroundColorMantis, Styles.marginTop8]}>
                            <View style={[Styles.height40, Styles.backgroundColorBlue, Styles.borderTopLeftRadius12, Styles.borderBottomLeftRadius12, (investAmountPercent >= 99 || totalAmount == 0) && [Styles.borderTopRightRadius12, Styles.borderBottomRightRadius12], { width: investAmountPercent + '%' }]}>
                            </View>
                        </View> */}

                        <View style={[Styles.row, Styles.height40, Styles.fullWidth, Styles.borderRadius12]}>
                            <View style={[Styles.backgroundColorBlue, Styles.paddingRight14, Styles.borderTopLeftRadius12, Styles.borderBottomLeftRadius12, { width: investAmountPercent + '%' }]} />
                            <View style={[Styles.backgroundColorMantis, Styles.borderBottomRightRadius12, Styles.borderTopRightRadius12, { width: 100 - investAmountPercent + '%' }]} />
                        </View>

                        <View style={[Styles.row, Styles.marginTop16]}>
                            <View style={[Styles.row, Styles.alignItemsCenter]}>
                                <View style={[Styles.heightWidth12, Styles.borderRadius12, Styles.backgroundColorBlue, Styles.marginRight8]}>
                                </View>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                                    Invst. amount
                                </Text>
                            </View>
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginLeft16]}>
                                <View style={[Styles.heightWidth12, Styles.borderRadius12, Styles.backgroundColorMantis, Styles.marginRight8]}>
                                </View>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack]}>
                                    Est. returns
                                </Text>
                            </View>
                        </View>

                    </View>
                }
            </View>
        </View>
    )
}