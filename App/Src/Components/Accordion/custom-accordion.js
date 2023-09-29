/*
 *   File : custom-accordion.js
 *   Author URI : https://evoqins.com
 *   Description : Accordion component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useState, Fragment } from 'react';
import { View, Text, TouchableOpacity, FlatList,  ImageBackground } from 'react-native';
import Accordion from 'react-native-collapsible/Accordion';

// manual import
import { CONSTANTS, Styles, COLORS } from '../../../Theme';

const SECTIONS = [
    {
        title: 'How do I get started?',
        content: 'Download IndexFund Sahi Hai  from the App Store or Google Play. Sign up, complete your profile, and start exploring investment options.',
    },
    {
        title: 'How does Index fund sahi hai work?',
        content: 'You can track your investments within the app. We provide real-time updates on the value of your holdings and historical performance.',
    },
    {
        title: "What's the minimum investment amount?",
        content: 'You can track your investments within the app. We provide real-time updates on the value of your holdings and historical performance.',
    },
    {
        title: 'How are returns calculated?',
        content: 'You can track your investments within the app. We provide real-time updates on the value of your holdings and historical performance.',
    },
    {
        title: 'How does Index fund sahi hai work?',
        content: 'You can track your investments within the app. We provide real-time updates on the value of your holdings and historical performance.',
    },
  ];

export default function CustomAccordion(props) {

    // state variables
    const [title, setTitle] = useState(['']);
    const [sectionData, setSectionData] = useState([]);
    const [activeSection, setActiveSection] = useState([]);

    // function - handle open & close Accordion
    function _handleSectionSelection(content, index, isActive) {
        if (isActive) {
            setActiveSection([]);
        } else {
            setActiveSection([index]);
        };
    };

    // function - onChage section
    function UpdateChildSection(section) {
        console.log("section  ::", {section});
        // setActiveParentSection(section);
    };

    // Section-List Header jsx
    function SectionHeader(content, index, isActive, sections) {
        console.log("dat ||", index, isActive);
        return (
            <>
                {/* Title and Arrow-Icon */}
                <View style={[ Styles.paddingVertical16, Styles.justifyCenter, [props.enableMarginHorizontal && Styles.marginHorizontal16]]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style= {[Styles.flexOne, Styles.row, Styles.spaceBetween, Styles.backgroundColorWhite,  Styles.alignItemsCenter]}
                        hitSlop= {CONSTANTS.lowHitSlop}
                        onPress= {() => _handleSectionSelection(content, index, isActive) }>
                            
                            <Text style= {[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight26, Styles.colorBlack]}>{content.title}</Text>

                            <View style={[Styles.heightWidth24, Styles.center]}>
                                <Icon name={'back-arrow'}
                                    size={CONSTANTS.Width10}
                                    color={COLORS.BLACK}
                                    style={[ isActive ? {transform: [{ rotate: "90deg"}] } : {transform: [{ rotate: "270deg"}]}]} />
                            </View>
                    </TouchableOpacity>

                </View>
                
                {/* seperator-line */}
                {
                    !isActive &&
                        <View style={[Styles.height1, Styles.width328, Styles.backgroundColorLightGrey, Styles.alignSelfCenter]}/>
                }
            </>
        )
    };

    // Section-List content jsx
    function SectionContent(content, index, isActive, sections) {
        console.log("cont ||", index,  content.content, isActive);
        return (
            <View style={[ Styles.backgroundColorWhite, Styles.overFlow]}>

                <View style={[ Styles.row, Styles.spaceBetween, Styles.width328, Styles.paddingLeft16]}>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorLightBlack]}>
                            {content.content} 
                    </Text>
                </View>

                {/* seperator-line */}
                {
                    isActive &&
                        <View style={[Styles.height1, Styles.width328, Styles.backgroundColorLightGrey, Styles.marginTop16, Styles.alignSelfCenter]}/>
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
