/*
 *   File : custom-accordion.js
 *   Author URI : https://evoqins.com
 *   Description : Accordion component
 *   Integrations : react-native-collapsible/Accordion
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Accordion from 'react-native-collapsible/Accordion';

// manual import
import { CONSTANTS, Styles, COLORS } from '../../../Theme';

const SECTIONS = [
    {
        title: 'How do I get started?',
        content: 'Go to AppStore or Play Store and download the INDEX FUNDS SAHI HAI app. Sign up with your phone number, complete your profile, and start exploring the goals/funds.',
    },
    {
        title: 'How does Index Funds Sahi Hai work?',
        content: 'You can track your investments within the app. We provide real-time updates on the value of your holdings and historical performance.',
        // contentNo: true,
        // steps: [
        //     {
        //         stepNo: 'Step 1',
        //         content: `Here's your first step toward smart investment - Create your account.`,
        //     },
        //     {
        //         stepNo: 'Step 2',
        //         content: 'Get assistance in goal-based planning with an intelligent asset allocation approach'
        //     },
        //     {
        //         stepNo: 'Step 3',
        //         content: 'Invest, track your portfolio, and manage taxation anytime, anywhere'
        //     },
        //     {
        //         stepNo: 'Step 4',
        //         content: 'Disciplined rebalance and strategic review for sustained investment returns. '
        //     },
        // ]


    },
    {
        title: "What is the minimum investment amount?",
        content: 'The minimum investment for SIP is 20K, and lumpsum is 1L.',
    },
    {
        title: 'How safe is investing with Index Funds Sahi Hai app?',
        content: 'Index Funds Sahi Hai platform is regulated by SEBI/AMFI; all the money is directly invested in index funds, etc., in your name; also, the platform offers the highest grade security for your personal data.',
    },
    {
        title: 'How can you verify your statements?',
        content: 'All investment data showing in our application can be verified with CDSL or NDSL or with mutual fund company statements.',
    },
    {
        title: 'Why Index Funds Sahi Hai platform?',
        content: `It is one of India's exclusive index-based investment platforms, offering 30* additional savings on investment. The platform also assists you with disciplined rebalance and intelligent asset allocations.`
    }
];

export default function CustomAccordion(props) {

    // state variables
    const [title, setTitle] = useState(['']);
    const [sectionData, setSectionData] = useState([]);
    const [activeSection, setActiveSection] = useState([]);
    // const [optionData, setOptionData] = useState([]);


    // function - handle open & close Accordion
    function _handleSectionSelection(content, index, isActive) {
        if (isActive) {
            setActiveSection([]);
        } else {
            setActiveSection([index]);
        };
    };

    // function - onChange section
    function UpdateChildSection(section) {
        // console.log("section  ::", {section});
    };

    // Section-List Header jsx
    function SectionHeader(content, index, isActive, sections) {
        return (
            <>
                {/* Title and Arrow-Icon */}
                <View style={[Styles.paddingVertical16, Styles.justifyCenter, [props.enableMarginHorizontal && Styles.marginHorizontal16]]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.flexOne, Styles.row, Styles.spaceBetween, Styles.backgroundColorWhite, Styles.alignItemsCenter]}
                        hitSlop={CONSTANTS.lowHitSlop}
                        onPress={() => _handleSectionSelection(content, index, isActive)}>

                        <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight26, Styles.colorBlack]}>{content.title}</Text>

                        <View style={[Styles.heightWidth24, Styles.center]}>
                            <Icon name={'back-arrow'}
                                size={CONSTANTS.Width10}
                                color={COLORS.BLACK}
                                style={[isActive ? { transform: [{ rotate: "90deg" }] } : { transform: [{ rotate: "270deg" }] }]} />
                        </View>
                    </TouchableOpacity>

                </View>

                {/* separator-line */}
                {
                    (isActive == false) &&
                    <View style={[Styles.height1, Styles.width328, Styles.backgroundColorLightGrey, Styles.alignSelfCenter]} />
                }
            </>
        )
    };



    // function filterData() {
    //     SECTIONS.filter(section => section.steps).map((item, index) => {
    //         setOptionData(item.steps);
    //     });
    // }

    // Section-List content jsx
    function SectionContent(content, index, isActive, sections) {
        return (
            <View style={[Styles.backgroundColorWhite, Styles.overFlow]}>

                <View style={[Styles.row, Styles.spaceBetween, Styles.width328, Styles.paddingLeft16]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack]}>
                        {content.content}
                    </Text>
                </View>
                {/* <View style={[Styles.paddingLeft16]}>
                    {
                        (content.contentNo == true) ?

                            optionData.map((item, index) => {
                                return (
                                    <View style={[Styles.row, Styles.spaceBetween,  Styles.width328]}>
                                        <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack]}>
                                            {`${item.stepNo}: `}
                                        </Text>
                                        <View style={[ Styles.width277]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack]}>
                                                {item.content}
                                            </Text>
                                        </View>
                                    </View>
                                )
                            })

                            :
                            <View style={[Styles.row, Styles.spaceBetween, Styles.width328]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack]}>
                                    {content.content}
                                </Text>
                            </View>
                    }
                </View> */}



                {/* separator line */}
                {
                    (isActive == true) &&
                    <View style={[Styles.height1, Styles.width328, Styles.backgroundColorLightGrey, Styles.marginTop16, Styles.alignSelfCenter]} />
                }
            </View>
        )
    };

    return (
        <View>
            {/* accordion*/}
            <Accordion activeSections={activeSection}
                sections={SECTIONS}
                sectionContainerStyle={[Styles.backgroundColorWhite]}
                touchableComponent={View}
                renderHeader={SectionHeader}
                renderContent={SectionContent}
                onChange={UpdateChildSection} />
        </View>
    );
}
