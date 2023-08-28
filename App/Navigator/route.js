

/* File : route.js
 * Description : initial screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as ReduxProvider } from 'react-redux';




// manual import
import { Home } from '../Src/Container/Home';
import { Introduction, verifyOtp,signup} from '../Src/Container/Auth';
import { Store } from '../Store';
import AsyncStorage from '@react-native-async-storage/async-storage';



const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();




// Drawer navigation 

function DrawerScreen() {
    return (
        <Drawer.Navigator initialRouteName="Home">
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
    return (
        <Tab.Navigator initialRouteName="Home">
            <Tab.Screen name="Home" component={Home}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Tab.Navigator>
    );
}


// Auth stack
function SignUp() {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name='signup'
                component={signup}
                options={{
                    headerShown: false,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
            <Stack.Screen name='verifyotp'
                component={verifyOtp}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}

// introduction stack
function HomeScreen() {
    return (
        <Stack.Navigator headerShown='none'>
            <Stack.Screen name='DrawerScreen'
                component={DrawerScreen}
                options={{
                    headerShown: false,
                    gestureEnabled: true,
                    ...TransitionPresets.SlideFromRightIOS
                }} />
        </Stack.Navigator>
    )
}



export default function App() {

    const [state, dispatch] = React.useReducer(
        (prevState, action) => {
            console.log('action type ::=>', action.type);
            switch (action.type) {
                case 'RESTORE_TOKEN':
                    return {
                        ...prevState,
                        appInstallationStatus: action.appInstallationStatus,
                    };
            }
        },
        {
            appInstallationStatus: true,
        }
    );

    useEffect(() => {
        const bootstrapAsync = async () => {
            let app_installation_status = null;
            try {
                app_installation_status = await AsyncStorage.getItem('@NEW_USER');
                dispatch({ type: 'RESTORE_TOKEN', token: null, appInstallationStatus: app_installation_status });
                console.log("app install status ::=>", app_installation_status);

            } catch (error) {
                console.log('Encrypted Storage Error :: ', error)
            }
        };
        bootstrapAsync();
    }, []);

    return (
        <ReduxProvider store={Store}>
            <NavigationContainer>
                {
                    (state.appInstallationStatus) ?
                        <SignUp/>
                        :
                        < Introduction />
                }
            </NavigationContainer>
        </ReduxProvider>
    )
}