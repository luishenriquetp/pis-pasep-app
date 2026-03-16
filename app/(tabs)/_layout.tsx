import Tabs from "expo-router/unstable-native-tabs";

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="calculadora" />
      <Tabs.Screen name="calendario" />
      <Tabs.Screen name="faq" />
    </Tabs>
  );
}