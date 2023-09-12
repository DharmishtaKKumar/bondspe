
/* File : calculator.js
 * Description : calculator file
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
*/


import React, { memo, useEffect, useState } from 'react';
import { View, Text } from 'react-native'

// manual import

import { Styles, CONSTANTS } from '../../../Theme';
import { _amountInWords, _formatToRupees } from "../../../Helper/converter";

export default memo(Calculator)
function Calculator(props) {

    // useState variable
    const [data, setData] = useState(props.data);
    const [graphHeights, setGraphHeights] = useState({});

    useEffect(() => {
        let max_retruns = Math.max(...[props.data.indexFund, props.data.otherFund]);
        console.log('max_retruns ::=>', max_retruns);
        setGraphHeights({
            index_fund: _getGraphHeight(props.data.indexFund, max_retruns),
            other_fund: _getGraphHeight(props.data.otherFund, max_retruns)
        })
        setData(props.data);
    }, [props.data]);


    // helper function to find the graph height
    function _getGraphHeight(item_returns, max_returns) {
        let canvas_height = CONSTANTS.Width81;
        let calculated_height = (canvas_height) * item_returns / max_returns;
        if (calculated_height > canvas_height) {
            return calculated_height = canvas_height
        }
        return calculated_height;
    }

    console.log("graphHeights::=>", graphHeights.index_fund);

    return (
        <View style={[Styles.justifyFlexEnd, Styles.marginTop24]}>
            <View style={[Styles.row, Styles.spaceAround, Styles.alignItemsFlexEnd, Styles.borderBottomWidth1, Styles.borderColorLightGrey, Styles.marginTop24]}>
                <View style={[Styles.height109, Styles.center,Styles.justifyFlexEnd]}>
                    <Text style={[Styles.InterMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                        ₹<Text style={[Styles.poppinsMedium]}>{data?.indexFund < 100000 ? _formatToRupees(data?.indexFund) : _amountInWords(data?.indexFund)}</Text>
                    </Text>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorSeeGreen, Styles.marginTop4]}>
                        Avg. 14.5% returns
                    </Text>

                    <View style={[Styles.Width35, Styles.backgroundColorGreen, Styles.marginTop4, { height: (graphHeights.index_fund > 0) ? `${graphHeights.index_fund} %` : '20%' }]} />
                </View>
                <View style={[Styles.height109, Styles.center,Styles.justifyFlexEnd]}>
                    <Text style={[Styles.InterMedium, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlack]}>
                        ₹<Text style={[Styles.poppinsMedium]}>{data?.otherFund < 100000 ? _formatToRupees(data?.otherFund) : _amountInWords(data?.otherFund)}</Text>
                    </Text>
                    <Text style={[Styles.poppinsRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorSeeGreen, Styles.marginTop4]}>
                        Avg. 14.5% returns
                    </Text>

                    <View style={[Styles.Width35, Styles.backgroundColorLevenderMist, Styles.marginTop4, { height: (graphHeights.other_fund > 0) ? `${graphHeights.other_fund} %` : '20%' }]} />
                </View>
            </View>
            <View style={[Styles.row, Styles.spaceAround, Styles.marginTop8]}>
                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight14, Styles.colorBlue, Styles.paddingLeft16]}>
                    Index funds
                </Text>
                <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorLightBlack]}>
                    Other mutual funds
                </Text>
            </View>
        </View>
    )

}