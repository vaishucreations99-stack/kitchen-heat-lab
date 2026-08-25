import React from "react";
import {
  View,
  ImageBackground,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";

// Exact approved design — do not recreate, this is the source of truth.
const homeImage = require("../../assets/home-screen-reference.png");

// Reference image dimensions (portrait), used only to preserve aspect
// ratio when fitting to different screen sizes. This is the clean,
// status-bar-free final approved image.
const IMAGE_WIDTH = 941;
const IMAGE_HEIGHT = 1672;
const IMAGE_ASPECT_RATIO = IMAGE_WIDTH / IMAGE_HEIGHT;

// Transparent hit areas over the THREE existing ">" arrows already
// present in the reference image, expressed as fractions of the
// displayed image so they line up regardless of screen size. These
// fractions were re-estimated against this clean (status-bar-free)
// image's own proportions — the arrow glyphs themselves are never
// redrawn, only tapped.
const ARROW_HIT_AREAS = [
  {
    // Card 1: Cooking Problem
    leftFrac: 0.62,
    topFrac: 0.40,
    widthFrac: 0.14,
    heightFrac: 0.06,
    route: "CookingProblem",
  },
  {
    // Card 2: Authentic Recipes
    leftFrac: 0.62,
    topFrac: 0.585,
    widthFrac: 0.14,
    heightFrac: 0.06,
    route: "AuthenticRecipes",
  },
  {
    // Card 3: Ingredients -> Recipe
    leftFrac: 0.62,
    topFrac: 0.769,
    widthFrac: 0.14,
    heightFrac: 0.06,
    route: "IngredientsRecipe",
  },
];

export default function HomeMenuScreen({ navigation }) {
  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

  // Fit the full image inside the screen without cropping, preserving
  // its exact aspect ratio (letterboxed on the shorter axis if needed).
  const screenAspectRatio = screenWidth / screenHeight;
  let displayWidth;
  let displayHeight;

  if (screenAspectRatio > IMAGE_ASPECT_RATIO) {
    displayHeight = screenHeight;
    displayWidth = displayHeight * IMAGE_ASPECT_RATIO;
  } else {
    displayWidth = screenWidth;
    displayHeight = displayWidth / IMAGE_ASPECT_RATIO;
  }

  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        <ImageBackground
          source={homeImage}
          resizeMode="contain"
          style={{ width: displayWidth, height: displayHeight }}
        >
          {/* Invisible touch targets over the three existing ">" arrows
              already visible in the reference image. No visuals are
              added — the arrows the user sees are the ones in the image. */}
          {ARROW_HIT_AREAS.map((area) => (
            <Pressable
              key={area.route}
              onPress={() => navigation.navigate(area.route)}
              hitSlop={8}
              style={{
                position: "absolute",
                left: displayWidth * area.leftFrac,
                top: displayHeight * area.topFrac,
                width: displayWidth * area.widthFrac,
                height: displayHeight * area.heightFrac,
                backgroundColor: "transparent",
              }}
            />
          ))}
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
});
