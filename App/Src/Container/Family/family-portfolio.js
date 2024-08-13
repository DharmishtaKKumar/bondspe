/* File : family-portfolio.js
 * Description :  family portfolio screen
 *  Author URI : https://evoqins.com
 * Integrations :react-native-linear-gradient, @react-navigation/native, react-native-safe-area-view
 * Version : v1.1
*/

import React, { Fragment, memo, useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, FlatList, Platform, Image, ScrollView } from "react-native";
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";

//manual imports
import { Styles, COLORS, CONSTANTS } from "../../../Theme";
import { CustomHeader, CustomTab } from "../../Components/Header";
import { PrimaryButton } from "../../Components/Button";
import { FamilyCard, PortfolioCard } from "../../Components/Cards";
import { EmptyScreen } from "../../Components/EmptyScreen";
import { DateRangePicker, SectionTitle } from "../../Components/FormElement";
import Accordion from 'react-native-collapsible/Accordion';
import { HoldingsFilterModal } from "../../Components/Modal";

const TAB_DATA = [
    {
        id: 0,
        label: 'Investments'
    },
    {
        id: 1,
        label: 'Profile'
    },
];

const HOLDINGS = [
    {
        "id": 1,
        "achieved": null,
        "current_amount": 8123.64,
        "current_amount_text": "₹8,123.64",
        "icon": "https://zappa-9dc5cpgcl.s3.ap-south-1.amazonaws.com/public/amc-images/edelweiss_groww.png",
        "invested_amount": 8096,
        "invested_amount_text": "₹8,096.0",
        "lumpsum_available": true,
        "mf_id": 420,
        "monthly_sip": null,
        "name": "Edelweiss NIFTY PSU Bond Plus SDL Apr 2026 50:50 Index Fund - Regular Plan - Growth",
        "returns_amount": 27.64,
        "returns_amount_text": "₹27.64",
        "returns_percentage": 0.34,
        "returns_percentage_text": "0.34%",
        "scheme_code": "20312",
        "sip_available": true,
        "type": "Fund",
        "xirr": 9.8,
        "xirr_text": "9.8%"
    },
    {
        "id": 2,
        "achieved": null,
        "current_amount": 7641.91,
        "current_amount_text": "₹7,641.91",
        "icon": "https://zappa-9dc5cpgcl.s3.ap-south-1.amazonaws.com/public/amc-images/motilal_groww.png",
        "invested_amount": 7777,
        "invested_amount_text": "₹7,777.0",
        "lumpsum_available": true,
        "mf_id": 356,
        "monthly_sip": "₹7777.0",
        "name": "Motilal Oswal Nifty 50 Index Fund - Regular plan - Growth",
        "returns_amount": -135.09,
        "returns_amount_text": "₹-135.09",
        "returns_percentage": -1.74,
        "returns_percentage_text": "-1.74%",
        "scheme_code": "23500",
        "sip_available": true,
        "type": "Fund",
        "xirr": -34.9,
        "xirr_text": "-34.9%"
    },
];

// Report details data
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
];


