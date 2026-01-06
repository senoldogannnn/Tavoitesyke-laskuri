import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App() {
  const [age, setAge] = useState<string>("");
  const [result, setResult] = useState<number | null>(null);

  const calculateHeartRate = () => {
    const ageNumber = Number(age);
    const heartRate = 220 - ageNumber;
    setResult(heartRate);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tavoitesyke-laskuri</Text>

      <TextInput
        style={styles.input}
        placeholder="ikäsi"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Button title="Laske" onPress={calculateHeartRate} />

      {result !== null && (
        <Text style={styles.result}>
          Tavoitesykkeesi: {result}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    width: "100%",
    padding: 10,
    marginBottom: 10,
  },
  result: {
    marginTop: 20,
    fontSize: 18,
  },
});
