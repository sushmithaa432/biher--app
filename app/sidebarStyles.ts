import { StyleSheet, Dimensions } from "react-native";

const sidebarWidth = 250;
const screenHeight = Dimensions.get("window").height;

export const styles = StyleSheet.create({
  menuBtn: { padding: 5 },
  sidebar: { position: "absolute", top: 0, bottom: 0, left: 0, width: sidebarWidth, backgroundColor: "#0D47A1", zIndex: 10, elevation: 10, padding: 10 },
  sidebarBtn: { flexDirection: "row", alignItems: "center", paddingVertical: 8 },
  sidebarBtnText: { fontSize: 14, color: "#E0E0E0" },
  sidebarBtnActiveText: { color: "#00BFFF", fontWeight: "bold" },
  semTitle: { fontSize: 14, color: "#fff" },
  logoutButton: { marginTop: 20, backgroundColor: "#FF4D4D", padding: 10, borderRadius: 6, flexDirection: "row", alignItems: "center" },
  logoutText: { color: "#fff", fontWeight: "bold" },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.3)", zIndex: 5 },
});
