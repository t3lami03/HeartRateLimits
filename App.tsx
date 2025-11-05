import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {

  const [age, setAge] = useState<string>("")
  const ageAsNumber: number = isNaN(Number(age)) ? 0 : Number(age)
  const lowerLimit: number = ageAsNumber > 0 ? (220 - ageAsNumber) * 0.65 : 0
  const upperLimit: number = ageAsNumber > 0 ? (220 - ageAsNumber) * 0.85 : 0

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text style={styles.label}>Enter your age</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 35"
        keyboardType="number-pad"
        value={age}
        onChangeText={setAge}
        />
        <Text style={styles.text}>Lower limit: {lowerLimit.toFixed(2)} bpm</Text>
        <Text style={styles.text}>Upper limit: {upperLimit.toFixed(2)} bpm</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16
  },
  heading: {
    fontSize: 24,
    marginTop: 32,
    marginBottom: 16
  },
  input: {
    borderColor: "#000",
    fontSize: 18,
    borderWidth: 1,
  },
  text: {
    marginVertical: 16,
    fontSize: 18
  },
  label: {
    fontSize: 16,
    marginBottom: 8
  }

});
