

/* File : route.js
 * Description : initial screen for the app
 *  Author URI : https://evoqins.com
 * Integrations :
 * Veriosn : v1.1
*/

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as ReduxProvider } from 'react-redux';




// manual import
import { Home, Introduction } from '../Src/Container/Home';
import { Store } from '../Store';


export default function App() {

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


    return (
        <ReduxProvider store={Store}>
            <NavigationContainer>
                <HomeScreen />
            </NavigationContainer>
        </ReduxProvider>
    )
}