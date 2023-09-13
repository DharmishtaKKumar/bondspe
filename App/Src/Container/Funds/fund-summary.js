
/*
    File: fund-summary.js
    Description:  fund summary screen
    Auther URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/

import React, { useState, useRef } from 'react';
import { View, FlatList, SafeAreaView, Text, KeyboardAvoidingView, ScrollView } from 'react-native';

// manual import
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader, CustomTab } from '../../../Navigator/Tab';
import { Statusbar } from '../../Components/Banner';
import { FundCard } from '../../Components/Cards';
import { CustomTextInput, RadioGroup, AmountTextInput } from '../../Components/FormElement';
import { AmountChip } from '../../Components/Chip';
import { PrimaryButton } from '../../Components/Button';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { SIPDatesModal, OrderStatusModal } from '../../Components/Modal';

// tab bar data 
const TAB_DATA = [
    { id: 0, label: 'SIP' },
    { id: 1, label: 'Lumpsum' },
];


// fund data
const FUND_DATA = [
    {
        id: 1,
        image: require('../../../Assets/images/birla.png'),
        title: 'Aditya Birla Sun Life Digital India Fund Direct Growth',
    }
];

// amount data
const AMOUNT_DATA = [
    {
        id: 1,
        amount: '2K'
    },
    {
        id: 2,
        amount: '5K'
    },
    {
        id: 3,
        amount: '10K'
    },
    {
        id: 4,
        amount: '25K'
    },
    {
        id: 5,
        amount: '1L'
    }
]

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

    // useState variable
    const [selectedTab, setSelectedTab] = useState(0);
    const [sip, setSip] = useState(0);
    const [focusId, setFocusId] = useState('');
    const [sipError, setSipError] = useState('');
    const [selectedItem, setSelectedItem] = useState(1);
    const [apiLoading, setApiLoading] = useState(false);
    const [sipDatesAllowed, setSipDatesAllowed] = useState([2, 5, 8]);
    const [sipDate, setSipDate] = useState(5);
    const [sipCalendarVisible, setSipCalendarVisible] = useState(false);


    // handle select tab 
    function _handleSelectTab(id) {
        setSelectedTab(id);
    }

    // text input functions for focus
    const _onFocusAnimation = (data) => {
        setFocusId(data);
    };

    // text input functions for blur
    const _onBlurAnimation = () => {
        setFocusId('');
    };

    // handle amount selection
    function _handleAmount(amount) {
        console.log('this is selected amount :;=>', amount);
    }

    // handle radio selected item
    function _handleSelectItem(id) {
        setSelectedItem(id)
    }

    // handel mandate
    function _handleMandate() {

    }


    // handling sip date picker
    function _handleDatePicker(date) {
        setSipDate(date.toString());
        setSipCalendarVisible(false);
    }

    // handle sip calender

    function _handleSipCalender() {
        setSipCalendarVisible(true);
        console.log('sip calender working');

    }

    return (

        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}
                enabled={true}
                style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}>

                <ScrollView bounces={false}
                    overScrollMode={'never'}
                    keyboardShouldPersistTaps={'always'}
                    contentContainerStyle={Styles.flexGrowOne}
                    showsVerticalScrollIndicator={false}>

                    {/* custom header */}
                    <CustomHeader type={1}
                        label={"Start investment"} />

                    {/* fund card */}
                    <View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                        <FundCard type={3}
                            data={FUND_DATA} />
                    </View>

                    {/* sip card */}
                    <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.paddingBottom16, Styles.marginHorizontal16]}>
                        {/* custom tab bar */}
                        <CustomTab data={TAB_DATA}
                            selectedTab={selectedTab}
                            onPress={_handleSelectTab} />

                        <View style={[Styles.marginTop24, Styles.paddingHorizontal16]}>
                            {/* sip input */}
                            <AmountTextInput id={'sip'}
                                label={'SIP amount'}
                                placeHolder={'0'}
                                value={sip}
                                error={sipError}
                                editable={true}
                                focusId={focusId}
                                inputRef={sipRef}
                                selectionColor={COLORS.GREY}
                                keyboardType={'number-pad'}
                                maxLength={7}
                                returnKeyType={'done'}
                                onFocus={() => _onFocusAnimation('sip')}
                                onEndEditing={() => _onBlurAnimation()}
                                onSubmitEditing={() => sipRef.current.blur()}
                                onChangeText={(value) => {
                                    setSip(value);
                                }} />
                        </View>

                        {/* amount chip */}
                        <AmountChip data={AMOUNT_DATA}
                            onSelectAmount={_handleAmount} />

                        {
                            (selectedTab == 0) &&
                            <View style={[Styles.alignItemsCenter]}>
                                <TouchableOpacity
                                    activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={_handleSipCalender}
                                    style={[Styles.row, Styles.width236, Styles.height30, Styles.backgroundColorPeriwinkle, Styles.borderRadius24, Styles.center]}>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                                        SIP date 20th of every month
                                    </Text>
                                    <Icon name={'back-arrow'}
                                        size={CONSTANTS.Width12}
                                        color={COLORS.BLACK}
                                        style={[Styles.marginLeft16, { transform: [{ rotate: "270deg" }] }]} />
                                </TouchableOpacity>
                            </View>

                        }



                        {/* radio group */}
                        <RadioGroup
                            data={RADIO_DATA}
                            label={"Would you like to proceed with the first instalment at this time?"}
                            selectedItem={selectedItem}
                            onSelectItem={_handleSelectItem} />
                    </View>

                    {/* information card */}
                    <View style={[Styles.width328, Styles.backgroundColorButteryWhite, Styles.borderRadius16,
                    Styles.marginHorizontal16, Styles.paddingTop16, Styles.paddingBottom8, Styles.paddingLeft16, Styles.marginTop24, Styles.marginBottom40]}>
                        <View style={[Styles.row]}>
                            <Icon name={'information'}
                                size={CONSTANTS.Width20}
                                color={COLORS.DARK_YELLOW} />
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight19, Styles.colorDarkYellow, Styles.marginBottom16, Styles.marginLeft8]}>
                                Information
                            </Text>
                        </View>
                        <View>
                            <FlatList data={INFORMATION_DATA}
                                bounces={false}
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


                    {
                        (selectedTab == 0) &&
                        // {/* mandate button */ }
                        < View style={[Styles.marginBottom16, Styles.paddingHorizontal16]}>
                            <PrimaryButton label={"Create mandate"}
                                loading={apiLoading}
                                onPress={() => _handleMandate()} />
                        </View>

                    }
                </ScrollView>

                {/* sip calender modal */}
                <SIPDatesModal show={sipCalendarVisible}
                    data={SIP_DATES}
                    datesAllowed={sipDatesAllowed}
                    defaultDate={sipDate}
                    onClose={() => setSipCalendarVisible(false)}
                    onSelectDate={_handleDatePicker} />

                {/* order status modal */}
                <OrderStatusModal
                    type={2}
                    show={false} />
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}

