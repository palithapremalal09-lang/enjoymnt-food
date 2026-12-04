import React, { useEffect } from 'react';
import { Platform, AppState } from 'react-native';
import * as NavigationBar from 'expo-navigation-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './context/AppContext';

// Import Screens (Welcome Screen > Home Screen > Menu Screen > My Orderpay > Details Screen)
import WelcomeScreen from './screens/welcomeScreen';
import HomeScreen from './screens/HomeScreen';
import MenuScreen from './screens/MenuScreen';
import MyOdrpay from './screens/MyOdrpay';
import DetailsScreen from './screens/DetailsScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    const hideSystemNavBar = async () => {
      if (Platform.OS === 'android') {
        try {
          await NavigationBar.setPositionAsync('absolute');
          await NavigationBar.setBackgroundColorAsync('#00000000');
          await NavigationBar.setBehaviorAsync('overlay-swipe');
          await NavigationBar.setVisibilityAsync('hidden');
        } catch (err) {
          // Ignore if unsupported on current host/emulator
        }
      }
    };

    hideSystemNavBar();

    const appStateSub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        hideSystemNavBar();
      }
    });

    const navVisSub =
      Platform.OS === 'android'
        ? NavigationBar.addVisibilityListener(({ visibility }) => {
            if (visibility === 'visible') {
              setTimeout(hideSystemNavBar, 1500);
            }
          })
        : null;

    return () => {
      appStateSub.remove();
      if (navVisSub) navVisSub.remove();
    };
  }, []);

  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="OnboardingScreen"
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
            }}
          >
            {/* 1. Welcome Screen */}
            <Stack.Screen
              name="OnboardingScreen"
              component={WelcomeScreen}
              options={{ title: 'Welcome' }}
            />
            <Stack.Screen
              name="WelcomeScreen"
              component={WelcomeScreen}
              options={{ title: 'Welcome' }}
            />
            <Stack.Screen
              name="welcomeScreen"
              component={WelcomeScreen}
              options={{ title: 'Welcome' }}
            />

            {/* 2. Home Screen */}
            <Stack.Screen
              name="HomeScreen"
              component={HomeScreen}
              options={{ title: 'Home' }}
            />
            <Stack.Screen
              name="homeScreen"
              component={HomeScreen}
              options={{ title: 'Home' }}
            />

            {/* 2b. Full Restaurant Menu Screen (4 Modular Menu Files) */}
            <Stack.Screen
              name="MenuScreen"
              component={MenuScreen}
              options={{ title: 'Menu' }}
            />
            <Stack.Screen
              name="menuScreen"
              component={MenuScreen}
              options={{ title: 'Menu' }}
            />

            {/* 3. My Orderpay Screen */}
            <Stack.Screen
              name="MyOdrpay"
              component={MyOdrpay}
              options={{ title: 'Order & Pay' }}
            />

            {/* 4. Details / Detile Screen */}
            <Stack.Screen
              name="DetailsScreen"
              component={DetailsScreen}
              options={{ title: 'Details' }}
            />
            <Stack.Screen
              name="DetileScreen"
              component={DetailsScreen}
              options={{ title: 'Details' }}
            />

            {/* 5. Profile Screen (Owner Portal) */}
            <Stack.Screen
              name="ProfileScreen"
              component={ProfileScreen}
              options={{ title: 'Profile' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
