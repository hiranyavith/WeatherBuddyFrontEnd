import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useCallback, useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetModalProvider, BottomSheetView } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useCustomFonts } from '../hooks/useCustomFonts';
const ToDate = new Date();
const formatteDate = `${ToDate.getFullYear()}/${String(ToDate.getMonth() + 1).padStart(2, '0')}/${String(ToDate.getDate()).padStart(2, '0')}`;


const today = new Date();
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dayName = days[today.getDay()];


export default function App() {

  const [getsensorData, setSensorData] = useState({
    temperature: 0,
    pressure: 0,
    altitude: 0,
  });

  const farenhite = (getsensorData.temperature * 1.8) + 32;

  useEffect(() => {
    const ws = new WebSocket("ws://192.168.55.36:8080/WeatherBuddy/sensor-data");

    ws.onopen = () => {
      console.log("WebSocket Connected");
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setSensorData(data);
    };

    ws.onerror = (error) => {
      console.error("Websocket error: ", error);
    };

    ws.onclose = () => {
      console.log("Websocket closed");
    };

    return () => ws.close();
  }, []);

  const bottomSheetModalRef = useRef(null);

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const handleSheetChanges = useCallback((index) => {
    console.log('handleSheetChanges', index);
  }, []);

  const snapPoint = ["20%"];

  const fontsLoaded = useCustomFonts();

  if (!fontsLoaded) {
    return null;
  }
  return (
    <SafeAreaView style={styles.SafeAreaContainer}>
      <GestureHandlerRootView style={styles.guesturecontainer}>
        <View style={styles.Datecontainer}>
          <Text style={styles.text1}>{formatteDate}</Text>
          <Text style={styles.text2}>{dayName}</Text>
        </View>
        <ScrollView style={styles.scrollView1}>
          <View style={styles.BoxContainer}>
            <View style={styles.Box1}>
              <Text style={styles.TextBox1}>Tempreture</Text>
              <View style={styles.Text2View}>
                <Text style={styles.Text2Box1}>{getsensorData.temperature} °C</Text>
                <Text style={styles.Text2Box1}>{farenhite} °F</Text>

              </View>
            </View>
            <View style={styles.Box2}>
              <Text style={styles.TextBox1}>Humidity</Text>
              <View style={styles.Text2View}>
                <Text style={styles.Text2Box2}>24 %</Text>
              </View>
            </View>
            <View style={styles.Box3}>
              <Text style={styles.TextBox1}>Air Pressure</Text>
              <View style={styles.Text2View}>
                <Text style={styles.Text2Box3}>{getsensorData.pressure} hPa</Text>
              </View>
            </View>
            <View style={styles.Box4}>
              <Text style={styles.TextBox1}>Altitude</Text>
              <View style={styles.Text2View}>
                <Text style={styles.Text2Box4}>{getsensorData.altitude} km</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Sheet Starts Here */}
        <BottomSheetModalProvider>
          <TouchableOpacity style={styles.fixedButton} onPress={handlePresentModalPress}>
            <Text style={styles.buttonText}><Entypo name="menu" size={24} color="black" /></Text>
          </TouchableOpacity>
          <BottomSheetModal ref={bottomSheetModalRef} onChange={handleSheetChanges} snapPoints={snapPoint}>
            <BottomSheetView style={styles.contentContainer}>

              <TouchableOpacity onPress={
                () => {
                  router.navigate("/watersup");
                }
              }>
                <Text style={styles.SheetbuttonText}><FontAwesome6 name="plant-wilt" size={24} color="green" /> Plant Tracking System</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.SheetOpacity} onPress={
                () => {
                  router.navigate("/globalweather")
                }
              }>
                <Text style={styles.SheetbuttonText}><MaterialCommunityIcons name="weather-cloudy" size={24} color="blue" /> Global Weather</Text>
              </TouchableOpacity>


            </BottomSheetView>
          </BottomSheetModal>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
      {/* Bottom Sheet Ends Here */}

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  SafeAreaContainer: {
    flex: 1,
    backgroundColor: "#FFE6A9",
    paddingTop: 18,
  },
  guesturecontainer: {
    flex: 1,
    padding: 24,
    justifyContent: "center"
  },
  scrollView1: {
    flex: 1,
    // marginBottom:10
  },
  Datecontainer: {
    alignItems: "center",
    rowGap: 1,

  },
  BoxContainer: {
    flex: 1,
    alignItems: "center",
    paddingTop: 15,
    rowGap: 28,
  },
  text1: {
    fontFamily: "Manrope-Semibold",
    fontSize: 40,
    color: "#213555"
  },
  text2: {
    fontFamily: "Manrope-Regular",
    fontSize: 36,
    color: "#213555"
  },
  Box1: {
    width: 380,
    height: 180,
    borderRadius: 22,
    backgroundColor: "#74E8EC",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 30 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 8
  },
  TextBox1: {
    fontFamily: "Manrope-Semibold",
    fontSize: 32,
    paddingStart: 15
  },
  Text2Box1: {
    fontFamily: "Manrope-Bold",
    fontSize: 36,
    color: "white"

  },
  Text2View: {
    flex: 1,
    margin: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  Box2: {
    width: 380,
    height: 180,
    borderRadius: 22,
    backgroundColor: "#FEFEFE",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 30 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 8
  },
  Text2Box2: {
    fontFamily: "Manrope-Bold",
    fontSize: 60,
    color: "black"

  },

  Text2View: {
    flex: 1,
    margin: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  Box3: {
    width: 380,
    height: 180,
    borderRadius: 22,
    backgroundColor: "#ECBE74",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 30 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 8
  },
  Text2Box3: {
    fontFamily: "Manrope-Bold",
    fontSize: 50,
    color: "white"

  },
  Text2Box4: {
    fontFamily: "Manrope-Bold",
    fontSize: 60,
    color: "black"

  },
  Box4: {
    width: 380,
    height: 180,
    borderRadius: 22,
    backgroundColor: "#9C91C6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 30 },
    shadowOpacity: 1,
    shadowRadius: 22,
    elevation: 8,
    // paddingBottom:20
  },
  fixedButton: {
    position: 'absolute',
    bottom: 20,
    width: 60,
    height: 60,
    backgroundColor: "white",
    padding: 15,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    elevation: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 10

  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 50
  },
  SheetbuttonText: {
    color: "black",
    fontFamily: "Manrope-Semibold",
    fontSize: 17
  },
  SheetOpacity: {
    paddingTop: 24
  }
  // menuView:{
  //   flex:1,
  //   backgroundColor:"black"
  // }
});
