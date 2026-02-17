

/* File : route.js
 * Description : initial screen for the app
 *  Author URI : https://evoqins.com
 * Integrations : react-native-vector-icons, react-native-encrypted-storage, react-native-code-push, react-native-onesignal, react-native-config, @microsoft/react-native-clarity
 * Version : v1.1
*/

import React, { useEffect, useRef } from 'react';
import { LogBox, Platform, View, Text } from 'react-native';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as ReduxProvider } from 'react-redux';
import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';
import CodePush from 'react-native-code-push';
import * as Sentry from "@sentry/react-native";
import { OneSignal } from 'react-native-onesignal';
import Config from 'react-native-config';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import crashlytics from '@react-native-firebase/crashlytics';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { firebase } from "@react-native-firebase/app";
import * as Clarity from '@microsoft/react-native-clarity';
import JailMonkey from 'jail-monkey';
import { BlurView } from '@sbaiahmed1/react-native-blur';

// manual import
import { Home, Goals } from '../Src/Container/Home';
import { FundDetail, Funds, InvestmentSummary } from '../Src/Container/Funds';
import { CancelSIP, EditSip, SIPListing, SipDetails } from '../Src/Container/SIP';
import { OrderDetail, OrdersListing, OrdersListingV2 } from '../Src/Container/Order';
import { Profile, AccountSettings, Notification, EditNominee, EditBank } from '../Src/Container/Profile';
import { AddEditBank, ConnectivityError, CreateMandate, CreateTicket, ManageBank, ManageBankDetails, ManageFamily, ManageNominee, Refer, Reports, Support, YoutubeVideoPlayer, JailbrokenDevice } from '../Src/Container/Other';
import { ExternalFundsModal, Portfolio, Redeem, InvestedMf, InvestedGoal, InvestedBasket, PortfolioAnalysis, FetchExternalPortfolio } from '../Src/Container/Portfolio';
import { login, Introduction, signup, verifyOtp, configurePin, unlock, forgotPin, VerifySignupOTP, ConfirmPAN, ReviewDetails, AuthPersonalDetails, AuthNomineeDetails, StartInvestment, SelectBankAuth, AddBankAuth, AuthAttachDocuments, AuthESignDocuments, InitialInvestOptions, AuthBankDetails, MandatoryInvestmentInfo } from '../Src/Container/Auth';
import { Store } from '../Store';
import { COLORS, CONSTANTS, Styles } from '../Theme';
import DrawerContent from './Drawer/drawer-content';
import { TabElement } from './Tab';
import { Address, BankDetails, KycSummary, NomineeDetail, VerifyPan, PersonalDetails, IpvScreen, FetchAadhaar } from '../Src/Container/KYC';
import { PersonalFinance, RiskAssessment, SelfEvaluation, RiskScore } from '../Src/Container/Risk-Profiling';
import { AboutUs, Calculators, FAQ, Webview } from '../Src/Container/Other';
import { HomeGoal, GoalSummary, CarGoal, EmergencyFund, KidsEducationGoal, Retirement } from '../Src/Container/Goals';
import { Detail } from '../Src/Container/Basket';
import { Update } from '../Src/Container/Other';

// hide warnings
LogBox.ignoreAllLogs();

// import icomoon
import icoMoonConfig from '../../App/Assets/icomoon/selection';
import { Service } from '../Service';
import { AddMember, FamilyPortfolio } from '../Src/Container/Family';
import NoInternetCard from '../Src/Components/Cards/no-internet';
import { useNetInfo } from '@react-native-community/netinfo';
Icon = createIconSetFromIcoMoon(icoMoonConfig);
Text.defaultProps = { allowFontScaling: false };

// create auth context
export const AuthContext = React.createContext();

// navigator variables
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();