export default function FamilyPortfolio(props) {

    //use navigation 
    const navigation = useNavigation();

    //useState variables
    const [selectedTab, setSelectedTab] = useState(0);
    const [data, setData] = useState(props.route.params.data);
    const [holdingsModalVisible, setHoldingsModalVisible] = useState(false);
    const [typeId, setTypeId] = useState(null);

    const [activeSection, setActiveSection] = useState([]);
    const [apiLoading, setApiLoading] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    //handling the selected tab of investment and profile
    const _handleSelectTab = (id) => {
        if (id == 0) {
            setSelectedTab(0);
        } else {
            setSelectedTab(1)
        }
    }

    //handling the filter modal 
    const _handleHoldingModal = (status) => {
        setHoldingsModalVisible(status);
    }

    //handle the close modal of the filter
    const _closeModal = (status) => {
        setHoldingsModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = async (id) => {
        setTypeId(id[0]);
        setHoldingsModalVisible(false);
    }

    // INLINE-COMPONENT Processing card
    const ProcessingCard = () => {
        return (
            <View style={[Styles.margin16, Styles.padding16, Styles.backgroundColorSmokeWhite, Styles.borderRadius16]}>
                <View style={[Styles.row, Styles.spaceBetween]}>
                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.center, Styles.paddingHorizontal16, Styles.borderRadius12, Styles.backgroundColorOrangeYellowLight]}>
                        <Icon name={'clock'}
                            size={CONSTANTS.Width16}
                            color={COLORS.ORANGE_YELLOW}
                            style={[Styles.paddingRight8]} />
                        <Text style={[Styles.fontSize12, Styles.lineHeight22, Styles.poppinsMedium, Styles.colorOrangeYellow]}>
                            Processing amount
                        </Text>
                    </View>

                </View>
                <View style={[Styles.paddingTop8, Styles.paddingLeft2]}>
                    <Text style={[Styles.fontSize18, Styles.lineHeight22, Styles.interMedium, Styles.colorBlue]}>
                        ₹32,000
                        <Text style={[Styles.fontSize10, Styles.lineHeight21, Styles.ItalicRegular, Styles.colorLiteLightGrey]}>
                            {' '}(Will get invested in T+3 days)
                        </Text>
                    </Text>

                </View>
            </View >
        )
    }

    //handling the holding card to redeem 
    const _handlePortfolio = () => {
        console.log('redeem');
    }

    //IN-LINE COMPONENT FOR THE DESIGN OF THE MEMBER DATA
    const DetailData = (props) => {
        return (
            <View>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorLiteLightGrey, Styles.poppinsRegular]}>
                    {props.title}
                </Text>
                <Text style={[Styles.fontSize14, Styles.lineHeight22, Styles.colorBlack, Styles.poppinsMedium]}>
                    {props.value}
                </Text>
            </View>
        )
    }

    // handle start date
    const _handleStartDate = (start_date) => {
        setStartDate(start_date);
    }

    //handle the end date
    const _handleEndDate = (end_date) => {
        setEndDate(end_date);
    }


    // function - handle open & close Accordion
    function _handleAccordionHeader(content, index, is_active, section) {
        setStartDate('');
        setEndDate('');
        if (is_active == true) {
            setActiveSection([]);
        } else {
            setActiveSection([index]);
        }
    };s

    // INLINE - COMPONENT render content
    const _renderHeader = (content, index, is_active, section) => {
        return (
            <Fragment>
                <View>
                    {/* < View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.marginTop16]} /> */}
                    <TouchableOpacity style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal16, Styles.paddingTop16, Styles.spaceBetween]}
                        activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => _handleAccordionHeader(content, index, is_active, section)}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight26, Styles.poppinsMedium, Styles.colorBlack]}>
                            {content.heading}
                        </Text>

                        <Icon name={'child-arrow'}
                            size={CONSTANTS.Width24}
                            style={[Styles.colorBlack, (is_active == true) ? Styles.transForm180 : null]} />
                    </TouchableOpacity>

                    {
                        is_active != true &&
                        < View style={[Styles.borderBottomWidth1, Styles.marginHorizontal16, Styles.borderColorLightGrey, Styles.paddingTop16]} />
                    }
                </View>
            </Fragment>

        )
    }

    // INLINE - COMPONENT render content
    const _renderContent = (data) => {
        return (
            <View>
                <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginHorizonktal16, Styles.overFlow, Styles.marginVertical16]}>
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

                    <View style={[Styles.paddingHorizontal16]}>
                        <PrimaryButton label={'Download'}
                            loading={apiLoading}
                            isDisabled={false}
                            onPress={() => _handleDownload(data)} />
                    </View>
                </View>
                <View style={[Styles.height1, Styles.width296, Styles.paddingHorizontal16, Styles.backgroundColorLightGrey, Styles.marginTop16, Styles.alignSelfCenter]} />
            </View>
        )
    }

    // handling download
    const _handleDownload = async (data) => {
        let is_valid = validateFields(data);
        if (is_valid == true) {
            if (Platform.OS == 'android') {
                let is_permission_enabled = await _checkPermission();
                if (is_permission_enabled == false) {
                    return;
                }
            }

            console.log('call api');
        }
    }

    // dates validation
    const validateFields = (data) => {
        const start_date = new Date(startDate);
        const end_date = new Date(endDate);
        if (data.id != 3) {
            if (startDate.length == 0) {
                Toast.show({ type: 'failure', text1: 'Start date is required' });
                return false;
            }
            if (endDate.length == 0) {
                Toast.show({ type: 'failure', text1: 'End date is required' });
                return false;
            }
            if (start_date > end_date) {
                Toast.show({ type: 'failure', text1: 'Start date must be less than end date' });
                return false;
            }
        }
        return true;
    }

    //handling the removing process of the member
    const _handleRemove = () => {
        console.log('remove');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* custom header */}
            <CustomHeader type={1}
                label={data.name} />

            {/* tab elements */}
            <View style={[Styles.marginTopMinus8]}>
                <CustomTab data={TAB_DATA}
                    spaceAround={true}
                    selectedTab={selectedTab}
                    onPress={_handleSelectTab} />
            </View>

            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                contentContainerStyle={Styles.flexGrowOne}
                style={[Styles.flexOne]}
                showsVerticalScrollIndicator={false}>

                <View style={[Styles.flexGrowOne, Styles.paddingTop32]}>
                    {
                        (selectedTab == 0) ?
                            // investment tab
                            <Fragment>
                                <SectionTitle title={'App investment'}
                                    bottom={8} />
                                <View style={[Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginBottom16, Styles.marginHorizontal16]} />

                                <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
                                    <FamilyCard data={data} />
                                </View>

                                <View>
                                    <ProcessingCard />
                                </View>

                                <View>
                                    <View style={[Styles.paddingTop8, Styles.marginBottom16, Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.alignItemsCenter]}>
                                        <View style={[Styles.width216]}>
                                            <Text style={[Styles.fontSize16, Styles.poppinsMedium, Styles.lineHeight24, Styles.colorBlack]}>
                                                {data.name}'s Holdings
                                            </Text>
                                        </View>
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.row, Styles.paddingVertical4, Styles.borderRadius16, Styles.backgroundColorLightViolet, Styles.paddingHorizontal10]}
                                            onPress={() => _handleHoldingModal(true)}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorBlue]}>
                                                {typeId == null ? 'All' : typeId == 1 ? 'Fund' : typeId == 2 ? 'Goal' : typeId == 3 ? 'Basket' : 'All'}
                                            </Text>
                                            <Icon name={'child-arrow'}
                                                size={CONSTANTS.Width24}
                                                color={COLORS.BLACK} />
                                        </TouchableOpacity>

                                    </View>

                                    {/* list of holdings */}
                                    <FlatList data={HOLDINGS}
                                        bounces={false}
                                        overScrollMode={'never'}
                                        style={[Styles.flexOne]}
                                        contentContainerStyle={[Styles.flexGrowOne, Styles.paddingBottom32, Styles.paddingHorizontal16]}
                                        initialNumToRender={5}
                                        showsVerticalScrollIndicator={false}
                                        keyExtractor={(item, i) => `key-${i}`}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <View style={[Styles.flexOne, Styles.paddingBottom16]}>
                                                    <PortfolioCard portfolio={item}
                                                        button={false}
                                                        onPress={_handlePortfolio} />
                                                </View>
                                            )
                                        }}
                                        ListEmptyComponent={() => {
                                            return (
                                                <View style={[Styles.alignItemsCenter, Styles.paddingTop86]}>
                                                    <EmptyScreen
                                                        image={require("../../../Assets/images/empty_screen.png")}
                                                        title={'No result found'}
                                                        message='There is nothing to show right now ' />
                                                </View>
                                            )
                                        }}
                                    />
                                </View>
                            </Fragment>
                            :
                            //profile of the selected family member
                            <Fragment>
                                <View>

                                    {/* member name and id */}
                                    <LinearGradient colors={['#E2E3FF', '#EADEFF']}
                                        style={[Styles.borderRadius16, Styles.marginHorizontal16]}>
                                        <View style={[Styles.paddingVertical16, Styles.paddingHorizontal16, Styles.alignSelfCenter]}>

                                            <View style={[Styles.row, Styles.alignSelfFlexStart, Styles.alignSelfCenter]}>
                                                <Image source={require('../../../Assets/images/profile.png')}
                                                    resizeMode="contain" />

                                                <View style={[Styles.flexOne, Styles.paddingLeft8, Styles.alignSelfCenter]}>
                                                    <Text style={[Styles.fontSize18, Styles.lineHeight24, Styles.poppinsSemiBold, Styles.colorBlack]}>
                                                        {data.name}
                                                    </Text>

                                                    <Text style={[Styles.fontSize14, Styles.lineHeight24, Styles.poppinsRegular, Styles.colorDarkishGrey]}>
                                                        Customer ID: IFSH0101
                                                    </Text>
                                                </View>
                                            </View>


                                        </View>
                                    </LinearGradient>

                                    {/* details of the member */}
                                    <View style={[Styles.marginTop16, Styles.lineHeight20, Styles.marginHorizontal16, Styles.borderRadius16, Styles.padding16, Styles.backgroundColorSmokeWhite]}>
                                        <View style={[Styles.row, Styles.paddingBottom16]}>
                                            <View style={[Styles.flexOne]}>
                                                <DetailData title={'Date of Birth'}
                                                    value={'09-12-1998'} />
                                            </View>
                                            <View style={[Styles.flexOne]}>
                                                <DetailData title={'Gender'}
                                                    value={'Female'} />
                                            </View>
                                        </View>
                                        <View style={[Styles.row, Styles.paddingBottom16]}>
                                            <View style={[Styles.flexOne]}>
                                                <DetailData title={'Marital status'}
                                                    value={'Married'} />
                                            </View>
                                            <View style={[Styles.flexOne]}>
                                                <DetailData title={'Phone number'}
                                                    value={'+91 9876765456'} />
                                            </View>
                                        </View>
                                        <View style={[Styles.row]}>
                                            <View style={[Styles.flexOne]}>
                                                <DetailData title={'Email address'}
                                                    value={'Annjay@gmail.com'} />
                                            </View>
                                        </View>
                                    </View>

                                    {/* reports */}
                                    <View style={[Styles.paddingTop24, Styles.paddingHorizontal16]}>
                                        <Text style={[Styles.fontSize16, Styles.lineHeight24, Styles.poppinsMedium, Styles.colorBlack]}>
                                            Download reports
                                        </Text>
                                        <View style={[Styles.backgroundColorSmokeWhite, Styles.borderRadius16, Styles.marginTop8, Styles.paddingBottom16]}>
                                            <Accordion activeSections={activeSection}
                                                touchableComponent={View}
                                                sections={REPORT_DETAILS}
                                                renderHeader={_renderHeader}
                                                renderContent={_renderContent} />
                                        </View>
                                    </View>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.paddingHorizontal16, Styles.paddingTop32, Styles.width178, Styles.paddingBottom86]}
                                        onPress={() => _handleRemove()}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsSemiBold, Styles.colorBlue]}>
                                            Remove from family
                                        </Text>
                                        <View style={[Styles.borderBottomWidth1, Styles.borderColorBlue,]} />
                                    </TouchableOpacity>
                                </View>
                            </Fragment>
                    }

                </View>
            </ScrollView>


            {
                (holdingsModalVisible == true) &&
                <HoldingsFilterModal show={holdingsModalVisible}
                    selectedId={typeId}
                    onClose={() => _closeModal()}
                    onChangeFilter={_handleChangeFilter} />
            }

        </SafeAreaView >
    )
}