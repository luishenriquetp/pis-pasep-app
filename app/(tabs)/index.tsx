import { trackScreen } from "@/lib/firebase";
import { BlurView } from "expo-blur";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import AdBanner from "../../components/AdBanner";

export default function Home() {
  useEffect(() => {
    trackScreen("Home");
  }, []);
  return (
    <View style={styles.container}>

      {/* Glass card */}
      <BlurView intensity={80} tint="light" style={styles.card}>
        <Text style={styles.title}>Guia PIS/PASEP</Text>
        <Text>Consulte calendário e calcule seu abono.</Text>
      </BlurView>

      {/* AdMob Banner */}
      <AdBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    padding: 20
  },
  card: {
    padding: 30,
    borderRadius: 20,
    overflow: "hidden"
  },
  title: {
    fontSize: 26,
    fontWeight: "bold"
  }
});