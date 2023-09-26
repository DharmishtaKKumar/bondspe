
/* 
 * File : video.js
 * Description : video player
 * Author URI : https://evoqins.com
 * Integrations : react-native-video, react-native-orientation-locker
 * Version : v1.1
 */

import React, { useState, useEffect, forwardRef } from "react";
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Video from 'react-native-video';
import Orientation from 'react-native-orientation-locker';
import MultiSlider from "@ptomasroos/react-native-multi-slider";

//manual imports 
import { Styles, CONSTANTS, COLORS } from "../../../Theme";
import { CustomerSlider } from "../FormElement";

const VideoCard = (props, tempref) => {

    const [clicked, setClicked] = useState(false);
    const [paused, setPaused] = useState(true);
    const [progress, setProgress] = useState(null);
    const [fullScreen,setFullScreen]=useState(props.fullScreen ? props.fullScreen : false);
    const [reply, setReplay] = useState(false);
    const [reachEnd, setReachEndStatus] = useState(false);
    

    useEffect(()=> {
        if (paused == false) {
            setReachEndStatus(false);
        };
        console.log('child pause status ||', paused);
    },[paused]);

    useEffect(()=> {
        if (props.fullScreen != fullScreen) {
            setFullScreen(props.fullScreen);
        };
    },[props.fullScreen]);

    useEffect(()=> {
        if (props.isPause != paused) {
            setPaused(props.isPause);
        }
    },[props.isPause])
    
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
        props.onChangePauseStatus(!paused);
        setPaused(prevStatus => !prevStatus);
    };

    // Handle - switch between fullScreen
    const _toggleFullScreen = (status) => {
        if(fullScreen){
            Orientation.lockToPortrait();
        } else{
            Orientation.lockToLandscape();
        }
        console.log('full-screen stat ||', status);
        if (props.onChangeFullScreen) {
            props.onChangeFullScreen(status);
        };

        setFullScreen(status);
    };

    // custom marker of slider for video player
    const CustomMarker = () => {
        return (
            <View style={[Styles.heightWidth10, (props.max == props.values) && Styles.marginRight21]}>
                <Image source={require('../../../Assets/images/knob.png')}
                    defaultSource={require('../../../Assets/images/knob.png')}
                    style={[{ height: '100%', width: '100%' }]}
                    resizeMode='contain' />
            </View>
        )
    }
    

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.fullHeight, Styles.fullWidth, Styles.backgroundColorBlack, [props.style && props.style], (fullScreen) && [Styles.fullHeight, Styles.fullWidth] ]}
            onPress={()=> _toggleClicked()}>
                <Video style={[Styles.backgroundColorBlack, Styles.fullWidth, Styles.fullHeight, [props.style && props.style],  
                        fullScreen && [Styles.fullHeight, Styles.fullWidth, Styles.positionAbsoluteBottom]
                    ]}
                    paused={paused}
                    source={props.videoSource}
                    ref={tempref}
                    // repeat={true}
                    fullscreen={fullScreen}
                    onProgress={x => {
                        // console.log("kk ||", {reachEnd},{paused}, x);
                        if (x.currentTime >= x.seekableDuration) {
                            setReachEndStatus(true);
                        } else {
                            setReachEndStatus(false)
                        };
                        setProgress(x);
                      }}
                    resizeMode={fullScreen ? 'contain' : (props.type === 2) ? 'cover' : 'contain'}
                    onEnd={()=> {   
                        setReachEndStatus(true);
                        setPaused(true);
                        props.onChangePauseStatus(true);
                        tempref.current.seek(parseInt(progress.currentTime = 0))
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
                                    
                                    {/* Buttons - controller buttons */}
                                    <View style={Styles.row}>
                                        {/* backward */}
                                        <TouchableOpacity style={[ Styles.row, Styles.alignItemsCenter, Styles.marginHorizontal16, (props.type === 2) && Styles.opacity48]}
                                            onPress={() => {tempref.current.seek(parseInt(progress.currentTime) - 10)}}
                                            disabled={props.type === 2}
                                            hitSlop={CONSTANTS.normalHitSlop}>
                                            <Icon name={'back-arrow'} 
                                                color={COLORS.WHITE} 
                                                style={[Styles.fontSize14, Styles.marginRight4]} />
                                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>10</Text>
                                        </TouchableOpacity>

                                        {/* pause */}
                                        {
                                            (reachEnd === true) ?
                                                <TouchableOpacity style={[Styles.marginHorizontal30]}
                                                    hitSlop={CONSTANTS.normalHitSlop}
                                                    onPress={() => _togglePlayPause()}>
                                                        <Icon name={'re-record'} 
                                                            color={COLORS.WHITE} 
                                                            style={[Styles.fontSize32]} />
                                                </TouchableOpacity>
                                            :
                                                <TouchableOpacity style={[Styles.marginHorizontal30]}
                                                    hitSlop={CONSTANTS.normalHitSlop}
                                                    onPress={() => _togglePlayPause()}>
                                                        <Image source={paused ? require('../../../Assets/images/play-button.png'):require('../../../Assets/images/pause.png')}
                                                            style={[Styles.heightWidth31, {tintColor: COLORS.WHITE}]}/>
                                                </TouchableOpacity>
                                        }

                                        {/* forward -BUTTON */}
                                        <TouchableOpacity style={[ Styles.row, Styles.alignItemsCenter, Styles.marginHorizontal16, (props.type === 2) && Styles.opacity48]}
                                            disabled={props.type === 2}
                                            onPress={() => {tempref.current.seek(parseInt(progress.currentTime) + 10)}}>
                                                <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorWhite]}>10</Text>
                                                <Icon name={'back-arrow'} 
                                                    color={COLORS.WHITE} 
                                                    style={[Styles.fontSize14, Styles.transForm180, Styles.marginLeft4]} />
                                                    
                                        </TouchableOpacity>
                                    </View>

                                    {/* fullscreen button */}
                                    <View style={[ Styles.fullWidth, Styles.position, Styles.top14, Styles.paddingLeft14, Styles.alignItemsFlexStart]}>
                                        <TouchableOpacity 
                                            onPress={()=> _toggleFullScreen(!fullScreen)}>
                                                <Image source={fullScreen ? require('../../../Assets/images/minimize.png'):require('../../../Assets/images/full-screen.png')}
                                                style={[Styles.heightWidth20, {tintColor: COLORS.WHITE}]}/>
                                        </TouchableOpacity>
                                    </View>
                            </TouchableOpacity>
                        :
                            <TouchableOpacity style={[ Styles.fullWidth, Styles.fullHeight, Styles.position, Styles.center, Styles.backgroundTransparent]}
                                activeOpacity={CONSTANTS.activeOpacity}
                                onPress={()=> _toggleClicked()}>
                                    <View style={[Styles.row]}>
                                        {
                                            (reachEnd) ?
                                                <TouchableOpacity hitSlop={CONSTANTS.normalHitSlop}
                                                    onPress={() => _togglePlayPause()}>
                                                        <Icon name={'re-record'} 
                                                            color={COLORS.WHITE} 
                                                            style={[Styles.fontSize32]} />
                                                </TouchableOpacity>
                                            
                                            :   (paused) ?
                                                    <TouchableOpacity hitSlop={CONSTANTS.normalHitSlop}
                                                        onPress={() => _togglePlayPause()}>
                                                            <Image source={require('../../../Assets/images/play-button.png')}
                                                                style={[Styles.heightWidth32, {tintColor: COLORS.WHITE}]}/>
                                                    </TouchableOpacity>
                                            : null
                                        }
                                    </View>
                            </TouchableOpacity>
                    }