export const toastConfig = {
    /*
      Overwrite 'success' type,
      by modifying the existing `BaseToast` component
    */
    success: (props) => (
        // <View>
        //     {
        //         props.text1 != undefined && // block to avoid unwanted toast while initiating RP SDK. https://github.com/calintamas/react-native-toast-message/issues/428
        //         <View style={[Styles.row, Styles.borderRadius8, Styles.margin8, Styles.marginHorizontal16, { minHeight: CONSTANTS.Width48 }]}>
        //             <BaseToast {...props}
        //                 style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderLeftColorGreen, Styles.backgroundColorToastGreen]}
        //                 contentContainerStyle={[Styles.backgroundColorToastGreen, Styles.paddingVertical8]}
        //                 text1Style={[Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite, Styles.interRegular, { fontFamily: 'Inter-Medium', fontWeight: '500' }]}
        //                 text1NumberOfLines={10}
        //                 renderTrailingIcon={() =>
        //                     <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.backgroundColorToastGreen, Styles.borderBottomRightRadius8, Styles.borderTopRightRadius8]}>
        //                         <Icon name={'close'}
        //                             size={CONSTANTS.Width20}
        //                             color={COLORS.WHITE} />
        //                     </View>
        //                 } />
        //         </View>
        //     }
        // </View>

        <View style={[Styles.row, Styles.backgroundColorToastGreen, Styles.borderRadius8, { minHeight: CONSTANTS.Width48 }, Styles.marginHorizontal16, Styles.marginVertical8]}>
            <BaseToast {...props}
                style={[Styles.borderLeftColorGreen, Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.backgroundColorToastGreen]}
                contentContainerStyle={[Styles.marginLeftMinus16, Styles.borderTopLeftRadius8, Styles.borderBottomLeftRadius8]}
                text1Style={[Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite, Styles.interMedium, Styles.backgroundColorToastGreen, { fontFamily: 'Inter-Medium', fontWeight: '500' }]}
                text1NumberOfLines={10}
                renderTrailingIcon={() =>
                    <View style={[Styles.justifyCenter, Styles.paddingRight8, Styles.backgroundColorToastGreen, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8]}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width20}
                            color={COLORS.WHITE} />
                    </View>
                }
            />
        </View>
    ),
    failure: (props) => (
        // <View style={[Styles.row, Styles.margin8, Styles.marginHorizontal16, Styles.borderRadius8, { minHeight: CONSTANTS.Width48 }]}>
        //     <BaseToast {...props}
        //         style={[Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.borderLeftColorRed, Styles.borderRightColorRed]}
        //         contentContainerStyle={[Styles.backgroundColorToastRed, Styles.paddingVertical8]}
        //         text1Style={[Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite, Styles.interRegular, Styles.paddingLeftMinus4,Styles.backgroundColorWhite, { fontFamily: 'Inter-Medium', fontWeight: '500' }]}
        //         text1NumberOfLines={10}
        // renderTrailingIcon={() =>
        //     <View style={[Styles.justifyCenter, Styles.paddingRight16, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8, Styles.backgroundColorToastRed]}>
        //         <Icon name={'close'}
        //             size={CONSTANTS.Width20}
        //             color={COLORS.WHITE} />
        //     </View>
        // } 
        //         />
        // </View>
        <View style={[Styles.row, Styles.backgroundColorToastRed, Styles.borderRadius8, { minHeight: CONSTANTS.Width48 }, Styles.marginHorizontal16, Styles.marginVertical8]}>
            <BaseToast {...props}
                style={[Styles.borderLeftColorRed, Styles.fullWidth, Styles.fullHeight, Styles.row, Styles.backgroundColorToastRed]}
                contentContainerStyle={[Styles.marginLeftMinus16]}
                text1Style={[Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite, Styles.interMedium, Styles.backgroundColorToastRed, { fontFamily: 'Inter-Medium', fontWeight: '500' }]}
                text1NumberOfLines={10}
                renderTrailingIcon={() =>
                    <View style={[Styles.justifyCenter, Styles.paddingRight8, Styles.backgroundColorToastRed, Styles.borderTopRightRadius8, Styles.borderBottomRightRadius8]}>
                        <Icon name={'close'}
                            size={CONSTANTS.Width20}
                            color={COLORS.WHITE} />
                    </View>
                }
            />
        </View>
    ),

    null: (props) => (
        <View style={[Styles.row, Styles.borderRadius8, Styles.margin8, Styles.height48, Styles.marginHorizontal16, Styles.backgroundColorToastRed]} />
    )


    /*
      Overwrite 'error' type,
      by modifying the existing `ErrorToast` component
    */
    // error: (props) => (
    //     <ErrorToast
    //         {...props}
    //         text1Style={{
    //             fontSize: 17
    //         }}
    //         text2Style={{
    //             fontSize: 15
    //         }}
    //         contentContainerStyle={{ paddingHorizontal: 15, backgroundColor: 'green' }}
    //     />
    // ),
    /*
      Or create a completely new type - `tomatoToast`,
      building the layout from scratch.
  
      I can consume any custom `props` I want.
      They will be passed when calling the `show` method (see below)
    */
    // tomatoToast: ({ text1, props }) => (
    //     <View style={{ height: 60, width: '100%', backgroundColor: '#ff3333' }}>
    //         <Text>{text1}</Text>
    //         <Text>{props.uuid}</Text>
    //     </View>
    // )
};


