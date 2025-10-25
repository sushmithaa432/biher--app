import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../facultyDashboard/home";
import Marks from "../facultyDashboard/Marks";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Marks" component={Marks} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
