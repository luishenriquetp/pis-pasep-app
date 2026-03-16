import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function Calculadora() {

  const [meses, setMeses] = useState("");
  const [resultado, setResultado] = useState(0);

  const salarioMinimo = 1412;

  function calcular() {
    const valor = (parseInt(meses) / 12) * salarioMinimo;
    setResultado(valor);
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Meses trabalhados</Text>

      <TextInput
        value={meses}
        onChangeText={setMeses}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />

      <Button title="Calcular" onPress={calcular} />

      <Text>Valor estimado: R$ {resultado.toFixed(2)}</Text>
    </View>
  );
}