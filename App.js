import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeMenuScreen from "./src/screens/HomeMenuScreen";
import CookingProblemScreen from "./src/screens/CookingProblemScreen";
import AuthenticRecipesScreen from "./src/screens/AuthenticRecipesScreen";
import IngredientsRecipeScreen from "./src/screens/IngredientsRecipeScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Welcome"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Screen2" component={HomeMenuScreen} />
          <Stack.Screen name="CookingProblem" component={CookingProblemScreen} />
          <Stack.Screen name="AuthenticRecipes" component={AuthenticRecipesScreen} />
          <Stack.Screen name="IngredientsRecipe" component={IngredientsRecipeScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
