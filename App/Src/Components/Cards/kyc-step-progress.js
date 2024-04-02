
/*
 * File: kyc-step-progress.js
 * Description:  kyc step progress-bar with label
 * Author URL: https://evoqins.com
 * Integration: NA
 * Version:V1.1
*/

import React, { memo, useState } from 'react';
import { View, Text } from 'react-native';

// manual import
import { COLORS, Styles } from '../../../Theme';

export default memo(KYCStepProgressCard);
function KYCStepProgressCard(props) {
    
    const TotalSteps = props.totalStep;
    const CurrentSteps = props.currentStep;
    const [progressWidth, setProgressWidth] = useState(calculatePercentage(props.currentStep, props.totalStep));

    // calculate percentage
    function calculatePercentage(currentStep, totalSteps) {
        // Checking inputs are valid
        if (totalSteps <= 0 || currentStep <= 0) {
            // return '2%'; ///? 2% To give little fill journey started feel
            return '0%';
        };
    
        const percentage = (currentStep / totalSteps) * 100;
        
        ///? To give gap for almost-completed feel
        // if (percentage === 100) {
        //     return '98%';
        // }

        return percentage + "%";
    };

    return (
        <View style={[Styles.flexOne, Styles.alignItemsFlexEnd]}>
            <View style={[Styles.fullWidth, Styles.height6, Styles.backgroundColorLightViolet, Styles.borderRadius10, Styles.marginBottom8]}>
                <View style={[Styles.height6, Styles.backgroundColorLightViolet, Styles.borderRadius10, {backgroundColor: COLORS.BLUE, width: progressWidth}]} />
            </View>

            <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorBlue, Styles.textAlignFlexEnd]}>
                Step {CurrentSteps} of {TotalSteps}
            </Text>
        </View>
    )
}