{
                                        ((progress) && (progress?.currentTime != null) && (progress?.seekableDuration != null)) &&
                                            <View style={[Styles.fullWidth, Styles.row, Styles.spaceBetween, Styles.positionAbsoluteBottom, Styles.paddingHorizontal8, Styles.alignItemsCenter, !clicked && {backgroundColor: 'rgba(0,0,0,0.3)'}]}>
                                                
                                                <View style={[Styles.Width48, Styles.center]}>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight21, Styles.colorWhite]}>
                                                        {format(progress?.currentTime)}
                                                    </Text>
                                                </View>

                                                <View style={[]}>
                                                    <MultiSlider min={0}    // "MultiSlider" used directly from plugIn as custom-slider giving step feel to seek bar while playing video 
                                                        max={parseInt(progress.seekableDuration)}
                                                        values={[parseInt(progress?.currentTime)]}
                                                        sliderLength={(0.58 * CONSTANTS.Width)}
                                                        allowOverlap={true}
                                                        smoothSnapped={true}
                                                        isMarkersSeparated={false}
                                                        trackStyle={[Styles.height4, Styles.borderRadius10]}
                                                        selectedStyle={[Styles.backgroundColorBlue]}
                                                        unselectedStyle={[Styles.backgroundColorPeriwinkle]}
                                                        markerOffsetY={CONSTANTS.Width2}
                                                        markerOffsetX={CONSTANTS.Width10}
                                                        containerStyle={[Styles.height24]}
                                                        touchDimensions={{ height: 100,
                                                            width: 100,
                                                            borderRadius: 30,
                                                            slipDisplacement: 400,
                                                          }}
                                                        // markerContainerStyle={[Styles.heightWidth4, {backgroundColor: 'red'}]}
                                                        customMarker={CustomMarker}     // type 3 is for video player seek bar
                                                        onValuesChange={(value) => {
                                                            if (typeof value[0] === 'number' && !isNaN(value[0])) {
                                                                // tempref.current?.seek(parseInt(value))
                                                                console.log('gg ||', value[0]);
                                                                tempref.current.seek(parseInt(value[0]))
                                                              }
                                                        }} />
                                                </View>
                                                
                                                <View style={[Styles.Width48, Styles.center]}>
                                                    <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight21, Styles.colorWhite]}>
                                                        {format(progress?.seekableDuration)}
                                                    </Text>
                                                </View>
                                            </View>
                                    }
            </TouchableOpacity>

    )
}

export default forwardRef(VideoCard);