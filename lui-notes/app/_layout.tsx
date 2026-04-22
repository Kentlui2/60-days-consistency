// app/_layout.tsx
import { Stack } from "expo-router";
import { ThemeProvider, DarkTheme } from "@react-navigation/native";
import { useAuth } from "../hooks/useAuth";
import { View, ActivityIndicator } from "react-native";
import "../../global.css";

const myTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: "white",
    card: "#101010",
  },
};

export default function RootLayout() {
  const { user, isInitialLoading } = useAuth();

  if (isInitialLoading) {
    return (
      <ThemeProvider value={myTheme}>
        <View className="flex-1 bg-black justify-center items-center">
          <ActivityIndicator size="large" color="white" />
        </View>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider value={myTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        {!user ? (
          // Not authenticated - show auth screens
          <Stack.Screen name="(auth)" />
        ) : (
          // Authenticated - show protected screens
          <Stack.Screen name="(protected)" />
        )}
      </Stack>
    </ThemeProvider>
  );
}
