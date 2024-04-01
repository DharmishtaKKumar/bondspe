
/* 
    File: fund-allocation.js
    Description: fund allocation card
    Author URI : https://evoqins.com
    Integration: @react-navigation/native
    Version: V1.1
*/

import React, { memo, useState, useEffect, Fragment } from 'react';
import { View, Text } from 'react-native';

// manual import
import { Styles } from '../../../Theme';

export default memo(FundAllocationCard);
function FundAllocationCard(props) {

    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);
    const [chartDetails, setChartDetails] = useState(props.chart);

    useEffect(() => {
        setData(props.data);
        console.log('data ==='), data;
    }, [props.data])

    return (
        <View style={[Styles.flexOne, props.enableHorizontalMargin && Styles.marginHorizontal16]}>
            {(type == 2) &&
                <>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack, Styles.paddingBottom8]}>
                        Market cap breakdown chart
                    </Text>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorLiteLightGrey, Styles.marginBottom16]}>
                        *The estimated returns are determined by analyzing the historical returns of the mutual funds.
                    </Text>
                </>
            }

            {/* progressBar minMax label */}
            <View style={[Styles.row, Styles.spaceBetween]}>
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorSecondaryGrey]}>
                    0
                </Text>

                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorSecondaryGrey]}>
                    100%</Text>
            </View>

            {/* progressBar wrapper */}
            {(props.type != 3) ?
                <View style={[Styles.row, Styles.height40, Styles.borderRadius12, Styles.overFlow, Styles.marginTop4]}>
                    {chartDetails.map((item, index) => {
                        let item_width = (item.allocation) ? item.allocation : item.percentage;
                        let item_color = (item.colour) ? item.colour : item.color;

                        return (
                            <View style={[Styles.height40, { width: `${item_width}%`, backgroundColor: item_color }]}
                                key={index} />
                        )
                    })
                    }
                </View>
                :
                <View style={[Styles.row, Styles.height40, Styles.borderRadius12, Styles.overFlow, Styles.marginTop4]}>
                    {data.map((item, index) => {
                        let item_width = (item.allocation) ? item.allocation : item.percentage;
                        let item_color = (item.colour) ? item.colour : item.color;

                        return (
                            <View style={[Styles.height40, { width: `${item_width}%`, backgroundColor: item_color }]}
                                key={index} />
                        )
                    })
                    }
                </View>
            }

            {/* progress Item list */}
            {
                (type != 3) ?
                    <Fragment>
                        <View style={[Styles.row, Styles.spaceBetween, Styles.overFlow, Styles.marginTop16]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.letterSpacingMinus2]}>
                                Name
                            </Text>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.letterSpacingMinus2]}>
                                {(type == 1) ? 'Allocation' : 'Distribution'}
                            </Text>
                        </View>

                        <View style={[Styles.overFlow]}>
                            {chartDetails.map((item, index) => {
                                let item_allocation = (item.allocation) ? item.allocation : item.percentage;
                                let item_color = (item.colour) ? item.colour : item.color;
                                let item_label = (item.label) ? item.label : item.asset_class;
                                return (
                                    <View style={[Styles.row, Styles.spaceBetween, (index == chartDetails.length - 1) ? Styles.marginTop8 : Styles.marginVertical8, Styles.alignItemsCenter]}
                                        key={index}>
                                        {/* legend and label */}
                                        <View style={[Styles.flexSeven, Styles.row, Styles.flexSeven, Styles.height24]}>
                                            <View style={[Styles.heightWidth24, Styles.center, Styles.marginRight4]}>
                                                <View style={[Styles.heightWidth10, Styles.borderRadius24, { backgroundColor: item_color }]} />
                                            </View>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                                                {item_label}
                                            </Text>
                                        </View>

                                        {/* allocation_% */}
                                        <Text style={[Styles.flexThree, Styles.poppinsRegular, Styles.textAlignCenter, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                                            {item_allocation}%
                                        </Text>
                                    </View>
                                )
                            }
                            )
                            }
                        </View>
                    </Fragment>
                    :
                    <View style={[Styles.flexOne, Styles.row, Styles.marginTop8]}>
                        {data.map((item, index) => {
                            return (
                                <View style={[Styles.row, Styles.alignItemsCenter]}>
                                    <View style={[Styles.heightWidth12, Styles.borderRadius12, Styles.marginRight8, { backgroundColor: item.color }]}>
                                    </View>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack, Styles.marginRight16]}>
                                        {item.name}
                                    </Text>
                                </View>
                            )
                        })}

                    </View>

            }

        </View >
    )
}