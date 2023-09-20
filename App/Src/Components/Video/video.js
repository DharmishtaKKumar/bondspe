
/* 
 * File : video.js
 * Description : video player
 * Author URI : https://evoqins.com
 * Integrations : react-native-video, react-native-orientation-locker
 * Version : v1.1
 */

import React, { useRef, useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Video from 'react-native-video';
import Orientation from 'react-native-orientation-locker';

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default function VideoCard(props) {

    const [clicked, setClicked] = useState(false);
    const [paused, setPaused] = useState(true);
    const [reachEnd, setReachEndStatus] = useState(false);
    const [progress, setProgress] = useState(null);
    const [fullScreen,setFullScreen]=useState(false);
    const ref = useRef();

    useEffect(()=> {
        if (paused === false) {
            setReachEndStatus(false);
        }
    },[paused]);
    
    const format = seconds => {
      let mins = parseInt(seconds / 60)
        .toString()
        .padStart(2, '0');
      let secs = (Math.trunc(seconds) % 60).toString().padStart(2, '0');
      return `${mins}:${secs}`;
    };

    // Handle - switch control panel
    const _toggleClicked = () => {
        setClicked(prevValue => !prevValue);
    };

    const _togglePlayPause = () => {
        setPaused(prevValue => !prevValue);
    };

    const _handleOnReachEnd = () => {
        // setReachEndStatus(true)
    };

    // Handle - switch between fullScreen
    const _toggleFullScreen = () => {
        if(fullScreen){
            Orientation.lockToPortrait();
        } else{
            Orientation.lockToLandscape();
        }
        setFullScreen(prevState => !prevState);
    };

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.fullHeight, Styles.fullWidth, Styles.backgroundColorBlack, [props.style && props.style], fullScreen && [Styles.fullHeight, Styles.fullWidth]]}
            onPress={()=> _toggleClicked()}>
                <Video style={[Styles.backgroundColorBlack, Styles.fullWidth, Styles.fullHeight, [props.style && props.style], fullScreen && [Styles.fullHeight, Styles.fullWidth]]}
                    paused={paused}
                    source={props.videoSource}
                    ref={ref}
                    repeat={true}
                    fullscreen={fullScreen}
                    onProgress={x => {
                        console.log("kk ||", x);
                        if (Number(x.currentTime).toFixed() >= x.seekableDuration) {
                            setReachEndStatus(true);
                        } else {
                            setReachEndStatus(false)
                        };
                        setProgress(x);
                      }}
                    resizeMode={(props.type === 2) ? 'cover' : 'contain'}
                    onEnd={()=> {
                        setReachEndStatus(true);
                        setPaused(true);
                    }}
                    onPlaybackRateChange={x => {
                        console.log('onPlaybackRateChange ||', x);
                    }}
                    // muted={true}
                    />

                    {
                        (clicked) ?
                            <TouchableOpacity style={[ Styles.fullWidth, Styles.fullHeight, Styles.position, Styles.center, {backgroundColor: 'rgba(0,0,0,.5)'}]}
                                activeOpacity={CONSTANTS.activeOpacity}
                                onPress={()=> _toggleClicked()}>
                                    
                                    {
                                        (props.type === 2) ?
                                            <View style={[Styles.row]}>
                                                {
                                                    (reachEnd === true) ?
                                                        <TouchableOpacity hitSlop={CONSTANTS.normalHitSlop}
                                                            onPress={() => _togglePlayPause()}>
                                                                <Icon name={'re-record'} 
                                                                    color={COLORS.WHITE} 
                                                                    style={[Styles.fontSize32]} />
                                                        </TouchableOpacity>
                                                    
                                                    :   
                                                        <TouchableOpacity hitSlop={CONSTANTS.normalHitSlop}
                                                            onPress={() => _togglePlayPause()}>
                                                                <Image source={paused ? require('../../../Assets/images/play-button.png'):require('../../../Assets/images/pause.png')}
                                                                    style={[Styles.heightWidth32, {tintColor: COLORS.WHITE}]}/>
                                                        </TouchableOpacity>
                                                }
                                            </View>
                                        :
                                            <View style={Styles.row}>
                                                {/* backward */}
                                                {
                                                    (props.type != 2) &&
                                                        <TouchableOpacity style={[ Styles.row, Styles.alignItemsCenter, Styles.marginHorizontal16]}
                                                            hitSlop={CONSTANTS.normalHitSlop}
                                                            onPress={() => {ref.current.seek(parseInt(progress.currentTime) - 10)}}>
                                                            <Icon name={'back-arrow'} 
                                                                color={COLORS.WHITE} 
                                                                style={[Styles.fontSize14, Styles.marginRight4]} />
                                                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>10</Text>
                                                        </TouchableOpacity>
                                                }

                                                {/* pause */}
                                                {
                                                    (reachEnd === true) ?
                                                        <TouchableOpacity style={[Styles.marginHorizontal30]}
                                                            hitSlop={CONSTANTS.normalHitSlop}
                                                            onPress={() => _togglePlayPause()}>
                                                                <Icon name={'re-record'} 
                                                                    color={COLORS.WHITE} 
                                                                    style={[Styles.fontSize40]} />
                                                        </TouchableOpacity>
                                                    :
                                                        <TouchableOpacity style={[Styles.marginHorizontal30]}
                                                            onPress={() => _togglePlayPause()}>
                                                                <Image source={paused ? require('../../../Assets/images/play-button.png'):require('../../../Assets/images/pause.png')}
                                                                    style={[Styles.heightWidth24, {tintColor: COLORS.WHITE}]}/>
                                                        </TouchableOpacity>
                                                }

                                                {/* forward */}
                                                {
                                                    (props.type != 2) &&
                                                        <TouchableOpacity style={[ Styles.row, Styles.alignItemsCenter, Styles.marginHorizontal16]}
                                                            onPress={() => {ref.current.seek(parseInt(progress.currentTime) + 10)}}>
                                                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>10</Text>
                                                                <Icon name={'back-arrow'} 
                                                                    color={COLORS.WHITE} 
                                                                    style={[Styles.fontSize14, Styles.transForm180, Styles.marginLeft4]} />
                                                                    
                                                        </TouchableOpacity>
                                                }
                                            </View>
                                    }
                                    {/* fullscreen button */}
                                    {
                                        (props.type != 2) &&
                                            <View style={[ Styles.fullWidth, Styles.position, Styles.bottom15, Styles.paddingRight16, Styles.alignItemsFlexEnd]}>
                                                <TouchableOpacity 
                                                    onPress={()=> _toggleFullScreen()}>
                                                        <Image source={fullScreen ? require('../../../Assets/images/minimize.png'):require('../../../Assets/images/full-screen.png')}
                                                        style={[Styles.heightWidth20, {tintColor: COLORS.WHITE}]}/>
                                                </TouchableOpacity>
                                            </View>
                                    }


                            </TouchableOpacity>
                        :
                            <TouchableOpacity style={[ Styles.fullWidth, Styles.fullHeight, Styles.position, Styles.center, Styles.backgroundTransparent]}
                                activeOpacity={CONSTANTS.activeOpacity}
                                onPress={()=> _toggleClicked()}>
                                    
                                    <View style={[Styles.row]}>
                                        {
                                            (reachEnd === true) ?
                                                <TouchableOpacity hitSlop={CONSTANTS.normalHitSlop}
                                                    onPress={() => _togglePlayPause()}>
                                                        <Icon name={'re-record'} 
                                                            color={COLORS.WHITE} 
                                                            style={[Styles.fontSize32]} />
                                                </TouchableOpacity>
                                            
                                            :   (paused === true) ?
                                                    <TouchableOpacity hitSlop={CONSTANTS.normalHitSlop}
                                                        onPress={() => _togglePlayPause()}>
                                                            <Image source={require('../../../Assets/images/play-button.png')}
                                                                style={[Styles.heightWidth32, {tintColor: COLORS.WHITE}]}/>
                                                    </TouchableOpacity>
                                            : null
                                        }
                                    </View>

                                    {/* Duration time */}
                                    {/* {
                                        (progress?.currentTime != null) &&
                                            <View style={[ Styles.fullWidth, Styles.position, Styles.top16, Styles.paddingRight16, Styles.alignItemsCenter]}>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize16, Styles.lineHeight21, Styles.colorWhite]}>
                                                    {format(progress.currentTime)}
                                                </Text>
                                            </View>
                                    } */}

                                    {/* fullscreen button */}
                                    {
                                        (props.type != 2) &&
                                            <View style={[ Styles.fullWidth, Styles.position, Styles.bottom15, Styles.paddingRight16, Styles.alignItemsFlexEnd]}>
                                                <TouchableOpacity 
                                                    onPress={()=> _toggleFullScreen()}>
                                                        <Image source={fullScreen ? require('../../../Assets/images/minimize.png'):require('../../../Assets/images/full-screen.png')}
                                                        style={[Styles.heightWidth20, {tintColor: COLORS.WHITE}]}/>
                                                </TouchableOpacity>
                                            </View>
                                    }
                            </TouchableOpacity>
                    }
            </TouchableOpacity>

    )
}