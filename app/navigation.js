// app/navigation/NavigationService.js
import { createNavigationContainerRef } from "@react-navigation/native";
import { Navigation } from "lucide-react-native";

export const navigationRef = createNavigationContainerRef();

export function navigate(name, params) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  } else {
    console.warn("Navigation is not ready yet!");
  }
}
export default navigationRef;