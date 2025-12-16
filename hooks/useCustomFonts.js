import React, { useEffect } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

export const useCustomFonts = () => {
    const [fontsLoaded] = useFonts({
        'Manrope-Semibold': require('../assets/fonts/Manrope-SemiBold.ttf'),
        'Manrope-Regular': require('../assets/fonts/Manrope-Regular.ttf'),
        'Manrope-Bold': require("../assets/fonts/Manrope-Bold.ttf"),
        'Manrope-ExtraBold': require("../assets/fonts/Manrope-ExtraBold.ttf"),
        'Manrope-ExtraLight': require("../assets/fonts/Manrope-ExtraLight.ttf"),
        'Manrope-Light': require("../assets/fonts/Manrope-Light.ttf"),
        'Manrope-Mediun': require("../assets/fonts/Manrope-Medium.ttf"),
    });
    useEffect(() => {
        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);


    return fontsLoaded;

}