// Drawer navigation 

function DrawerScreen() {
    const insets = useSafeAreaInsets();
    return (
        <Drawer.Navigator drawerContent={(props, navigation) => <DrawerContent {...props} />}
            screenOptions={{
                drawerStyle: {
                    width: CONSTANTS.Width258,
                    overflow: 'hidden',
                    backgroundColor: 'transparent',
                    height: CONSTANTS.Height - (Platform.OS === 'android' ? insets.bottom : 0),
                },
                drawerType: 'front',
                swipeEnabled: false, // drawer swiped off
            }}>
            <Stack.Screen name='Tabs'
                component={Tabs}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />

        </Drawer.Navigator>
    );
}

// Tab navigation 
function Tabs() {
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator backBehavior={'initialRoute'}
            screenOptions={{
                headerShadowVisible: true,
                headerShown: false,
                tabBarShowLabel: false,
                tabBarHideOnKeyboard: true,
                swipeEnabled: true,
                tabBarStyle: {
                    height: CONSTANTS.Width70,
                    width: CONSTANTS.Width,
                    // paddingBottom: CONSTANTS.Width16,
                    backgroundColor: 'transparent',
                    overflow: 'hidden',
                    position: 'absolute',
                },
                tabBarBackground: () => (
                    <BlurView
                        style={[Styles.fullHeight, Styles.fullWidth]}
                        blurType="light"
                        blurAmount={3.5}
                    />
                ),
            }}>

            {/* <Tab.Screen name='detail'
                component={Detail}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={0} isFocused={focused} />
                    )
                })} /> */}

            <Tab.Screen name='home'
                component={Home}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={0} isFocused={focused} />
                    )
                })} />




            <Tab.Screen name='lifegoals'
                component={Goals}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={1} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='explorefund'
                component={Funds}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={2} isFocused={focused} />
                    )
                })} />

            <Tab.Screen name='portfolio'
                component={Portfolio}
                options={({ route }) => ({
                    tabBarIcon: ({ tintColor, focused }) => (
                        <TabElement index={3} isFocused={focused} />
                    )
                })} />
        </Tab.Navigator>
    );
}


