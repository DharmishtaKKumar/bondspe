
/*
 * File: progress-bar.js
 * Description:  progress-bar with label
 * Author URL: https://evoqins.com
 * Integration: NA
 * Version:V1.1
*/

import React, { memo, useState, useEffect } from 'react';
import { TouchableOpacity, View, ImageBackground, Text } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

export default memo(ProgressBarCard);
function ProgressBarCard(props) {

    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);

    useEffect(() => {
        setData(props.data);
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
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorSecondaryGrey]}>0</Text>

                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorSecondaryGrey]}>100%</Text>
            </View>

            {/* progressBar wrapper */}
            <View style={[Styles.row, Styles.height35, Styles.borderRadius12, Styles.overFlow, Styles.marginTop8]}>
                {data.map((item, index) => {
                    let item_width = item.allocation;
                    let item_color = item.colour;

                    return (
                        <View style={[Styles.height35, { width: item_width, backgroundColor: item_color }]}
                            key={index} />
                    )
                }
                )
                }
            </View>

            {/* progress Item list */}
            <>
                <View style={[Styles.row, Styles.spaceBetween, Styles.overFlow, Styles.marginTop24]}>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.letterSpacingMinus2]}>Name</Text>
                    <Text style={[Styles.poppinsSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack, Styles.letterSpacingMinus2]}>{(type == 1) ? 'Allocation' : 'Distribution'}</Text>
                </View>

                <View style={[Styles.overFlow]}>
                    {data.map((item, index) => {
                        let item_allocation = item.allocation;
                        let item_color = item.colour;
                        let item_label = item.label;
                        return (
                            <View style={[Styles.row, Styles.spaceBetween, (index == data.length - 1) ? Styles.marginTop8 : Styles.marginVertical8, Styles.alignItemsCenter]}
                                key={index}>
                                {/* legend and label */}
                                <View style={[Styles.row, Styles.height24, Styles.spaceBetween]}>
                                    <View style={[Styles.heightWidth24, Styles.center, Styles.marginRight4]}>
                                        <View style={[Styles.heightWidth10, Styles.borderRadius24, { backgroundColor: item_color }]} />
                                    </View>
                                    <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                                        {item_label}
                                    </Text>
                                </View>

                                {/* allocation_% */}
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlack]}>
                                    {item_allocation}
                                </Text>
                            </View>
                        )
                    }
                    )
                    }
                </View>
            </>


        </View>
    )
}