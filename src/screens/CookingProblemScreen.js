import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Temporary placeholder only.
// Real Cooking Problem screen design will be implemented in a later step.
export default function CookingProblemScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Cooking Problem — coming soon</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    color: "#333333",
  },
});
