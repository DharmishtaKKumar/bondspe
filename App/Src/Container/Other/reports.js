
/*
    File: report.js
    Description:  report screen
    Author URL: https://evoqins.com
    Integration: NA
    Version:V1.1
*/


import React, { useState, useRef, Fragment } from "react";
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Statusbar } from "../../Components/Banner";
import { CustomHeader } from "../../Components/Header";
import Accordion from 'react-native-collapsible/Accordion';
import { DateRangePicker } from "../../Components/FormElement";
import { PrimaryButton } from "../../Components/Button";

const REPORT_DETAILS = [
    {
        id: 1,
        heading: 'Capital gain',
        isDate: 'true',
    },
    {
        id: 2,
        heading: 'Transaction',
        isDate: 'true',
    },
    {
        id: 3,
        heading: 'Current holding report'
    },
]

export default function Reports(props) {

    //useRef variables
    const navigation = useNavigation();
    const scrollRef = useRef();
    const yPosition = useRef(0);

    //useState variables
    const [activeSection, setActiveSection] = useState([]);
    const [apiLoading, setApiLoading] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // function - handle open & close Accordion
    function _handleAccordionHeader(content, index, id, is_active, data) {
        setActiveSection([id]);
    };

    const _handleScroll = (event) => {
        let { y } = event.nativeEvent.contentOffset;
        yPosition.current = y;
    }

    const _handleStartDate = (start_date) => {
        // console.log('startdate')
        setStartDate(start_date);
    }

    const _handleEndDate = (end_date) => {
        // console.log('enddate')
        setEndDate(end_date);
        // console.log('enddate', end_date)
    }

    const validateField = () => {
        const start_date = new Date(startDate);
        const end_date = new Date(endDate);
        if (startDate.length == 0) {
            console.log('start date is needed');
            return false;
        } else if (endDate.length == 0) {
            console.log('end date is needed');
            return false;
        } else if (start_date > end_date) {
            console.log('start date > end date');
            return false;
        }
        return true;
    }

    const _handleDownload = () => {
        let is_valid = validateField();
        if (is_valid == true) {
            // navigation.goBack();
            console.log('capital download')

            setStartDate('');
            setEndDate('');
        }
    }

    const _renderHeader = (data, is_active, id) => {
        return (
            <Fragment>
                <View>
                    < View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop16]} />
                    <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingTop16, Styles.spaceBetween]}
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleAccordionHeader(data, id, is_active)}>
                        <Text style={[Styles.fontSize16, Styles.lineHeight26, Styles.poppinsSemiBold, Styles.colorBlack]}>
                            {data.heading}
                        </Text>

                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack]} />
                    </TouchableOpacity>

                    {
                        data.isDate != true &&
                        < View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.paddingTop16]} />
                    }
                </View>
            </Fragment>

        )
    }

    const _renderContent = (data) => {
        return (
            <View>

                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginHorizontal16, Styles.overFlow, Styles.marginVertical16]}>
                    <View style={[Styles.row, Styles.spaceBetween]}>
                        <View style={[Styles.flexOne]}>
                            {
                                data.isDate == 'true' &&
                                <DateRangePicker startDate={startDate}
                                    endDate={endDate}
                                    onSetStartDate={_handleStartDate}
                                    onSetEndDate={_handleEndDate} />
                            }

                        </View>

                    </View>

                    <View style={[Styles.paddingHorizontal16, data.isDate == 'true' ? [Styles.paddingBottom16] : [Styles.marginVertical24]]}>
                        <PrimaryButton label={'Download'}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleDownload()} />
                    </View>


                </View>
                <View style={[Styles.height1, Styles.width328, Styles.backgroundColorLightGrey, Styles.marginTop16, Styles.alignSelfCenter]} />
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {/* custom header */}
            <CustomHeader type={1}
                marginBottom={false}
                label={"Reports"} />

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                showsVerticalScrollIndicator={false}
                ref={scrollRef}
                onScroll={_handleScroll}
                scrollToOverflowEnabled={true}
                contentContainerStyle={[activeSection.length == 0]}
                style={[Styles.flexOne]}>

                <Fragment>
                    <Accordion activeSections={activeSection}
                        touchableComponent={View}
                        sections={REPORT_DETAILS}
                        renderHeader={_renderHeader}
                        renderContent={_renderContent} />
                </Fragment>
            </ScrollView>
        </SafeAreaView>
    )
}