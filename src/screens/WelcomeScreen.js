import React from "react";
import {
  View,
  ImageBackground,
  Pressable,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Exact approved design — do not recreate, this is the source of truth.
const welcomeImage = require("../../assets/welcome-screen-reference.jpg");

// Original design dimensions (portrait), used only to preserve aspect ratio.
const IMAGE_ASPECT_RATIO = 711 / 1536;

export default function WelcomeScreen({ navigation }) {
  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

  // Fit the full image inside the screen without cropping, preserving
  // its exact aspect ratio (letterboxed on the shorter axis if needed).
  const screenAspectRatio = screenWidth / screenHeight;
  let displayWidth;
  let displayHeight;

  if (screenAspectRatio > IMAGE_ASPECT_RATIO) {
    // Screen is relatively wider than the image — fit to height.
    displayHeight = screenHeight;
    displayWidth = displayHeight * IMAGE_ASPECT_RATIO;
  } else {
    // Screen is relatively taller/narrower than the image — fit to width.
    displayWidth = screenWidth;
    displayHeight = displayWidth / IMAGE_ASPECT_RATIO;
  }

  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        <ImageBackground
          source={welcomeImage}
          resizeMode="contain"
          style={{ width: displayWidth, height: displayHeight }}
        >
          <SafeAreaView style={styles.safeArea}>
            <Pressable
              onPress={() => navigation.navigate("Screen2")}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Get Started</Text>
            </Pressable>
          </SafeAreaView>
        </ImageBackground>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  imageWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  safeArea: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  button: {
    marginBottom: "10%",
    backgroundColor: "#F5651A",
    paddingVertical: 16,
    paddingHorizontal: 56,
    borderRadius: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
