import { AuthProvider } from "@/context/Authcontext";
import { Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#fff" },
          headerTintColor: "#333",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      />
    </AuthProvider>
  );
}
