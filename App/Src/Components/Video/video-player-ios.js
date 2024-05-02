/* 
 * File : video-player-ios.js
 * Description : video player for ios
 * Author URI : https://evoqins.com
 * Integrations : react-native-video-player
 * Version : v1.1
 */

import React, { useState, useEffect, forwardRef } from "react";
import { View, Text, Image, TouchableOpacity, Platform } from 'react-native';
import VideoPlayer from 'react-native-video-player';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function VideoPlayerIos(props) {
    return (
        <VideoPlayer video={props.videoSource}
            videoWidth={CONSTANTS.Width328}
            videoHeight={CONSTANTS.Width336}
            disableFullscreen={false}
            hideControlsOnStart={true}
            resizeMode={'cover'}
            style={[Styles.width328, Styles.height336]}
            paused={false}
            ref={props.playerRef} />
    )
}