// login stack
function Login() {
    const isNetwork = useNetInfo();
    return (
        <>
            {(isNetwork?.isConnected == false) && <NoInternetCard />}
            <Stack.Navigator headerShown='none'
                screenOptions={{
                    gestureEnabled: false
                }}>
                <Stack.Screen name='login'
                    component={login}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='verifyotp'
                    component={verifyOtp}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='verify-signup-otp'
                    component={VerifySignupOTP}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                {/* <Stack.Screen name='unlock'
                    component={unlock}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} /> */}
                <Stack.Screen name='signup'
                    component={signup}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='configurePin'
                    component={configurePin}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='forgotpin'
                    component={forgotPin}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='confirmPan'
                    component={ConfirmPAN}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='reviewDetails'
                    component={ReviewDetails}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='authPersonalDetails'
                    component={AuthPersonalDetails}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='authBankDetails'
                    component={AuthBankDetails}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='authNomineeDetails'
                    component={AuthNomineeDetails}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='startInvestment'
                    component={StartInvestment}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='addBankAuth'
                    component={AddBankAuth}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='selectBankAuth'
                    component={SelectBankAuth}
                    options={{
                        cardStyle: {
                            backgroundColor: COLORS.MODAL
                        },
                        presentation: 'transparentModal',
                        headerShown: false,
                        cardOverlayEnabled: false,
                        ...TransitionPresets.ModalSlideFromBottomIOS
                    }} />
                <Stack.Screen name='youtube-player-auth'
                    component={YoutubeVideoPlayer}
                    options={{
                        cardStyle: {
                            backgroundColor: COLORS.MODAL
                        },
                        presentation: 'transparentModal',
                        headerShown: false,
                        cardOverlayEnabled: false,
                        ...TransitionPresets.ModalSlideFromBottomIOS
                    }} />
                <Stack.Screen name='authAttachDocuments'
                    component={AuthAttachDocuments}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='authESignDocuments'
                    component={AuthESignDocuments}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='initialInvestmentOptions'
                    component={InitialInvestOptions}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='webviewAuth'
                    component={Webview}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='connectivityError'
                    component={ConnectivityError}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='nomineeDetailAuth'
                    component={NomineeDetail}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='investmentSummaryAuth'
                    component={InvestmentSummary}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='fetch-aadhaar-auth'
                    component={FetchAadhaar}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='mandatory-investments-info'
                    component={MandatoryInvestmentInfo}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
            </Stack.Navigator>
        </>
    )
}

// unlock function 
function Unlock() {
    const isNetwork = useNetInfo();
    return (
        <>
            {(isNetwork?.isConnected == false) && <NoInternetCard />}
            <Stack.Navigator headerShown='none'
                screenOptions={{
                    gestureEnabled: false
                }}
            // initialRouteName='unlockRouter'
            >
                <Stack.Screen name='unlockRouter'
                    component={unlock}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='forgotpin'
                    component={forgotPin}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='verifyotpreset'
                    component={verifyOtp}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='configurePin'
                    component={configurePin}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='signup'
                    component={signup}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='loginsignup'
                    component={login}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
                <Stack.Screen name='connectivityError'
                    component={ConnectivityError}
                    options={{
                        headerShown: false,
                        ...TransitionPresets.SlideFromRightIOS
                    }} />
            </Stack.Navigator>
        </>
    )
}


