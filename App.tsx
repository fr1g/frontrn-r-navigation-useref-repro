/* eslint-disable @typescript-eslint/no-unused-vars */

import { StyleSheet, Text, View } from 'react-native';

import { createStaticNavigation, NavigationContainer, } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import "./v3.css";
import "./v3.output.css";
import HomePage from './pages/HomePage';
import { ReactElement, useRef } from 'react';

const mainRoute = {
    initialRouteName: 'Home',
    screens: {
        Home: HomePage
    }
}

import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const MainEntry = createStaticNavigation(createDrawerNavigator(mainRoute));

const Drawer = createDrawerNavigator();

export default function App() {
    const xref = useRef<ReactElement>(null)

    // return (
    //     <NavigationContainer>
    //         <Drawer.Navigator>
    //             <Drawer.Screen name="Home" component={HomePage} />
    //         </Drawer.Navigator>
    //     </NavigationContainer>
    // );
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Home" component={HomePage} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
