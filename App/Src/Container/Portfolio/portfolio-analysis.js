/* 
    File: portfolio-analysis.js
    Description: portfolio analysis page
    Author URI : https://evoqins.com
    Integration: @react-navigation/native, react-native-collapsible
    Version: V1.1
*/

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, Image, TouchableOpacity, StatusBar, ActivityIndicator, ScrollView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useIsFocused } from '@react-navigation/native';
import { SafeAreaView } from "react-native-safe-area-context";
import Accordion from 'react-native-collapsible/Accordion';
import { Chart, VerticalAxis, HorizontalAxis, Line } from 'react-native-responsive-linechart'
import Toast from "react-native-toast-message";

//manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { Service } from "../../../Service";
import { Store } from "../../../Store";
import { PortfolioFilterModal } from "../../Components/Modal";
import { IFSHIndicator } from "../../Components/Activity-Indicator";

const FAMILY_LIST = [
    {
        id: null,
        name: 'All'
    },
    {
        id: -1,
        name: 'My portfolio'
    },
];

// portfolio filter
const PORTFOLIO_FILTER = [
    {
        id: null,
        name: 'All'
    },
    {
        id: 1,
        name: 'Your Investment'
    },
    {
        id: 2,
        name: 'External Investment'
    },
];

export default function PortfolioAnalysis(props) {

    //navigation variable
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    // useState variables
    const [pageLoading, setPageLoading] = useState(true);
    const [activeSection, setActiveSection] = useState([]);
    const [selectedTenure, setSelectedTenure] = useState('All');
    const [analysisData, setAnalysisData] = useState(null);
    const [tennuresList, setTennuresList] = useState([]);
    const [chartData, setChartData] = useState({});
    const [minMaxBySection, setMinMaxBySection] = useState({});
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [familyMembersList, setFamilyMembersList] = useState(FAMILY_LIST);
    const [familyId, setFamilyId] = useState(props.route.params?.family_id ?? null);
    const [investmentType, setInvestmentType] = useState(props.route.params?.investment_type ?? PORTFOLIO_FILTER[0].id);

    useEffect(() => {
        if (isFocused) {
            _getAnalysis();
        }
    }, [isFocused, familyId, investmentType]);

    //Function - to handle holding modal 
    const _handleHoldingModal = (status) => {
        setFilterModalVisible(status);
    }

    //Function to handle the holding modal close
    const _closeModal = (status) => {
        setFilterModalVisible(status);
    }

    // holding filter ID
    const _handleChangeFilter = async (selected_family, selected_investment_type) => {
        await Store.dispatch({ type: 'UPDATE_PORTFOLIO_FILTER', payload: { family_id: selected_family[0], investment_type: selected_investment_type[0] } });
        setFamilyId(selected_family[0]);
        setInvestmentType(selected_investment_type[0]);
        setFilterModalVisible(false);
    }

    // handling faq accordian
    const _handleDistribution = (index, is_active) => {
        if (is_active) {
            setActiveSection(activeSection.filter((item) => item != index));
        } else {
            setActiveSection(activeSection.concat(index));
        }
    }

    const handleTenure = (tenure) => {
        setSelectedTenure(tenure);
    }

    // API - portfolio analysis details
    const _getAnalysis = async () => {

        // kill api and relead if params available
        let filters = await Store.getState().Reducer.PORTFOLIO_FILTER;
        if (filters?.family_id != familyId || filters?.investment_type != investmentType) {
            setFamilyId(filters?.family_id);
            setInvestmentType(filters?.investment_type);
            return;
        }

        let api = 'dashboard/portfolio/analysis';
        let is_get = false;
        let params = {
            family_detail_id: familyId,
            investment_type: investmentType
        }

        try {
            setPageLoading(true);
            let response = await Service(is_get, api, params, undefined, true);
            console.log(api, 'response |', JSON.stringify(response), params);

            if (response.status_code == 200) {
                setAnalysisData(response.data);
                let graph_data = Object.fromEntries(
                    Object.entries(response.data?.graph?.data).map(([key, arr]) => [
                        key,
                        arr.map((item, index) => ({
                            ...item,
                            x: index,
                            y: item?.value,
                        }))
                    ])
                );
                setChartData(graph_data);

                let tenures = Object.keys(graph_data);
                setTennuresList(tenures);
                setSelectedTenure(tenures[tenures?.length - 1]);

                const min_max_by_section = Object.fromEntries(
                    Object.entries(response.data?.graph?.data).map(([key, arr]) => {
                        const values = arr.map(item => item?.value);
                        return [
                            key,
                            {
                                min: Math.min(...values),
                                max: Math.max(...values),
                            },
                        ];
                    })
                );
                setMinMaxBySection(min_max_by_section);

                let family_list = Store.getState().Reducer.FAMILY_MEMBERS_LIST;
                if (family_list?.length != 0) setFamilyMembersList(family_list);
                setPageLoading(false);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setTimeout(() => {
                    navigation.goBack();
                }, 2000);
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // Inline component - faq header
    function _renderHeader(section, index, isActive) {
        return (
            <View style={[Styles.paddingVertical12, (!isActive) && [Styles.borderBottomWidth1, { borderBottomColor: '#EBEBEB' }]]}>
                <TouchableOpacity style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}
                    activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleDistribution(index, isActive)}>
                    <View style={[Styles.rowCenter]}>
                        <View style={[Styles.heightWidth16, Styles.borderRadius4, Styles.marginRight8, { backgroundColor: section.color }]} />
                        <Text style={[Styles.interRegular, Styles.fontSize14, Styles.lineHeight24, { color: '#000000' }]}>
                            {section.name}
                        </Text>
                    </View>

                    <View style={[Styles.rowCenter]}>
                        <Text style={[Styles.interRegular, Styles.fontSize14, Styles.lineHeight24, Styles.marginRight8, { color: '#000000' }]}>
                            {section.percentage_text}
                        </Text>
                        <Icon name={'chevron-down'}
                            size={CONSTANTS.Width16}
                            style={isActive ? Styles.transForm180 : []}
                            color={'#151515'} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    };

    // Inline component - faq content
    const _renderContent = (section, index, isActive) => {
        return (
            <View style={[Styles.paddingTop2, (isActive) ? [Styles.borderBottomWidth1, { borderBottomColor: '#EBEBEB' }, Styles.paddingBottom8] : [Styles.marginBottom16]]}>
                <FlatList data={section?.funds}
                    bounces={false}
                    overScrollMode={'never'}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item, i) => `key-${i}`}
                    renderItem={({ item, index }) => {
                        return (
                            <View style={[Styles.row, Styles.alignItemsFlexStart, Styles.spaceBetween, Styles.paddingHorizontal16, section?.funds?.length - 1 ? [Styles.marginBottom16] : [Styles.marginBottom8]]}>
                                <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interMedium, Styles.colorBlack, Styles.flexOne]}>
                                    {item?.fund_name}
                                </Text>
                                <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.interSemiBold, Styles.colorBlack, Styles.marginLeft20]}>
                                    {item?.allocation_percentage_text ?? ''}
                                </Text>
                            </View>
                        )
                    }} />
            </View>
        )
    }

    //the touching point on the graph
    const CustomToolTip = (tooltip_props) => {
        let x = tooltip_props?.position?.x ?? 0;
        let y = tooltip_props?.position?.y ?? 0;

        return (
            <View style={[Styles.activeZindex]}>
                <View style={[Styles.position, {
                    top: CONSTANTS.Width4,
                    left: (x) > CONSTANTS.Width154 ? x - CONSTANTS.Width150 : x + 10
                }]}>
                    <Text style={[Styles.interMedium, Styles.fontSize10, Styles.lineHeight14, { color: '#586274' }]}>
                        Return <Text style={[tooltip_props?.value?.value > 0 ? [{ color: '#04B488' }] : [{ color: COLORS.TOAST_RED }]]}>{tooltip_props?.value?.value > 0 ? '+' : ''}{tooltip_props?.value?.value}</Text> | on {tooltip_props?.value?.date}
                    </Text>
                </View>

                <View style={[{ width: CONSTANTS.Width1, height: CONSTANTS.Width210, backgroundColor: '#E3E9FF', left: x }, Styles.position]} />
                <Image source={require('../../../Assets/images/graph_point.png')}
                    style={[Styles.heightWidth16, Styles.position, { top: y - CONSTANTS.Width8, left: x - CONSTANTS.Width8 }]} />
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorMilkWhite]}
            edges={CONSTANTS.edges}>

            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.padding16]}>
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => navigation.goBack()}>
                        <Icon name={'chevron-down'}
                            size={CONSTANTS.Width20}
                            color={COLORS.BLACK}
                            style={Styles.transForm90} />
                    </TouchableOpacity>
                    <Text style={[Styles.poppinsRegular, Styles.marginLeft4, Styles.fontSize14, Styles.lineHeight22, Styles.colorOrngoonGreen]}>
                        Portfolio Analysis
                    </Text>
                </View>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.rowCenter, Styles.paddingVertical4, Styles.paddingHorizontal6, Styles.borderWidth2, Styles.borderRadius15, { borderColor: '#E9E9EB' }]}
                    onPress={() => _handleHoldingModal(true)}>
                    <Icon name={'sort'}
                        size={CONSTANTS.Width16}
                        color={'#44475B'}
                        style={[Styles.marginRight4]} />

                    <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight18, { color: '#44475B' }]}>
                        Filter by: {investmentType == 2 ? 'External' : familyId != null ? familyMembersList?.filter((item) => item?.id == familyId)[0]?.name : 'All'}
                    </Text>

                    <Icon name={'child-arrow'}
                        size={CONSTANTS.Width16}
                        color={'#44475B'} />
                </TouchableOpacity>
            </View>

            {
                (pageLoading) ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        {/* <ActivityIndicator color={COLORS.BLUE}
                            size={CONSTANTS.Width24} /> */}
                        <IFSHIndicator type={2} />
                    </View>
                ) : (
                    <View style={[Styles.flexOne]}>
                        <ScrollView bounces={false}
                            overScrollMode={'never'}
                            keyboardShouldPersistTaps={'always'}
                            showsVerticalScrollIndicator={false}>
                            <View style={[Styles.paddingHorizontal16]}>

                                <View style={[Styles.paddingVertical16, Styles.borderRadius16, Styles.backgroundColorSmokeWhite, Styles.marginBottom16]}>
                                    <View style={[Styles.paddingHorizontal16, Styles.marginBottom8, Styles.rowCenter, Styles.spaceBetween]}>
                                        <View>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                Portfolio value
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, { color: '#1D1B20' }]}>
                                                {analysisData?.summary?.portfolio_value_text}
                                            </Text>
                                        </View>

                                        <View>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorLightBlack]}>
                                                Invested value
                                            </Text>
                                            <Text style={[Styles.interSemiBold, Styles.fontSize12, Styles.lineHeight22, Styles.textAlignRight, { color: '#1D1B20' }]}>
                                                {analysisData?.summary?.invested_value_text}
                                            </Text>
                                        </View>
                                    </View>

                                    {
                                        (chartData[selectedTenure]?.length > 2) ? (
                                            <Fragment>
                                                <Chart style={{ height: CONSTANTS.Width210, marginHorizontal: CONSTANTS.Width8 }}
                                                    xDomain={{ min: 0, max: chartData[selectedTenure]?.length }}
                                                    yDomain={{ min: minMaxBySection[selectedTenure]?.min, max: minMaxBySection[selectedTenure]?.max + 300 }}>

                                                    <VerticalAxis theme={{ axis: { stroke: { color: '#E3E9FF', width: CONSTANTS.Width2 } } }} />
                                                    <HorizontalAxis theme={{ axis: { stroke: { color: '#E3E9FF', width: CONSTANTS.Width2 } } }} />

                                                    <Line data={chartData[selectedTenure]}
                                                        smoothing={'cubic-spline'}
                                                        theme={{ stroke: { color: COLORS.BLUE, width: CONSTANTS.Width2 } }}
                                                        tooltipComponent={<CustomToolTip />} />
                                                </Chart>

                                                <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop6]}>
                                                    <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight12, { color: '#000000' }]}>
                                                        {chartData[selectedTenure][0]?.date}
                                                    </Text>
                                                    <Text style={[Styles.interRegular, Styles.fontSize10, Styles.lineHeight12, { color: '#000000' }]}>
                                                        {chartData[selectedTenure][chartData[selectedTenure]?.length - 1]?.date}
                                                    </Text>
                                                </View>
                                            </Fragment>
                                        ) : <View style={[{ height: CONSTANTS.Width226 }]} />
                                    }

                                    <View style={[Styles.rowCenter, Styles.marginTop12, Styles.marginHorizontal32, Styles.spaceBetween, Styles.borderRadius16, Styles.backgroundColorWhite, Styles.paddingHorizontal16, Styles.paddingVertical8]}>
                                        {
                                            tennuresList?.map((item, index) => {

                                                let is_selected = item == selectedTenure;
                                                return (
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        onPress={() => handleTenure(item)}
                                                        style={[Styles.paddingVertical4, Styles.paddingHorizontal6, is_selected && [Styles.borderRadius8, Styles.backgroundColorLightViolet]]}>
                                                        <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorOrngoonGreen, is_selected && [Styles.poppinsSemiBold, Styles.colorBlue]]}>
                                                            {item}
                                                        </Text>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                    </View>
                                </View>

                                {
                                    (analysisData?.category_distribution?.length > 0) && (
                                        <Fragment>
                                            <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }]}>
                                                Category distribution
                                            </Text>

                                            <View style={[Styles.rowCenter, Styles.height16, Styles.borderRadius4, Styles.width328, Styles.marginBottom8, Styles.marginTop10]}>
                                                {
                                                    analysisData?.category_distribution?.map((item, index) => <View key={index} style={[Styles.height16, index == 0 && [Styles.borderTopLeftRadius4, Styles.borderBottomLeftRadius4], index == analysisData?.category_distribution?.length - 1 && [Styles.borderTopRightRadius4, Styles.borderBottomRightRadiu4], { width: CONSTANTS.Width328 * (item?.percentage / 100), backgroundColor: item?.color }]} />)
                                                }
                                            </View>

                                            <Accordion activeSections={activeSection}
                                                touchableComponent={View}
                                                sections={analysisData?.category_distribution}
                                                containerStyle={[Styles.marginBottom16]}
                                                renderHeader={_renderHeader}
                                                renderContent={_renderContent} />
                                        </Fragment>
                                    )
                                }

                                {
                                    (analysisData?.market_cap_breakdown?.length > 0) && (
                                        <Fragment>
                                            <Text style={[Styles.interMedium, Styles.fontSize16, Styles.lineHeight24, { color: '#1D1B20' }]}>
                                                Market cap breakdown
                                            </Text>

                                            <View style={[Styles.rowCenter, Styles.height16, Styles.borderRadius4, Styles.width328, Styles.marginBottom8, Styles.marginTop10]}>
                                                {
                                                    analysisData?.market_cap_breakdown?.map((item, index) => <View key={index} style={[Styles.height16, index == 0 && [Styles.borderTopLeftRadius4, Styles.borderBottomLeftRadius4], index == analysisData?.market_cap_breakdown?.length - 1 && [Styles.borderTopRightRadius4, Styles.borderBottomRightRadiu4], { width: CONSTANTS.Width328 * (item?.percentage / 100), backgroundColor: item?.color }]} />)
                                                }
                                            </View>

                                            <Accordion activeSections={activeSection}
                                                touchableComponent={View}
                                                sections={analysisData?.market_cap_breakdown}
                                                containerStyle={[Styles.marginBottom16]}
                                                renderHeader={_renderHeader}
                                                renderContent={_renderContent} />
                                        </Fragment>
                                    )
                                }
                            </View>
                        </ScrollView>
                    </View>
                )
            }

            {
                (filterModalVisible == true) &&
                <PortfolioFilterModal show={filterModalVisible}
                    familyList={familyMembersList}
                    familyId={[familyId]}
                    investmentType={[investmentType]}
                    onClose={() => _closeModal()}
                    onChangeFilter={_handleChangeFilter} />
            }
        </SafeAreaView>
    )
}