/* 
    File: youtube-player.js
    Description: youtube player
    Author URI : https://evoqins.com
    Integration: react-native-toast-message, react-native-youtube-iframe
    Version: V1.1
*/

import React, { useCallback, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Image, TouchableOpacity } from 'react-native';
import YoutubePlayer from "react-native-youtube-iframe";

// manual import
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { useNavigation } from "@react-navigation/native";

export default function YoutubeVideoPlayer(props) {

    // navigation variables
    const navigation = useNavigation();

    // useState variables
    const [playing, setPlaying] = useState(false);

    const onStateChange = useCallback((state) => {
        if (state === "ended") {
            setPlaying(false);
        }
    }, []);

    // closing the player
    const _close = () => {
        navigation.goBack();
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorBlack]}
            edges={CONSTANTS.edges}>
            <View style={[Styles.flexOne, Styles.backgroundColorBlack]}>

                {/* close button */}
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _close()}
                    style={[Styles.heightWidth40, Styles.borderRadius100, Styles.center, Styles.marginVertical24, Styles.alignSelfFlexEnd, Styles.backgroundColorWhite]}>
                    <Icon name={'close-circle'}
                        size={CONSTANTS.Width24}
                        color={COLORS.BLACK} />
                </TouchableOpacity>

                {/* youtube video player */}
                <YoutubePlayer height={300}
                    width={Styles.fullWidth}
                    play={playing}
                    videoId={props.route.params.id}
                    onReady={() => setPlaying(true)}
                    onChangeState={onStateChange} />
            </View>
        </SafeAreaView>
    )
}