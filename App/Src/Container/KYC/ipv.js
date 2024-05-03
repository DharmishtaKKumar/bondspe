/*
 *   File : ipv.js
 *   Author URI : https://evoqins.com
 *   Description : Video verification screen for KYC
 *   Integrations : react-navigation/native,react-native-vision-camera,react-native-toast-message
 *   Version : v1.1
 */

import React, { useRef, useState, useEffect, Fragment } from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, BackHandler, Platform } from 'react-native';
import SafeAreaView from 'react-native-safe-area-view';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { Camera, useCameraDevice, useCameraFormat, videoQuality } from 'react-native-vision-camera';
import Toast from "react-native-toast-message";


// manual imports
import { Service, AwsService } from "../../../Service";
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomHeader } from "../../Components/Header";
import { Statusbar } from '../../Components/Banner';
import { VideoCard } from "../../Components/Video";
import { KYCStepProgressCard } from "../../Components/Cards";
import { PrimaryButton } from '../../Components/Button';
import { KYCStatusModal } from "../../Components/Modal";
import { _getSignupProgress } from '../../../Helper';
import VideoPlayerIos from "../../Components/Video/video-player-ios";

export default function IpvScreen(props) {

    // navigation variable
    const navigation = useNavigation();

    // useState variable 
    const [hasPermission, setHasPermission] = useState(false);
    const [loading, setLoading] = useState(false);
    const [cameraLoader, setCameraLoader] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [videoFile, setVideoFile] = useState(null);
    const [otp, setOtp] = useState(props.route.params?.otp ? props.route.params.otp : '');
    const [second, setSecond] = useState(0);
    const [videoUrl, setVideoUrl] = useState('');
    const [showFullScreen, setFullScreenStatus] = useState(false);
    const [isPaused, setPausedStatus] = useState(true);
    const [showKYCStatus, setShowKYCStatus] = useState(false);
    const [hack, doHack] = useState(0);

    // check if camera page is active
    const devices = Camera.getAvailableCameraDevices();
    // const device = devices.find((d) => d.position === 'front')
    const device = useCameraDevice('front');

    // const device = useCameraDevice(cameraType);
    const cameraRef = useRef();
    const playerRef = useRef();
    const isRecording = useRef(false);
    const isFocused = useIsFocused();

    const format = useCameraFormat(device, [
        { videoAspectRatio: 16 / 9 },
        { videoResolution: { width: 3048, height: 2160 } },
        { fps: 60 }

    ]);



    // const fps = (format.maxFps >= 240) ? 240 : format.maxFps

    // const format = useCameraFormat(device);

    // set timeout for check mobile permission 
    useEffect(() => {
        const timer = setTimeout(() => {
            _checkPermission();
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    // Set timer
    useEffect(() => {
        if (second > 0) {
            if (second === 1) {
                setApiLoading(true);
            };
            setTimeout(() => setSecond(second - 1), 1000);
        };

    }, [second]);


    // check permission status
    async function _checkPermission() {
        const cameraPermission = await Camera.getCameraPermissionStatus();  // PermissionStatus can return: 'granted' || 'not-determined' || 'denied' || 'restricted'
        const microphonePermission = await Camera.getMicrophonePermissionStatus();  // PermissionStatus can be return: 'granted' || 'not-determined' || 'denied' || 'restricted'
        if (cameraPermission == 'granted' && microphonePermission == 'granted') {
            setHasPermission(true);
        } else {
            setHasPermission(false);
            _requestPermission();
        }
        setCameraLoader(false);
    };


    // request permission
    async function _requestPermission() {
        const CameraPermissionRequest = await Camera.requestCameraPermission();
        const MicrophonePermissionRequest = await Camera.requestMicrophonePermission();

        if (CameraPermissionRequest == 'granted' && MicrophonePermissionRequest == 'granted') {
            setHasPermission(true);
        } else {
            console.log('permission denied');
        }
    };


    //handling the camera loader
    useEffect(() => {
        if (cameraLoader == true || loading == true) {
            const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true)
            return () => backHandler.remove();
        } else {
            null
        }
    }, [cameraLoader, loading]);



    // check permission for recording
    function _handleRecording() {
        {
            (hasPermission) ?
                (
                    setSecond(9),
                    _startRecording()
                )

                :
                _checkPermission();
        };
    };

    // start recording function
    async function _startRecording() {
        console.log('start rec');
        cameraRef.current.startRecording({
            onRecordingError: (error) => {
                _stopRecording();
            },
            onRecordingFinished: (video) => {
                console.log('video', video, loading);
                const path = video.path
                setVideoFile(video);
                setApiLoading(false);
                console.log('PATH :: ', path)
            },

        }),
            isRecording.current = true,

            setTimeout(() => {
                _stopRecording();
            }, 10000);
    }

    // onStop recording
    async function _stopRecording() {
        {
            if (cameraRef.current == null) {
                return;
            };
            await cameraRef.current.stopRecording();
        }
    }

    // record again
    function _recordAgain() {
        setVideoFile(null);
        doHack(0);
    };

    // record again
    const _onPreview = () => {
        console.log('playerRef.current |', playerRef.current?.state);
        playerRef.current?.state?.isPlaying = true;
        // playerRef.current.resume();
        setPausedStatus(false);
    };

    // camera error
    const onError = (e) => {
        console.log("Error-OnRecording--- ", e);
    };

    //handle "Save and proceed" button
    function _handleButton() {
        if (videoFile != null) {
            setApiLoading(true);
            _getPresignedUrl(videoFile)
        } else {
            _handleRecording();
        }
    };

    // handel kyc status modal
    function _handleKycModal() {
        setShowKYCStatus(false);
        navigation.navigate('home');
    }

    async function _getPresignedUrl(file) {
        console.log('file ||', file);
        setLoading(true);
        let get = false;
        let api = 'file/upload';
        let token = null;
        let params = {
            type: "CUSTOMER",
            file: "ipv.mp4",
            is_public: true
        };

        try {
            let response = await Service(get, api, params, token);
            console.log('file/upload', response, params);
            let aws_URL = '';
            if (response.status_code == 200) {
                aws_URL = response.data.upload_info.url;
                let uri = response.data.view_info
                let file_param = {
                    uri: `file://+${videoFile.path}`,
                    type: 'video/mp4',
                    name: 'ipv.mp4'
                }

                try {
                    let awsResponse = await await AwsService(response.data.upload_info.fields, file_param, aws_URL);
                    if (awsResponse.status == 'ok') {
                        _submitVideo(uri);
                    } else {
                        Toast.show({ type: 'failure', text1: awsResponse.message });

                        setApiLoading(false);
                        setLoading(false);
                    }
                } catch (err) {
                    Toast.show({ type: 'failure', text1: `File upload failed, try again.` });
                    setApiLoading(false);
                    setLoading(false);
                }
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setApiLoading(false);
            }
        } catch (err) {
            console.log('failed to fetch ipv-video', err);
            setApiLoading(false);
        }
    };

    // submit video
    async function _submitVideo(url) {
        setApiLoading(true);
        let get = false;
        let api = 'kyc/save-ipv-video';
        let params = {
            video_url: url,
        };

        try {
            let response = await Service(get, api, params);
            console.log('response....', response, params);
            if (response.status_code == 200) {
                let update_signup_progress = await _getSignupProgress();
                setShowKYCStatus(true);
            } else {
                Toast.show({ type: 'failure', text1: "Server is busy. Please try again after a few minutes." });
            };
            setApiLoading(false);
            setLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }
    };

    return (
        <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar />

            {
                (showFullScreen === false) &&
                <View>
                    {/* custom header */}
                    < CustomHeader type={1}
                        label={"Account setup"} />
                </View>
            }


            <ScrollView bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.flexOne, (showFullScreen == true) && [Styles.paddingBottom16,]]}
                contentContainerStyle={[Styles.flexGrowOne, Styles.backgroundColorMilkWhite]}
                showsVerticalScrollIndicator={false}>

                {
                    (showFullScreen === false) &&
                    <View>
                        {/* step card */}
                        < View style={[Styles.paddingHorizontal16, Styles.marginTop24]}>
                            <KYCStepProgressCard totalStep={5}
                                currentStep={5} />
                        </View>

                        {/* content - Label, Description, OTP preview */}
                        <View style={[Styles.paddingHorizontal16, Styles.marginTop16]}>
                            <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorBlack]}>
                                In person verification
                            </Text>

                            <View style={[Styles.marginTop8]}>
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorLightBlack]}>
                                    Copy the code below clearly on a white paper and hold it up while recording the video
                                </Text>
                            </View>

                            <View style={[Styles.width89, Styles.height44, Styles.marginTop16, Styles.borderRadius6, Styles.borderWidth2, Styles.center, { borderStyle: 'dashed', borderCurve: 'circular' }]}>
                                <Text style={[Styles.poppinsBold, Styles.fontSize16, Styles.lineHeight24, Styles.colorLightBlack]}>
                                    {otp}
                                </Text>
                            </View>
                        </View>
                    </View>

                }

                {/* video section */}
                <View style={[(showFullScreen) ? [Styles.bottom0, Styles.fullHeight, Styles.fullWidth, Styles.center] : [Styles.paddingHorizontal16, Styles.marginTop16]]}>
                    {
                        ((hasPermission === false) || (device == undefined || device == null)) ?
                            <View style={[Styles.width328, Styles.height336, Styles.center, Styles.backgroundColorDarkGrey]}>
                                {
                                    (cameraLoader) ?  // loader while checking permission
                                        <>
                                            <ActivityIndicator color={COLORS.BLUE} size={'large'} style={[Styles.marginBottom8]} />
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack, Styles.textAlignCenter]}>
                                                Checking permissions...
                                            </Text>
                                        </>

                                        :   // permission required  warning text
                                        <View style={[Styles.width290, Styles.marginTop8]}>
                                            <Text style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorBlack, Styles.textAlignCenter]}>
                                                Camera and Microphone permissions required to continue.
                                            </Text>
                                        </View>
                                }
                            </View>

                            : (videoFile == null) ?
                                <View style={[Styles.height336, Styles.width328]}>
                                    {/* https://github.com/mrousavy/react-native-vision-camera/issues/2631 */}
                                    <Camera style={[Styles.absoluteFill, { width: CONSTANTS.Width328 + hack }]}
                                        device={device}
                                        onInitialized={() => doHack(1)}
                                        video={true}
                                        isActive={isFocused}
                                        audio={false}
                                        orientation={'portrait'}
                                        onError={onError}
                                        ref={cameraRef}
                                        // fps={fps}
                                        videoStabilizationMode={'off'}
                                        format={format}
                                    />
                                </View>
                                : (
                                    Platform.OS == 'android' ?
                                        <VideoCard
                                            ref={playerRef}
                                            style={[Styles.flexOne]}
                                            videoSource={{ uri: `file://+${videoFile.path}` }}
                                            fullScreen={showFullScreen}
                                            isPause={isPaused}
                                            onChangeFullScreen={(val) => {
                                                setFullScreenStatus(val);
                                            }}
                                            onChangePauseStatus={(x) => {
                                                setPausedStatus(x);
                                            }} />
                                        :
                                        <VideoPlayerIos videoSource={{ uri: `file://+${videoFile.path}` }}
                                            playerRef={playerRef}
                                            isPause={isPaused} />
                                )
                    }

                    {   // FRAME
                        (second > 0) &&     // frame while recording
                        <View style={[Styles.width328, Styles.height336, Styles.spaceBetween, Styles.position, Styles.bottom0, Styles.right16, Styles.padding24]}>
                            {/* top section */}
                            <View style={[Styles.row, Styles.height31, Styles.fullWidth, Styles.spaceBetween]}>
                                <View style={[Styles.heightWidth31, Styles.backgroundTransparent, Styles.borderTopWidth2, Styles.borderLeft2, Styles.borderColorWhite]} />

                                {/* timer */}
                                <View style={[Styles.marginTopMinus16]}>
                                    <View style={[Styles.borderRadius4, Styles.width89, Styles.padding4, Styles.center, { backgroundColor: 'rgba(18, 18, 18, 0.20)' }]}>
                                        <Text style={[Styles.poppinsSemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorWhite, Styles.textAlignCenter]}>
                                            00:{second < 10 ? '0' : ''}{second} sec
                                        </Text>
                                    </View>
                                </View>

                                <View style={[Styles.heightWidth31, Styles.backgroundTransparent, Styles.borderTopWidth2, Styles.borderRight2, Styles.borderColorWhite]} />
                            </View>

                            {/* bottom section */}
                            <View style={[Styles.row, Styles.height31, Styles.fullWidth, Styles.spaceBetween]}>
                                <View style={[Styles.heightWidth31, Styles.backgroundTransparent, Styles.borderBottomWidth2, Styles.borderLeft2, Styles.borderColorWhite]} />

                                <View style={[Styles.heightWidth31, Styles.backgroundTransparent, Styles.borderBottomWidth2, Styles.borderRight2, Styles.borderColorWhite]} />
                            </View>

                            {/* REC tag  */}
                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.position, Styles.top6, Styles.right12]}>
                                <View style={[Styles.heightWidth10, Styles.borderRadius10, Styles.backgroundColorRed, Styles.alignSelfCenter, Styles.marginRight4]} />
                                <Text style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight17, Styles.colorSmokeWhite, Styles.textAlignCenter]}>REC</Text>
                            </View>
                        </View>
                    }
                </View>

                { // note for video recording
                    (videoFile == null) ?
                        <View style={[Styles.marginTop14, Styles.paddingHorizontal16]}>
                            <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlue]}>
                                Note:{' '}
                                <Text style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorLiteLightGrey]}>
                                    Video recording should be minimum 10 sec. It should be clear too. Otherwise, chances of getting rejection is high.
                                </Text>
                            </Text>
                        </View>

                        : showFullScreen ? null

                            :   // Re-record && Preview button
                            <View style={[Styles.row, Styles.fullWidth, Styles.spaceBetween, Styles.marginTop8, Styles.paddingHorizontal16]}>
                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    style={[Styles.row, Styles.alignItemsCenter]}
                                    onPress={() => _recordAgain()}>
                                    <Icon name={'re-record'}
                                        color={COLORS.BLUE}
                                        style={[Styles.fontSize16, Styles.marginRight4]} />

                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight21, Styles.colorBlue, Styles.underLine]}>
                                        Re - record
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                    disabled={!isPaused}
                                    style={[Styles.row, Styles.alignItemsCenter, !isPaused && Styles.opacity48]}
                                    onPress={() => _onPreview()}>
                                    <Icon name={'video-preview'}
                                        color={COLORS.BLUE}
                                        style={[Styles.fontSize16, Styles.marginRight4]} />

                                    <Text style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight21, Styles.colorBlue]}>
                                        Preview
                                    </Text>
                                </TouchableOpacity>
                            </View>
                }
            </ScrollView>

            {
                (showFullScreen === false) &&
                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom14, Styles.marginTop24, [(second > 0 || apiLoading || loading) && Styles.opacity48]]}>
                    <PrimaryButton label={(videoFile == null) ? 'Record video' : 'Save & continue'}
                        loading={apiLoading || loading}
                        isDisabled={(second > 0 || apiLoading || loading)}
                        onPress={() => { !hasPermission ? _requestPermission() : _handleButton() }} />
                </View>
            }

            {/* kyc status modal */}
            <Fragment>
                {
                    (showKYCStatus) &&
                    <KYCStatusModal show={showKYCStatus}
                        status={1} // 1- Success, 2- Failure
                        kycStatus={false} // kyc complaint or not
                        title={'Processing!'}
                        description={'Your KYC request under verification. Will take 1-2 mins to get it processed. Need to complete E-Sign to update KRA details.'}
                        onSelect={_handleKycModal}
                    />
                }
            </Fragment>
        </SafeAreaView >
    )
}
