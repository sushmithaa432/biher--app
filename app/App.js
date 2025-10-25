// App.js
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../app/facultyDashboard/home";
import Marks from "./facultyDashboard/Marks"; // make sure this path is correct

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Marks" component={Marks} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