// updation needed
function Updation() {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name='update'
                component={Update}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

// jailbroken device stack
function JailbrokenDeviceStack() {
    return (
        <Stack.Navigator headerShown='none'
            screenOptions={{
                gestureEnabled: false
            }}>
            <Stack.Screen name='jailbrokenDevice'
                component={JailbrokenDevice}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

function SingIn() {
    const isNetwork = useNetInfo();
    return (
        <>
            {(isNetwork?.isConnected == false) && <NoInternetCard />}
            <Stack.Navigator headerShown='none'
                screenOptions={{
                    gestureEnabled: false
                }}>
                <Stack.Group>
                    <Stack.Screen name='DrawerScreen'
                        component={DrawerScreen}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='fundDetail'
                        component={FundDetail}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='investmentSummary'
                        component={InvestmentSummary}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name='verifypan'
                        component={VerifyPan}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name='kycSummary'
                        component={KycSummary}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name='personalDetails'
                        component={PersonalDetails}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name='fetch-aadhaar'
                        component={FetchAadhaar}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name='addressDetail'
                        component={Address}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='ipvScreen'
                        component={IpvScreen}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name='bankDetail'
                        component={BankDetails}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name='nomineeDetail'
                        component={NomineeDetail}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />

                    <Stack.Screen name='manageSip'
                        component={SIPListing}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                     <Stack.Screen name='sipDetails'
                        component={SipDetails}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='orders'
                        // component={OrdersListing}
                        component={OrdersListingV2}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='orderDetail'
                        component={OrderDetail}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='fetch-external-portfolio'
                        component={FetchExternalPortfolio}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='editSip'
                        component={EditSip}
                        options={{
                            cardStyle: {
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                    <Stack.Screen name='cancelSip'
                        component={CancelSIP}
                        options={{
                            cardStyle: {
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                    <Stack.Screen name='external-portfolio'
                        component={ExternalFundsModal}
                        options={{
                            cardStyle: {
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                    <Stack.Screen name='invested-mf'
                        component={InvestedMf}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='invested-goal-detail'
                        component={InvestedGoal}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='invested-basket-detail'
                        component={InvestedBasket}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='portfolio-analysis'
                        component={PortfolioAnalysis}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='profile'
                        component={Profile}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='family-portfolio'
                        component={FamilyPortfolio}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='reports'
                        component={Reports}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='accountSettings'
                        component={AccountSettings}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    {/* <Stack.Screen name='edit-nominee'
                        component={EditNominee}
                        options={{
                            cardStyle: {
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} /> */}

                    <Stack.Screen name='edit-nominee'
                        component={EditNominee}
                        options={{
                            cardStyle: {
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                    <Stack.Screen name='add-member'
                        component={AddMember}
                        options={{
                            cardStyle: {
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                    <Stack.Screen name='edit-bank'
                        component={EditBank}
                        options={{
                            cardStyle: {
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                    <Stack.Screen name='notification'
                        component={Notification}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='refer'
                        component={Refer}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='aboutUs'
                        component={AboutUs}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='faqPage'
                        component={FAQ}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='webview'
                        component={Webview}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='manage-nominee'
                        component={ManageNominee}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='manage-bank'
                        component={ManageBank}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='manage-family'
                        component={ManageFamily}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='personalFinance'
                        component={PersonalFinance}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='riskAssessment'
                        component={RiskAssessment}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='selfEvaluation'
                        component={SelfEvaluation}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='riskScore'
                        component={RiskScore}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='calculator'
                        component={Calculators}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='homeGoal'
                        component={HomeGoal}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='carGoal'
                        component={CarGoal}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='emergencyFund'
                        component={EmergencyFund}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='kidsEducation'
                        component={KidsEducationGoal}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='retirement'
                        component={Retirement}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='support'
                        component={Support}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='goalSummary'
                        component={GoalSummary}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='connectivityErrorHome'
                        component={ConnectivityError}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='detail'
                        component={Detail}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='manage-bank-details'
                        component={ManageBankDetails}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                    <Stack.Screen name='add-edit-bank'
                        component={AddEditBank}
                        options={{
                            headerShown: false,
                            ...TransitionPresets.SlideFromRightIOS
                        }} />
                </Stack.Group>

                <Stack.Group screenOptions={{ presentation: 'modal' }}>

                    <Stack.Screen name='createTicket'
                        component={CreateTicket}
                        options={{
                            cardStyle: {
                                // backgroundColor: COLORS.RED
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                    <Stack.Screen name='create-mandate'
                        component={CreateMandate}
                        options={{
                            cardStyle: {
                                // backgroundColor: COLORS.RED
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />

                    <Stack.Screen name='redeem'
                        component={Redeem}
                        options={{
                            cardStyle: {
                                // backgroundColor: COLORS.RED
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                    <Stack.Screen name='youtube-player'
                        component={YoutubeVideoPlayer}
                        options={{
                            cardStyle: {
                                // backgroundColor: COLORS.RED
                                backgroundColor: COLORS.MODAL
                            },
                            presentation: 'transparentModal',
                            headerShown: false,
                            cardOverlayEnabled: false,
                            ...TransitionPresets.ModalSlideFromBottomIOS
                        }} />
                </Stack.Group>

            </Stack.Navigator>
        </>
    )
}

export default function App() {

    const navigationRef = useNavigationContainerRef();
    const routeNameRef = useRef();

    Sentry.init({
        dsn: "https://989e3178b9dcef3bdbc6c0f53eeb3bcd@o302461.ingest.sentry.io/4506578570510336",
        // Set tracesSampleRate to 1.0 to capture 100% of transactions for performance monitoring.
        // We recommend adjusting this value in production.
        tracesSampleRate: 1.0,
    });

    GoogleSignin.configure({
        webClientId: '624755345286-45pn3lnuv86desflig8a5eq21dt081iv.apps.googleusercontent.com', // from Google Cloud
        offlineAccess: true, // if you need serverAuthCode
        forceCodeForRefreshToken: true,
    });

    const firebaseConfig = {
        apiKey: "AIzaSyB0bPbT1zlwdXne74V9_Q8N7XcL-mm8oJg",
        authDomain: "index-fund-sahi-hai.firebaseapp.com",
        projectId: "index-fund-sahi-hai",
        storageBucket: "",
        messagingSenderId: "",
        appId: "1:624755345286:ios:da140255f6228d345a8e07",
    };


    const [state, dispatch] = React.useReducer(
        (prevState, action) => {
            // console.log('k ==>', action.type, action.unlock, action.token, action)
            switch (action.type) {
                case 'RESTORE_TOKEN':
                    return {
                        ...prevState,
                        userToken: action.token,
                        isUpdation: false,
                        isLoading: false,
                        loadingCompleted: true,
                        appInstallationStatus: action.appInstallationStatus,
                        isSignup: false,
                        unlock: false
                    };
                case 'SIGN_IN':
                    return {
                        ...prevState,
                        userToken: action.token,
                        loadingCompleted: true,
                        isUpdation: false,
                        isLoading: false,
                        appInstallationStatus: true,
                        isSignup: false,
                        unlock: false
                    };
                case 'SIGN_OUT':
                    return {
                        ...prevState,
                        userToken: null,
                        isLoading: false,
                        isUpdation: false,
                        loadingCompleted: true,
                        appInstallationStatus: true,
                        isSignup: action.isSignup,
                        unlock: action.unlock
                    };
                case 'UNLOCK':
                    return {
                        ...prevState,
                        userToken: action.token,
                        isLoading: false,
                        isUpdation: false,
                        loadingCompleted: true,
                        appInstallationStatus: true,
                        isSignup: false,
                        unlock: action.unlock

                    };
                case 'UPDATION':
                    return {
                        ...prevState,
                        userToken: null,
                        isLoading: false,
                        isUpdation: true,
                        loadingCompleted: true,
                        appInstallationStatus: true,
                        isSignup: false,
                        unlock: false
                    };
                case 'JAILBROKEN':
                    return {
                        ...prevState,
                        userToken: null,
                        isLoading: false,
                        isJailBroken: true,
                        loadingCompleted: true,
                        appInstallationStatus: true,
                        isSignup: false,
                        unlock: false
                    };
            }
        },
        {
            isLoading: true,
            userToken: null,
            loadingCompleted: false,
            appInstallationStatus: false,
            isSignup: false,
            unlock: false,
            isJailBroken: false
        }
    );


    const authContext = React.useMemo(() => ({
        unlock: async () => {
            // console.log('AuthContext unlock!!!', data);
            refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
            dispatch({ type: 'UNLOCK', unlock: true, token: refresh_token });
        },
        signIn: async data => {
            let auth_token = await Store.getState().Reducer.USER_TOKEN;
            dispatch({ type: 'SIGN_IN', token: auth_token });
        },
        signOut: async (is_force_logout) => {
            console.log('is_force_logout signout!!!', is_force_logout);
            _clearAll();
            if (is_force_logout == true) {
                dispatch({ type: 'SIGN_OUT', token: null, isSignup: false, unlock: false });
            } else {
                dispatch({ type: 'SIGN_OUT', token: null, isSignup: false, unlock: true });
            }
        }
    }), []);


    async function _clearAll() {
        try {
            await EncryptedStorage.removeItem("@ACCESS_TOKEN");
        } catch (error) {
            console.log("error occur to clear EncryptedStorage");
        }
    }

    function _codePush() {
        // console.log('code push ');
        CodePush.sync({
            updateDialog: false,
            installMode: CodePush.InstallMode.ON_NEXT_RESUME,
            minimumBackgroundDuration: 60 * 1, // 30 minutes
            rollbackRetryOptions: {
                delayInHours: 1,
                maxRetryAttempts: 3
            }
        });
    }


    // Sentry.nativeCrash();     // intentionally making an error

    // initializing onesignal
    const _initializeOneSignal = async () => {
        try {
            await OneSignal.initialize(Config.ONESIGNAL_APPID);
            await OneSignal.Notifications.requestPermission(true);
        } catch (error) {
            console.error('OneSignal initialization error:', error);
        }
    }

    useEffect(() => {
        // Initialize Firebase only if not already initialized
        if (Platform.OS === "ios") {
            if (!firebase.apps.length) {
                firebase.initializeApp(firebaseConfig);
            } else {
                firebase.app();
            }
        }
    }, [])

    useEffect(() => {
        _getUpdateStatus();
    }, []);

    useEffect(() => {
        const bootstrapAsync = async () => {
            // Check for jailbroken/rooted device
            let is_jail_broken = JailMonkey.isJailBroken();
            console.log("is_jail_broken", is_jail_broken)
            if (is_jail_broken) {
                dispatch({ type: 'JAILBROKEN' });
                return;
            }

            let user_token = null;
            let app_installation_status = null;
            try {
                app_installation_status = await EncryptedStorage.getItem('@NEW_USER');

                if (app_installation_status == null) {
                    dispatch({ type: 'RESTORE_TOKEN', appInstallationStatus: null });
                } else {
                    user_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
                    if (user_token != null) {
                        await Store.dispatch({ type: 'UPDATE_REFRESH_TOK', payload: user_token });
                        dispatch({ type: 'UNLOCK', unlock: true, token: user_token });
                    } else {
                        // console.log('app_installation_status ||',);
                        dispatch({ type: 'SIGN_OUT', token: null, isSignup: false, unlock: true });
                    }
                }

            } catch (error) {
                console.log('Encrypted Storage Error :: ', error)
            }
        };
        bootstrapAsync();

        if (Platform.OS == 'android') {     // needs to remove this condition after ios setup 

        }
        _initializeOneSignal();
        _codePush();
    }, []);


    // API - get updation status
    async function _getUpdateStatus() {
        let get = true;
        let api = 'general/latest-version';
        let params = null

        try {
            let response = await Service(get, api, params);
            console.log('Response :: ', response)
            if (response.status_code == 200) {
                if (Platform.OS === "android") {
                    if (response.data.android != null && Config.ANDROID_RELEASE_VERSION < response.data.android) {
                        dispatch({ type: 'UPDATION' });
                    }
                } else if (response.data.ios != null && Config.IOS_RELEASE_VERSION < response.data.ios) {
                    dispatch({ type: 'UPDATION' });
                }
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }


    return (
        <ReduxProvider store={Store}>
            <SafeAreaProvider>
                <AuthContext.Provider value={authContext}>
                    <SafeAreaView style= {{backgroundColor: 'black', flexGrow: 1}} edges={Platform.OS === 'android' ? ['bottom']: []}>
                        <NavigationContainer ref={navigationRef}
                            onReady={() => {
                                routeNameRef.current = navigationRef?.getCurrentRoute()?.name;
                                const clarityConfig = {
                                    logLevel: Clarity.LogLevel.Verbose
                                };

                                Clarity.initialize(Config.CLARITY_PROJECT_ID, clarityConfig);
                                Clarity.setCurrentScreenName(routeNameRef.current);
                            }}
                            onStateChange={() => {
                                const previousRouteName = routeNameRef.current;
                                const currentRouteName = navigationRef?.getCurrentRoute()?.name;

                                if (previousRouteName !== currentRouteName) {
                                    routeNameRef.current = currentRouteName;
                                    Clarity.setCurrentScreenName(currentRouteName);
                                }
                            }}>
                            {
                                state.isLoading == false && (
                                    (state.isJailBroken == true) ?
                                        <JailbrokenDeviceStack />
                                        :
                                        (state.appInstallationStatus == null) ?
                                            <Introduction />
                                            :
                                            (state.isUpdation == true) ?
                                                <Updation />
                                                :
                                                (state.unlock == true) ?
                                                    (state.userToken == null) ?
                                                        <Login />
                                                        :
                                                        <Unlock />
                                                    :
                                                    <SingIn />
                                )
                            }
                        </NavigationContainer>
                    </SafeAreaView>
                    <Toast position='bottom'
                        bottomOffset={50}
                        config={toastConfig}
                        autoHide={true}
                        onPress={() => Toast.hide()} />
                </AuthContext.Provider>
            </SafeAreaProvider>
        </ReduxProvider>
    )
}
