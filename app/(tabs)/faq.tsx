import { Text, View } from "react-native";

export default function FAQ() {
  return (
    <View style={{ padding: 20 }}>
      <Text>Quem tem direito ao PIS?</Text>
      <Text>
        Trabalhadores registrados que receberam até 2 salários mínimos.
      </Text>

      <Text style={{ marginTop: 20 }}>
        Como consultar o benefício?
      </Text>

      <Text>Pelo app Caixa Trabalhador ou Caixa Tem.</Text>
    </View>
  );
}