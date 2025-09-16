import React from "react";
import { Drawer } from "expo-router/drawer";

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        drawerStyle: { backgroundColor: "#f0f2f5", width: 250 },
      }}
    >
      <Drawer.Screen name="dashboard" options={{ title: "Dashboard" }} />
    </Drawer>
  );
}
