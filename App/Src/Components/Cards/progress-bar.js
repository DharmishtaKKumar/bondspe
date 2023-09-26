
/*
 * File: progress-bar.js
 * Description:  progress-bar with label
 * Author URL: https://evoqins.com
 * Integration: NA
 * Version:V1.1
*/

import React, { memo, useState } from 'react';
import { TouchableOpacity, View, ImageBackground, Text } from 'react-native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';

export default memo(ProgressBarCard);
function ProgressBarCard(props) {
    
    const [data, setData] = useState(props.data);

    return (
        <View style={[Styles.flexOne, Styles.alignItemsFlexEnd]}>
           <View style={[Styles.row, Styles.height35, Styles.flexOne, Styles.marginTop24]}>
                {
                    data.map((item, index) => {
                        <View style={[Styles.height35, {width: item.allocation, backgroundColor: item.allocation}]} 
                            key={index}/>
                    }
                    )
                }
            </View>

        </View>
    )
}