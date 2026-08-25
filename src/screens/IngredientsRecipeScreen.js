import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Temporary placeholder only.
// Real Ingredients -> Recipe screen design will be implemented in a later step.
export default function IngredientsRecipeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Ingredients → Recipe{"\n"}Coming Soon</Text>
      <Pressable
        onPress={() => navigation.goBack()}
        style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
      >
        <Text style={styles.backButtonText}>Back</Text>
      </Pressable>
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
    textAlign: "center",
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: "#EEEEEE",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
  },
  backButtonPressed: {
    opacity: 0.7,
  },
  backButtonText: {
    fontSize: 16,
    color: "#333333",
  },
});
