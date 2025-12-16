import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCustomFonts } from "../hooks/useCustomFonts";

export default function globalweather() {
    const fontsLoaded = useCustomFonts();

    if (!fontsLoaded) {
        return null;
    }
    return (
        <SafeAreaView style={styles.safeareaview}>
            <Text>Hello</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeareaview:{
        flex:1,
        padding: 18
    }
})