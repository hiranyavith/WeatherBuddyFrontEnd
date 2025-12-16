import React, { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { useCustomFonts } from '../hooks/useCustomFonts';
import { Image } from 'expo-image';

export default function watersup() {

    // useEffect(() => {
    //     const ws = new WebSocket("ws://192.168.1.4:8080/WeatherBuddy/sensor-data");
    
    //     ws.onopen = () => {
    //       console.log("WebSocket Connected");
    //     };
    
    //     ws.onmessage = (event) => {
    //       const data = JSON.parse(event.data);
    //       setSensorData(data);
    //     };
    
    //     ws.onerror = (error) => {
    //       console.error("Websocket error: ", error);
    //     };
    
    //     ws.onclose = () => {
    //       console.log("Websocket closed");
    //     };
    
    //     return () => ws.close();
    //   }, []);

    const fontsLoaded = useCustomFonts();

    if (!fontsLoaded) {
        return null;
    }
    return (
        <SafeAreaView style={styles.SafeAreaContainer}>
            <Text style={styles.text1}>Plant Watering and Monitoring</Text>
            <View style={styles.GifView}>
                <Image style={styles.GifOne} source={require("../assets/img/plantAnimation.gif")} autoplay />
            </View>
            <View style={styles.BtnView}>
                <TouchableOpacity style={styles.btn1}>
                    <Text style={styles.BtnText1}>Start Watering</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.Text2}>Soil Moisture</Text>
            <View style={styles.TextView1}>
                <Text style={styles.Text3}>10%</Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    SafeAreaContainer: {
        flex: 1,
        padding: 18,
        backgroundColor:"#F8FAFC"
    },
    text1: {
        fontSize: 25,
        fontFamily: "Manrope-Semibold",
    },
    GifView: {
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 80,
        paddingBottom: 40,
    },
    GifOne: {
        width: 220,
        height: 220,
    },
    btn1: {
        backgroundColor: "#8DB5B3",
        width: 238,
        height: 59,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
    },
    BtnView: {
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 20,
        paddingBottom: 28
    },
    BtnText1: {
        fontFamily: "Manrope-ExtraBold",
        fontSize: 24,
        color: "white"
    },
    Text2: {
        alignSelf: "center",
        fontFamily: "Manrope-ExtraBold",
        fontSize:24,
        paddingTop:30,
        paddingBottom:30
    },
    TextView1:{
        flex:1,
        width:230,
        height:230,
        borderColor:"#BB795C",
        borderWidth:22,
        borderRadius:50,
        alignSelf:"center",
        paddingTop:40
    },
    Text3:{
       fontSize:74,
       fontFamily:"Manrope-ExtraBold",
       color:"#8DB5B3",
       alignSelf:"center",
    }
});